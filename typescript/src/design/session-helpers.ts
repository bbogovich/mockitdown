/**
 * The design session's pure helpers (A-WEB-4): functions of their arguments alone that the session's
 * methods call — snapshot and list comparison, a node's sibling group and role holder, the views and
 * fresh identifiers of pasted code, the names an extracted component needs, and the text diff as a
 * list of edits. The rules that use them stay in {@link DesignSession} (A-WEB-5.K2).
 */

import type { Diagnostic } from "../core/diagnostics.js";
import type * as A from "../core/syntax/ast.js";
import { bodySiblings, edit, identifiersOf, nodeCode, type EditRefusal } from "../core/syntax/edit.js";
import { parseTree, type SyntaxTree, type TextEdit, type ViewNode } from "../core/syntax/tree.js";
import { copyName } from "./frames.js";
import { TRANSPARENT, type Snapshot } from "./session-types.js";
import { singleDiff } from "./text-diff.js";

/** The smallest single edit turning `a` into `b` ({@link singleDiff}) as a list: empty when they are equal. */
export function diff(a: string, b: string): TextEdit[] {
  const e = singleDiff(a, b);
  return e ? [e] : [];
}

export function sameSnapshot(a: Snapshot, b: Snapshot): boolean {
  return a.name === b.name && a.code === b.code && a.x === b.x && a.y === b.y && JSON.stringify(a.options) === JSON.stringify(b.options)
    && (a.list === b.list || (!!a.list && !!b.list && sameList(a.list, b.list)));
}

/** What a node is a sibling of: its parent node, else the struct declaration or the top level it stands in. */
export function siblingGroup(tree: SyntaxTree, node: ViewNode): unknown {
  if (node.parent) return node.parent;
  for (const s of tree.module.structs) {
    if (s.start !== undefined && s.end !== undefined && s.start <= node.first && node.first < s.end) return s;
  }
  return tree.module;
}

/** The outermost node of `after` whose id `before` does not have: the root of inserted code. */
export function insertedNode(before: SyntaxTree, after: SyntaxTree): ViewNode | null {
  for (const n of after.nodes) {
    if (!before.byId(n.id) && (n.parent === null || before.byId(n.parent.id))) return n;
  }
  return null;
}

/** The node whose role rules hold a parent's children: past an `if` and a `ForEach`, null for the root. */
export function holderOf(parent: ViewNode | null): ViewNode | null {
  let holder = parent;
  while (holder && (holder.kind === "if" || TRANSPARENT.has(holder.name))) holder = holder.parent;
  return holder;
}

/** A role title with its indefinite article. */
export function article(title: string): string {
  return `${/^[aeiou]/i.test(title) ? "an" : "a"} ${title}`;
}

/** Every `let` and closure parameter a module declares, with the offset of its declaration. */
export function collectDeclarations(module: A.Module, found: (name: string, at: number | undefined) => void): void {
  const walk = (x: unknown): void => {
    if (Array.isArray(x)) {
      for (const y of x) walk(y);
      return;
    }
    if (!x || typeof x !== "object") return;
    const node = x as { kind?: string; name?: string; params?: string[]; start?: number };
    if (node.kind === "LetStmt") found(node.name!, node.start);
    if (node.kind === "Closure") for (const p of node.params ?? []) found(p, node.start);
    for (const [k, v] of Object.entries(x)) if (k !== "loc" && v && typeof v === "object") walk(v);
  };
  walk(module.statements);
  for (const st of module.structs) {
    walk(st.body);
    for (const p of st.properties) walk(p.default);
  }
}

/** The identifiers an expression uses that it does not declare itself (closure parameters, `let`s). */
export function freeNames(x: unknown, bound: ReadonlySet<string>, out: Set<string>): void {
  if (Array.isArray(x)) {
    // A list of statements: a `let` binds its name for the statements after it.
    let b = bound;
    for (const y of x) {
      freeNames(y, b, out);
      const let_ = y as { kind?: string; name?: string };
      if (let_?.kind === "LetStmt") b = new Set([...b, let_.name!]);
    }
    return;
  }
  if (!x || typeof x !== "object") return;
  const node = x as { kind?: string; name?: string; params?: string[]; body?: unknown; value?: unknown };
  if (node.kind === "Ident") {
    if (!bound.has(node.name!)) out.add(node.name!);
    return;
  }
  if (node.kind === "Closure") {
    freeNames(node.body, new Set([...bound, ...(node.params ?? [])]), out);
    return;
  }
  for (const [k, v] of Object.entries(x)) if (k !== "loc" && v && typeof v === "object") freeNames(v, bound, out);
}

/** Why a command cannot act on a node that stands outside its parent's statement children. */
export function notPlaced(n: ViewNode): string {
  return `${n.name} is not placed among its parent's children (an argument, a modifier's content or a struct body)`;
}

/** Every string identifier of a tree's `.id(…)` modifiers. */
export function usedIdentifiers(tree: SyntaxTree): Set<string> {
  const used = new Set<string>();
  for (const n of tree.nodes) for (const id of identifiersOf(n)) used.add(id);
  return used;
}

/**
 * A view's code with each `.id("x")` that `used` holds renamed to `x-copy`, or `x-copy-<n>` with `n` the
 * smallest integer from 2 that `used` does not hold ({@link copyName}, R-EDIT-008.C2, C11); every
 * identifier of the result is added to `used`.
 */
export function freshIdentifiers(code: string, used: Set<string>): string {
  let tree = parseTree(code).tree;
  if (!tree) return code;
  for (const id of tree.nodes.map((n) => n.id)) {
    const n = tree.byId(id);
    const x = n ? identifiersOf(n)[0] : undefined;
    if (!n || x === undefined) continue;
    if (!used.has(x)) {
      used.add(x);
      continue;
    }
    const fresh = copyName(used, x);
    const r = edit(tree, { op: "rename", node: id, id: fresh });
    if ("error" in r) continue;
    used.add(fresh);
    tree = r.tree;
  }
  return tree.source;
}

/**
 * The views pasted text holds (R-EDIT-008.C5, C6): each top-level view's code at column 0 with its
 * comment lines, and the element names of the calls among them; refused, with the syntax
 * diagnostics, when the text does not parse, and when it holds no view or anything but views.
 */
export function pastedViews(text: unknown): { codes: string[]; elements: string[] } | EditRefusal {
  if (typeof text !== "string") return { error: "the pasted text is not a string", diagnostics: [] };
  const r = parseTree(text.replace(/^(?:[ \t]*\r?\n)+/, "").replace(/\s+$/, ""));
  if (!r.tree) {
    const errors = r.diagnostics.filter((d) => d.severity === "error");
    const d = errors[0];
    const at = d && d.location.line ? ` (line ${d.location.line}, column ${d.location.col})` : "";
    return { error: `the pasted text does not parse: ${d ? d.message : "unknown error"}${at}`, diagnostics: errors };
  }
  const tree = r.tree;
  const m = tree.module;
  if (m.imports.length || m.structs.length || m.attributes.length) {
    return { error: "the pasted text must hold views only, not an import, a directive or a struct", diagnostics: [] };
  }
  const roots: ViewNode[] = [];
  for (const s of m.statements) {
    const root = tree.roots.find((n) => (s.kind === "IfStmt" ? n.syntax === s : s.kind === "ExprStmt" && n.expr === s.expr));
    if (!root) return { error: "the pasted text must hold views only, not a let or another statement", diagnostics: [] };
    roots.push(root);
  }
  if (!roots.length) return { error: "the pasted text holds no view", diagnostics: [] };
  return { codes: roots.map((n) => nodeCode(tree, n)), elements: roots.filter((n) => n.kind === "call").map((n) => n.name) };
}

/** An edit refusal as a sentence: its first letter capitalised. */
export function sentence(text: string): string {
  return text ? text[0]!.toUpperCase() + text.slice(1) : text;
}

export function sameList<T>(a: readonly T[], b: readonly T[]): boolean {
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

export function sameDiagnostics(a: readonly Diagnostic[], b: readonly Diagnostic[]): boolean {
  return a.length === b.length && a.every((d, i) => JSON.stringify(d.toJSON()) === JSON.stringify(b[i].toJSON()));
}

/**
 * The selection after a Shift-click on `target` (R-EDIT-008.C8): the siblings from the selection's first
 * node to `target`, both included, the first node staying first; `target` alone with no selection, or
 * when it is not their sibling.
 */
export function rangeSelection(tree: SyntaxTree, selected: readonly string[], target: ViewNode): string[] {
  const anchor = selected.length ? tree.byId(selected[0]!) : null;
  const group = siblingGroup(tree, target);
  if (!anchor || siblingGroup(tree, anchor) !== group) return [target.id];
  const siblings = tree.nodes.filter((n) => siblingGroup(tree, n) === group).sort((a, b) => a.first - b.first);
  const a = siblings.indexOf(anchor);
  const b = siblings.indexOf(target);
  const range = a <= b ? siblings.slice(a, b + 1) : siblings.slice(b, a + 1).reverse();
  return range.map((n) => n.id);
}

/**
 * The selection after a Cmd/Ctrl-click on `target` (R-EDIT-008.C8): without it when it is selected,
 * else with it added; `target` alone when it is not a sibling of the selection.
 */
export function toggledSelection(tree: SyntaxTree, selected: readonly string[], target: ViewNode): string[] {
  if (selected.includes(target.id)) return selected.filter((id) => id !== target.id);
  const anchor = selected.length ? tree.byId(selected[0]!) : null;
  if (!anchor || siblingGroup(tree, anchor) !== siblingGroup(tree, target)) return [target.id];
  return [...selected, target.id];
}

/**
 * The selection after deleting the selected nodes (R-EDIT-002.C6): the statement after the last of them
 * in their body that is not deleted, else the one before it, else their parent view node (none at the
 * top level).
 */
export function afterDelete(tree: SyntaxTree | null, selected: readonly string[]): string[] {
  const nodes = selected.map((id) => tree?.byId(id)).filter((n): n is ViewNode => !!n).sort((a, b) => a.first - b.first);
  const last = nodes[nodes.length - 1];
  const body = tree && last ? bodySiblings(tree, last) : null;
  if (!last || !body) return [];
  const kept = body.filter((n) => !nodes.includes(n));
  const next = kept.find((n) => n.first > last.first) ?? [...kept].reverse().find((n) => n.first < last.first) ?? last.parent;
  return next ? [next.id] : [];
}
