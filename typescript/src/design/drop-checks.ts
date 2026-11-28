/**
 * The design session's drag-and-drop checks (R-TOOL-005): pure functions of the active mockup's tree
 * that name the statement children a drop position counts, tell whether a node is a container a drop
 * goes into, give the drop position beside or inside a node, and check a drop against the role rules
 * and the edit operation it would be. They change nothing; `DesignSession` calls them and makes the
 * drop as one of its edits, so that it stays the single owner of every editing rule (A-WEB-5.K2).
 *
 * Imports the session's types and helpers, never `session.ts`; not exported from `mockitdown/design`.
 */

import { registry } from "../core/packs/registry.js";
import { canContain, holdsChildren, rolesLoaded } from "../core/roles.js";
import { edit, statementChildren, type EditOp } from "../core/syntax/edit.js";
import type { SyntaxTree } from "../core/syntax/tree.js";
import { sentence } from "./session-helpers.js";
import { TRANSPARENT, type DragSource, type DropCheck, type DropPosition, type DropZone, type Refused } from "./session-types.js";

/** The statement children of a node (null: of the top level) that a drop position's `index` counts, as ids; empty when there is no such node. */
export function childrenIn(tree: SyntaxTree, parent: string | null): string[] {
  const node = parent === null ? null : tree.byId(parent);
  if (parent !== null && !node) return [];
  return statementChildren(tree, node ?? null).map((n) => n.id);
}

/**
 * Whether a node is a container that a drop in the view goes into (C3): an element call (not a
 * `ForEach`) that already has statement children, or whose element holds children in `pack`
 * (R-PACK-016).
 */
export function containerIn(tree: SyntaxTree, node: string, pack: string): boolean {
  const n = tree.byId(node);
  if (!n || n.kind !== "call" || TRANSPARENT.has(n.name)) return false;
  if (statementChildren(tree, n).length) return true;
  return rolesLoaded() && registry.ids().includes(pack) && holdsChildren(pack, n.name);
}

/**
 * The drop position relative to a node (C2): before or after it among its parent's statement
 * children, or as the last child inside it. Refused when the node stands where no statement goes
 * beside it (an argument, a modifier's content, a struct body).
 */
export function dropPositionIn(tree: SyntaxTree, node: string, zone: DropZone): DropPosition | Refused {
  const n = tree.byId(node);
  if (!n) return { error: `${JSON.stringify(node)} is not a node of the active mockup` };
  if (zone === "inside") return { parent: n.id, index: "end" };
  const k = statementChildren(tree, n.parent).indexOf(n);
  if (k < 0) return { error: `${n.name} is not placed among its parent's children, so nothing can be dropped beside it` };
  return { parent: n.parent?.id ?? null, index: zone === "before" ? k : k + 1 };
}

/**
 * Whether a drag may drop at a position of mockup `name`, whose tree is `tree` and whose code parses or
 * not (C4): the parent element must accept every dragged element by the role rules of `pack`
 * (R-PACK-016.C6; a `ForEach` or an `if` defers to the element above it), moved nodes may not go
 * inside themselves or their descendants, and the edit operation must accept the drop. Each refusal is
 * a sentence for the user.
 */
export function checkDropIn(
  name: string | null, tree: SyntaxTree | null, parses: boolean, source: DragSource, position: DropPosition, pack: string,
): DropCheck {
  if (name === null || !tree) return { ok: false, reason: "There is no mockup to drop into" };
  if (!parses) return { ok: false, reason: "The code does not parse: fix it in the code view first" };
  const parent = position.parent === null ? null : tree.byId(position.parent);
  if (position.parent !== null && !parent) return { ok: false, reason: "The drop position is not in the mockup" };
  let dragged: string[];
  if (source.kind === "nodes") {
    if (source.mockup !== name) return { ok: false, reason: `Elements of ${source.mockup} cannot be moved into ${name}` };
    const nodes = source.nodes.map((id) => tree.byId(id));
    if (!nodes.length || nodes.some((n) => !n)) return { ok: false, reason: "The dragged elements are no longer in the mockup" };
    for (let p = parent; p; p = p.parent) {
      const own = nodes.find((n) => n === p);
      if (own) {
        return { ok: false, reason: p === parent
          ? `Cannot move ${own.name} into itself`
          : `Cannot move ${own.name} into one of its own descendants` };
      }
    }
    dragged = nodes.map((n) => n!.name);
  } else dragged = [source.name];
  if (rolesLoaded() && registry.ids().includes(pack)) {
    let holder = parent;
    while (holder && (holder.kind === "if" || TRANSPARENT.has(holder.name))) holder = holder.parent;
    for (const child of dragged) {
      const r = canContain(pack, holder ? holder.name : null, child);
      if (!r.ok) return { ok: false, reason: r.reason };
    }
  }
  const op: EditOp = source.kind === "element"
    ? { op: "insert", parent: position.parent, index: position.index, code: source.code }
    : { op: "move", nodes: [...source.nodes], parent: position.parent, index: position.index };
  const r = edit(tree, op);
  if ("error" in r) return { ok: false, reason: sentence(r.error) };
  return { ok: true };
}
