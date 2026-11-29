/**
 * Components as templates (R-IMP-009, R-EVAL-005.C2): which property a call's content fills.
 *
 * A struct's view-typed properties are its content slots. The evaluator binds arguments to them; this
 * module decides where the unlabelled trailing closure goes and which labelled arguments are view
 * expressions, so the binding rules stay in one place, the same as `python/src/mockitdown/slots.py`.
 */
import type * as A from "./syntax/ast.js";
import { isViewProperty } from "./syntax/ast.js";

/** A content slot: a view-typed, stored (non-computed) property. */
export function isSlot(prop: A.Property): boolean {
  return isViewProperty(prop) && !prop.attributes.includes("computed");
}

/**
 * R-EVAL-005.C2: the slot the unlabelled trailing closure fills among those no labelled argument bound:
 * the one named `content`, else the first in declaration order without a default, else the first.
 */
export function trailingSlot(props: readonly A.Property[], bound: { has(name: string): boolean }): A.Property | null {
  const open = props.filter((p) => isSlot(p) && !bound.has(p.name));
  return open.find((p) => p.name === "content") ?? open.find((p) => p.default === null) ?? open[0] ?? null;
}

/** R-IMP-009.C3: a labelled argument that is not a closure, binding a slot, is a view expression. */
export function isViewArgument(prop: A.Property | undefined, value: A.Node): boolean {
  return prop !== undefined && isSlot(prop) && value.kind !== "Closure";
}
