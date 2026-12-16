/**
 * The design session's command planners (R-EDIT-008, R-EDIT-009, A-WEB-4): pure functions that check a command
 * on the active mockup's tree and plan it as edit operations ({@link CommandPlan}), or refuse it with a
 * sentence for the user. They read the session through the narrow {@link PlanContext} and change
 * nothing; {@link DesignSession} calls them, applies a plan as one step of its history and notifies its
 * listeners, so it stays the single owner of the editing rules (A-WEB-5.K2).
 */

import type * as A from "../core/syntax/ast.js";
import { indentUnit, nodeCode, statementChildren, type EditRefusal, type EditResult } from "../core/syntax/edit.js";
import { registry } from "../core/packs/registry.js";
import { canContain, holdsChildren, labelUnderstood, roleRule, rolesLoaded } from "../core/roles.js";
import type { SyntaxTree, ViewNode } from "../core/syntax/tree.js";
import { article, collectDeclarations, freeNames, freshIdentifiers, holderOf, notPlaced, pastedViews, usedIdentifiers } from "./session-helpers.js";
import { COMPONENT_NAME, ELEMENT_NAME, WRAP_DEFAULT, type CommandChoices, type CommandName, type CommandPlan, type OpOf } from "./session-types.js";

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

/**
 * Duplicate (R-EDIT-008.C1): a copy of each selected node directly after it, the copies selected. In a
 * copy, each `.id("x")` becomes `.id("x-copy")`, or `.id("x-copy-<n>")` with the smallest `n` from 2
 * that is free (C2). Refused when nothing is selected or a selected node is not placed among its
 * parent's children (an argument, a modifier's content, a struct body).
 */
export function planDuplicate(ctx: PlanContext, tree: SyntaxTree): CommandPlan | EditRefusal {
  const nodes = selectedNodes(ctx, tree);
  if (!nodes.length) return { error: "nothing is selected", diagnostics: [] };
  const used = usedIdentifiers(tree);
  const ops: OpOf[] = [];
  for (const n of nodes) {
    if (statementChildren(tree, n.parent).indexOf(n) < 0) return { error: notPlaced(n), diagnostics: [] };
    const code = freshIdentifiers(nodeCode(tree, n), used);
    const id = n.id;
    ops.push((t) => {
      const at = t.byId(id)!;
      return { op: "insert", parent: at.parent?.id ?? null, index: statementChildren(t, at.parent).indexOf(at) + 1, code };
    });
  }
  // Copies are inserted from the last node backwards, so that each finds its original where it was.
  return { ops: ops.reverse(), select: "inserted" };
}

/**
 * Paste (R-EDIT-008.C5): the views `text` holds, in order, selected: as the last children of the
 * selected node when exactly one is selected and it is a container whose role accepts every pasted
 * element (R-PACK-016, with `pack`); else directly after the last selected node; else (nothing
 * selected, or a node not placed among its parent's children) at the end of the mockup's top level. A
 * pasted `.id("x")` the mockup already uses becomes `x-copy` (or `x-copy-<n>`) as in
 * {@link planDuplicate}, and one it does not use is kept (C11). Text that does not parse, or holds
 * anything but views (an import, a directive, a struct, a `let`), is refused with its diagnostics (C6).
 */
export function planPaste(ctx: PlanContext, tree: SyntaxTree, pack: string, text: string): CommandPlan | EditRefusal {
  const views = pastedViews(text);
  if ("error" in views) return views;
  const used = usedIdentifiers(tree);
  const codes = views.codes.map((c) => freshIdentifiers(c, used));
  const nodes = selectedNodes(ctx, tree);
  const only = nodes.length === 1 ? nodes[0]! : null;
  if (only && accepts(ctx, tree, only, views.elements, pack)) {
    return { ops: codes.map((code) => () => ({ op: "insert", parent: only.id, index: "end", code })), select: "inserted" };
  }
  const last = nodes[nodes.length - 1];
  const placed = last && statementChildren(tree, last.parent).indexOf(last) >= 0 ? last : null;
  if (!placed) return { ops: codes.map((code) => () => ({ op: "insert", parent: null, index: "end", code })), select: "inserted" };
  // Each view after the one pasted before it, the first after the last selected node.
  const ops: OpOf[] = codes.map((code) => (t, inserted) => {
    const at = t.byId(inserted[inserted.length - 1] ?? placed.id)!;
    return { op: "insert", parent: at.parent?.id ?? null, index: statementChildren(t, at.parent).indexOf(at) + 1, code };
  });
  return { ops, select: "inserted" };
}

/**
 * Move up or down (R-EDIT-008.C7): each selected node one position among its parent's statement
 * children, the selection kept; an unchanged result (no step) when the first (up) or last (down) of
 * them is at the edge already.
 */
export function planMove(ctx: PlanContext, tree: SyntaxTree, step: -1 | 1): CommandPlan | EditRefusal | EditResult {
  const nodes = selectedNodes(ctx, tree);
  if (!nodes.length) return { error: "nothing is selected", diagnostics: [] };
  const parent = nodes[0]!.parent;
  const children = statementChildren(tree, parent);
  for (const n of nodes) if (children.indexOf(n) < 0) return { error: notPlaced(n), diagnostics: [] };
  const edge = step < 0 ? children.indexOf(nodes[0]!) === 0 : children.indexOf(nodes[nodes.length - 1]!) === children.length - 1;
  if (edge) return { edits: [], source: tree.source, tree };
  const parentId = parent?.id ?? null;
  const order = step < 0 ? nodes : [...nodes].reverse();
  const ops: OpOf[] = order.map((n) => (t) => {
    const at = t.byId(n.id)!;
    const k = statementChildren(t, at.parent).indexOf(at);
    // `index` counts the children before the move: one up is before the previous one, one down after the next.
    return { op: "move", nodes: [n.id], parent: parentId, index: step < 0 ? k - 1 : k + 2 };
  });
  return { ops, select: [...ctx.selection] };
}

/**
 * Wrap (R-EDIT-009.C1): the selected siblings in one new call `<name> { … }` at the place of the first
 * of them, holding them in their order (they keep their ids), the new call selected. Refused with the
 * role rule's sentence when `name` cannot hold one of the nodes or the parent (past an `if` or a
 * `ForEach`) cannot hold `name` in `pack` (C2), and when nothing is selected or a selected node is not
 * placed among its parent's children.
 */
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

/**
 * Unwrap (R-EDIT-009.C3): the one selected node replaced by its statement children, its arguments,
 * modifiers and other closures removed with it, the children selected (they keep their ids). Refused
 * when the node has no children, when the parent cannot hold one of them, and when its content
 * declares a closure parameter or a `let` its children could use (C11).
 */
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

/**
 * Convert (R-EDIT-009.C4): the one selected node's element name replaced by `name` through `setName`
 * (R-EDIT-003.C12), when both are elements of `pack` with the same role, removing the labelled
 * arguments the new element does not understand (R-EVAL-004.C7; a closure, a view or a binding is
 * kept) and the positional ones past the number of its `params` (C5); the converted node, which
 * `setName` gives a new id, selected.
 */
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

/**
 * Extract component (R-EDIT-009.C6): `struct <name>: View` declared with the selected nodes as its
 * `body`, after the mockup's last struct declaration, else before its first view statement, and the
 * nodes replaced by the call `<name>()`, which is selected. Refused when `name` is not an identifier
 * beginning with an uppercase letter, is a struct of the mockup, an element of `pack` or a name the
 * mockup already calls (so that the struct can never embed itself, R-EVAL-005.C10), and when the
 * selection uses a `let`, a closure parameter or a struct property declared outside it (C7).
 */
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

/**
 * Which commands on the selection are enabled on a tree that parses (R-EDIT-009.C8): delete, cut and
 * copy for a selection, duplicate and the moves for placed nodes not at the edge, paste always, wrap
 * for {@link WRAP_DEFAULT}, unwrap as planned, convert for one selected element of `pack`, extract for
 * a selection it could extract under a free name. False for every other command.
 */
export function selectionCommands(ctx: PlanContext, tree: SyntaxTree, pack: string): (c: CommandName) => boolean {
  const nodes = selectedNodes(ctx, tree);
  const placed = nodes.length > 0 && nodes.every((n) => statementChildren(tree, n.parent).includes(n));
  const ok = (p: CommandPlan | ViewNode[] | EditRefusal): boolean => !("error" in p);
  return (c) => {
    switch (c) {
      case "paste": return true;
      case "delete": case "cut": case "copy": return nodes.length > 0;
      case "duplicate": return placed;
      case "moveUp": case "moveDown": {
        if (!placed) return false;
        const children = statementChildren(tree, nodes[0]!.parent);
        return c === "moveUp" ? children.indexOf(nodes[0]!) > 0 : children.indexOf(nodes[nodes.length - 1]!) < children.length - 1;
      }
      case "wrap": return ok(planWrap(ctx, tree, pack, WRAP_DEFAULT));
      case "unwrap": return ok(planUnwrap(ctx, tree, pack));
      case "convert": return nodes.length === 1 && nodes[0]!.kind !== "if" && packElement(pack, nodes[0]!.name) !== null;
      case "extractComponent": return ok(checkExtractSelection(ctx, tree));
    }
    return false;
  };
}

/**
 * What a host's prompt for the `{name}` of wrap, convert or extract component offers (R-EDIT-009.C13):
 * for wrap, {@link WRAP_DEFAULT} and the pack's elements, in its order, that hold children, that the
 * selection's parent may hold and that may hold every selected node; for convert, the pack's other
 * elements of the one selected element's role; for extract component, the first `Component<n>` (from
 * 1) that {@link planExtract} does not refuse as a name. Any other command, or a selection a command
 * cannot take, offers no choices. `platform` is the mockup's, whose elements alone are offered
 * (R-PACK-047.C9); {@link WRAP_DEFAULT} and every name typed still work (C3).
 */
export function planChoices(ctx: PlanContext, tree: SyntaxTree | null, pack: string, command: string, platform: string | null = null): CommandChoices {
  if (command === "extractComponent") {
    let n = 1;
    const called = new Set(tree?.nodes.map((x) => x.name) ?? []);
    const structs = new Set(tree?.module.structs.map((st) => st.name) ?? []);
    while (called.has(`Component${n}`) || structs.has(`Component${n}`) || packElement(pack, `Component${n}`)) n++;
    return { value: `Component${n}`, choices: [] };
  }
  if (command !== "wrap" && command !== "convert") return { value: "", choices: [] };
  const value = command === "wrap" ? WRAP_DEFAULT : "";
  if (!tree || !registry.ids().includes(pack)) return { value, choices: [] };
  const p = registry.get(pack);
  const offered = [...p.elements.keys()].filter((name) => platform === null || p.availability(name).includes(platform));
  if (command === "convert") {
    const nodes = selectedNodes(ctx, tree);
    const from = nodes.length === 1 && nodes[0]!.kind !== "if" ? p.element(nodes[0]!.name) : null;
    if (!from) return { value, choices: [] };
    return { value, choices: offered.filter((name) => name !== nodes[0]!.name && p.element(name)?.role === from.role) };
  }
  const nodes = placedSelection(ctx, tree);
  if ("error" in nodes || !rulesFor(pack)) return { value, choices: [] };
  const holder = holderOf(nodes[0]!.parent)?.name ?? null;
  const choices = offered.filter((name) => holdsChildren(p, name) && canContain(p, holder, name).ok
    && nodes.every((n) => canContain(p, name, n.name).ok));
  return { value, choices };
}
