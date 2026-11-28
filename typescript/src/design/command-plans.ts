/**
 * The design session's command planners (R-EDIT-009, A-WEB-4): pure functions that check a command
 * on the active mockup's tree and plan it as edit operations ({@link CommandPlan}), or refuse it with a
 * sentence for the user. They read the session through the narrow {@link PlanContext} and change
 * nothing; {@link DesignSession} calls them, applies a plan as one step of its history and notifies its
 * listeners, so it stays the single owner of the editing rules (A-WEB-5.K2).
 */

import type * as A from "../core/syntax/ast.js";
import { indentUnit, nodeCode, statementChildren, type EditRefusal } from "../core/syntax/edit.js";
import { registry } from "../core/packs/registry.js";
import { canContain, labelUnderstood, roleRule, rolesLoaded } from "../core/roles.js";
import type { SyntaxTree, ViewNode } from "../core/syntax/tree.js";
import { article, collectDeclarations, freeNames, holderOf, notPlaced } from "./session-helpers.js";
import { COMPONENT_NAME, ELEMENT_NAME, type CommandPlan, type OpOf } from "./session-types.js";

/** What the planners read of the session: its selection, and whether a node of the active mockup is a container. */
export interface PlanContext {
  readonly selection: readonly string[];
  isContainer(node: string, pack: string): boolean;
}

/** The selected nodes, when there are some and each is placed among its parent's statement children. */
export function placedSelection(ctx: PlanContext, tree: SyntaxTree): ViewNode[] | EditRefusal {
  const nodes = selectedNodes(ctx, tree);
  if (!nodes.length) return { error: "nothing is selected", diagnostics: [] };
  for (const n of nodes) if (statementChildren(tree, n.parent).indexOf(n) < 0) return { error: notPlaced(n), diagnostics: [] };
  return nodes;
}

/** Whether the role rules of `pack` can be asked. */
export function rulesFor(pack: string): boolean {
  return rolesLoaded() && registry.ids().includes(pack);
}

/** An element of `pack`, or null (also when the pack is not loaded). */
export function packElement(pack: string, name: string) {
  return registry.ids().includes(pack) ? registry.get(pack).element(name) ?? null : null;
}

export function planWrap(ctx: PlanContext, tree: SyntaxTree, pack: string, name: string): CommandPlan | EditRefusal {
  if (typeof name !== "string" || !ELEMENT_NAME.test(name)) {
    return { error: `${JSON.stringify(name ?? null)} is not an element name: a capitalised identifier, or several joined by dots`, diagnostics: [] };
  }
  const nodes = placedSelection(ctx, tree);
  if ("error" in nodes) return nodes;
  const parent = nodes[0]!.parent;
  if (rulesFor(pack)) {
    const r = canContain(pack, holderOf(parent)?.name ?? null, name);
    if (!r.ok) return { error: r.reason, diagnostics: [] };
    for (const n of nodes) {
      const c = canContain(pack, name, n.name);
      if (!c.ok) return { error: c.reason, diagnostics: [] };
    }
  }
  const index = statementChildren(tree, parent).indexOf(nodes[0]!);
  const parentId = parent?.id ?? null;
  const ids = nodes.map((n) => n.id);
  const ops: OpOf[] = [
    () => ({ op: "insert", parent: parentId, index, code: `${name} {\n}` }),
    (_t, inserted) => ({ op: "move", nodes: ids, parent: inserted[0]!, index: "end" }),
  ];
  return { ops, select: "inserted" };
}

export function planUnwrap(ctx: PlanContext, tree: SyntaxTree, pack: string): CommandPlan | EditRefusal {
  const nodes = placedSelection(ctx, tree);
  if ("error" in nodes) return nodes;
  if (nodes.length !== 1) return { error: "unwrap needs one selected node", diagnostics: [] };
  const n = nodes[0]!;
  const children = n.kind === "call" ? statementChildren(tree, n) : [];
  if (!children.length) return { error: `${n.name} has no children to unwrap`, diagnostics: [] };
  const content = (n.syntax as A.Call).trailing.find(([label]) => label === null)?.[1];
  if (content?.params.length) {
    return { error: `${n.name} declares the parameter ${content.params.join(", ")} for its children, so they cannot stand without it`, diagnostics: [] };
  }
  if (content?.body.some((st) => st.kind === "LetStmt")) {
    return { error: `${n.name} declares a let for its children, so they cannot stand without it`, diagnostics: [] };
  }
  if (rulesFor(pack)) {
    const holder = holderOf(n.parent)?.name ?? null;
    for (const c of children) {
      const r = canContain(pack, holder, c.name);
      if (!r.ok) return { error: r.reason, diagnostics: [] };
    }
  }
  const index = statementChildren(tree, n.parent).indexOf(n);
  const parentId = n.parent?.id ?? null;
  const ids = children.map((c) => c.id);
  return {
    ops: [
      () => ({ op: "move", nodes: ids, parent: parentId, index }),
      () => ({ op: "remove", nodes: [n.id] }),
    ],
    select: ids,
  };
}

export function planConvert(ctx: PlanContext, tree: SyntaxTree, pack: string, name: string): CommandPlan | EditRefusal {
  const nodes = selectedNodes(ctx, tree);
  if (!nodes.length) return { error: "nothing is selected", diagnostics: [] };
  if (nodes.length !== 1) return { error: "convert needs one selected node", diagnostics: [] };
  const n = nodes[0]!;
  if (n.kind === "if") return { error: `${n.ordinal} is an if statement, not an element`, diagnostics: [] };
  if (typeof name !== "string" || !ELEMENT_NAME.test(name)) {
    return { error: `${JSON.stringify(name ?? null)} is not an element name: a capitalised identifier, or several joined by dots`, diagnostics: [] };
  }
  if (!registry.ids().includes(pack)) return { error: `pack '${pack}' is not loaded`, diagnostics: [] };
  const p = registry.get(pack);
  const from = p.element(n.name);
  const to = p.element(name);
  if (!from) return { error: `${n.name} is not an element of pack '${pack}'`, diagnostics: [] };
  if (!to) return { error: `${name} is not an element of pack '${pack}'`, diagnostics: [] };
  if (from.role !== to.role) {
    const title = (role: string) => roleRule(role)?.title ?? role;
    return { error: `${n.name} is ${article(title(from.role))} and ${name} ${article(title(to.role))} in pack '${pack}': convert keeps the role`, diagnostics: [] };
  }
  const index = n.index;
  const at = (t: SyntaxTree) => t.byOrdinal(index)!.id;
  const ops: OpOf[] = [(t) => ({ op: "setName", node: at(t), name })];
  if (n.kind === "call") {
    const call = n.syntax as A.Call;
    const viewArgs = new Set(n.children.map((c) => c.expr));
    for (const arg of call.args) {
      if (arg.label === null) continue;
      const v = arg.value;
      if (v.kind === "Closure" || viewArgs.has(v) || (v.kind === "Ident" && v.binding === true)) continue;
      if (labelUnderstood(p, to, arg.label)) continue;
      const label = arg.label;
      ops.push((t) => ({ op: "setArgument", node: at(t), label, value: null }));
    }
    const positional = call.args.filter((a) => a.label === null).length;
    for (let k = positional - 1; k >= to.params.length; k--) {
      ops.push((t) => ({ op: "setArgument", node: at(t), label: null, position: k, value: null }));
    }
  }
  return { ops, select: (t) => [at(t)] };
}

/** What extract asks of the selection whatever the name (C7): placed nodes using nothing declared outside them. */
export function checkExtractSelection(ctx: PlanContext, tree: SyntaxTree): ViewNode[] | EditRefusal {
  const nodes = placedSelection(ctx, tree);
  if ("error" in nodes) return nodes;
  const inside = (at: number | undefined) => at !== undefined && nodes.some((n) => n.span.start <= at && at < n.span.end);
  const outside = new Set<string>();
  collectDeclarations(tree.module, (name, at) => {
    if (!inside(at)) outside.add(name);
  });
  const struct = tree.module.structs.find((st) => st.start !== undefined && st.end !== undefined && st.start <= nodes[0]!.first && nodes[0]!.first < st.end);
  for (const prop of struct?.properties ?? []) outside.add(prop.name);
  const used = new Set<string>();
  for (const n of nodes) freeNames(n.expr, new Set(), used);
  const bad = [...used].find((u) => outside.has(u));
  if (bad !== undefined) return { error: `the selection uses ${bad}, declared outside it`, diagnostics: [] };
  return nodes;
}

export function planExtract(ctx: PlanContext, tree: SyntaxTree, pack: string, name: string): CommandPlan | EditRefusal {
  if (typeof name !== "string" || !COMPONENT_NAME.test(name)) {
    return { error: `${JSON.stringify(name ?? null)} is not a component name: an identifier beginning with an uppercase letter`, diagnostics: [] };
  }
  if (tree.module.structs.some((st) => st.name === name)) return { error: `${name} is already a struct of this mockup`, diagnostics: [] };
  if (packElement(pack, name)) return { error: `${name} is an element of pack '${pack}'`, diagnostics: [] };
  if (tree.nodes.some((n) => n.name === name)) {
    return { error: `the mockup already uses ${name}, so the struct would change what it shows`, diagnostics: [] };
  }
  const nodes = checkExtractSelection(ctx, tree);
  if ("error" in nodes) return nodes;
  const unit = indentUnit(tree.source);
  const body = nodes.flatMap((n) => nodeCode(tree, n).split("\n").map((l) => (l ? unit + unit + l : l)));
  const decl = [`struct ${name}: View {`, `${unit}var body: some View {`, ...body, `${unit}}`, "}"].join("\n");
  const parent = nodes[0]!.parent;
  const parentId = parent?.id ?? null;
  const index = statementChildren(tree, parent).indexOf(nodes[0]!);
  const ids = nodes.map((n) => n.id);
  const ops: OpOf[] = [
    () => ({ op: "remove", nodes: ids }),
    () => ({ op: "insert", parent: parentId, index, code: `${name}()` }),
    (t) => {
      const structs = t.module.structs.filter((st) => st.end !== undefined);
      const last = structs[structs.length - 1];
      if (last) return { op: "text", edits: [{ start: last.end!, end: last.end!, text: `\n\n${decl}` }] };
      const first = statementChildren(t, null)[0];
      const at = first ? t.source.lastIndexOf("\n", first.span.start - 1) + 1 : t.source.length;
      return { op: "text", edits: [{ start: at, end: at, text: `${decl}\n\n` }] };
    },
  ];
  return { ops, select: "inserted" };
}

/** The selected nodes of a tree, in source order. */
export function selectedNodes(ctx: PlanContext, tree: SyntaxTree): ViewNode[] {
  return ctx.selection.map((id) => tree.byId(id)).filter((n): n is ViewNode => !!n).sort((a, b) => a.first - b.first);
}

/** Whether pasted elements go into `node` (C5): it is a container whose role accepts each of them. */
export function accepts(ctx: PlanContext, tree: SyntaxTree, node: ViewNode, elements: readonly string[], pack: string): boolean {
  if (!ctx.isContainer(node.id, pack)) return false;
  if (!rolesLoaded() || !registry.ids().includes(pack)) return true;
  return elements.every((e) => canContain(pack, node.name, e).ok);
}
