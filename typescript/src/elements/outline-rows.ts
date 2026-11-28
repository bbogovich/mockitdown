/**
 * The rows of `<mockitdown-outline>` (R-TOOL-002, A-WEB-5): built from the views of a mockup's
 * edit-mode evaluation (R-EDIT-004) — one row per view a view node produced or derived, nested as the
 * views are, views no view node produced skipped with their children taking their place — and drawn as
 * `treeitem` elements. Pure functions of the views, the session's node mapping and the row's state;
 * they change nothing (A-WEB-5.K2). Imports nothing from outline.ts, which re-exports `OutlineRow` and
 * `OUTLINE_INDENT`.
 */

import { ViewList, type Pack, type View } from "../core/index.js";
import type { ViewNode } from "../core/syntax/tree.js";
import type { DesignSession } from "../design/session.js";
import { LINK_SVG } from "./outline-css.js";

/** The indent of one level of the tree, in CSS pixels (C3). */
export const OUTLINE_INDENT = 14;

/** One row of the tree: a view a view node produced or derived. */
export interface OutlineRow {
  /** Stable across rebuilds while the nodes keep their ids: keeps the row's expansion. */
  readonly key: string;
  /** 1 for a top-level row. */
  readonly level: number;
  /** The element name (`View.name`). */
  readonly name: string;
  /** The main label: the first positional argument when its value is a string, else "". */
  readonly label: string;
  /** The `.id(…)` value, else "". */
  readonly id: string;
  /** Whether the view was derived from a `ForEach`, an `if` or a struct call (R-EDIT-004.C5). */
  readonly derived: boolean;
  /** The node the row selects: the one that derived it, else its own; null when the tree has none. */
  readonly node: string | null;
  readonly parent: OutlineRow | null;
  readonly children: OutlineRow[];
}

/** How a drawn row shows: expanded, selected, hovered, current. */
export interface RowState {
  readonly expanded: boolean;
  readonly selected: boolean;
  readonly hovered: boolean;
  readonly current: boolean;
}

/** The views directly inside a view, in the order `walk` visits them: content, slots, modifier content, view-list attributes. */
function childViews(v: View): View[] {
  const out: View[] = [...v.children];
  for (const s of v.slots.values()) out.push(...s);
  for (const m of v.modifiers) {
    if (m.content) out.push(...m.content);
    for (const s of m.slots.values()) out.push(...s);
  }
  for (const a of v.attrs.values()) if (a instanceof ViewList) out.push(...a.views);
  return out;
}

/** The main label of a view (C3): its first argument when that is positional and its value a string. */
function mainLabel(v: View, node: ViewNode | null, pack: Pack): string {
  if (!node || node.kind !== "call" || node.syntax.kind !== "Call") return "";
  const first = node.syntax.args[0];
  if (!first || first.label !== null) return "";
  let value: unknown;
  const el = v.element;
  if (el && el.params.length) {
    const param = el.params[0]!;
    value = v.attrs.get(el.attrFor(param) ?? (pack.attrs.get(param, param) as string));
  } else {
    value = v.extra_args[0];
  }
  return typeof value === "string" ? value : "";
}

/** The `.id(…)` of a view, else "". */
function viewId(v: View): string {
  const value = v.mod("id")?.arg();
  return typeof value === "string" ? value : value === null || value === undefined ? "" : String(value);
}

/** The rows of a mockup's evaluated views, top level first. */
export function rowsFrom(session: DesignSession, mockup: string, views: readonly View[], pack: Pack): OutlineRow[] {
  const tree = session.tree(mockup);
  const seen = new Map<string, number>();
  const roots: OutlineRow[] = [];
  const visit = (list: readonly View[], level: number, parent: OutlineRow | null): void => {
    for (const v of list) {
      if (!v.node && !v.derived) {
        visit(childViews(v), level, parent);
        continue;
      }
      const own = v.node ? session.nodeFor(mockup, v.node) : null;
      const by = v.derived ? session.nodeFor(mockup, v.derived) : null;
      const base = `${own ?? "-"}/${by ?? "-"}`;
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const row: OutlineRow = {
        key: `${base}#${count}`,
        level,
        name: v.name,
        label: mainLabel(v, own !== null && tree ? tree.byId(own) : null, pack),
        id: viewId(v),
        derived: !!v.derived,
        node: by ?? own,
        parent,
        children: [],
      };
      (parent ? parent.children : roots).push(row);
      visit(childViews(v), level + 1, row);
    }
  };
  visit(views, 1, null);
  return roots;
}

/** Every row of a tree in document order. */
export function allRows(roots: readonly OutlineRow[]): OutlineRow[] {
  const out: OutlineRow[] = [];
  const flat = (rows: readonly OutlineRow[]): void => {
    for (const r of rows) {
      out.push(r);
      flat(r.children);
    }
  };
  flat(roots);
  return out;
}

/** The rows whose ancestors are all expanded, in document order. */
export function visibleRows(roots: readonly OutlineRow[], expanded: (row: OutlineRow) => boolean): OutlineRow[] {
  const out: OutlineRow[] = [];
  const add = (rows: readonly OutlineRow[]): void => {
    for (const r of rows) {
      out.push(r);
      if (r.children.length && expanded(r)) add(r.children);
    }
  };
  add(roots);
  return out;
}

/** The `treeitem` element of a row, the `index`-th visible one. */
export function rowElement(doc: Document, row: OutlineRow, index: number, state: RowState): HTMLElement {
  const el = doc.createElement("div");
  el.id = `row-${index}`;
  el.className = "mkd-outline__row";
  el.setAttribute("part", "row");
  el.setAttribute("role", "treeitem");
  el.setAttribute("aria-level", String(row.level));
  el.setAttribute("aria-selected", String(state.selected));
  if (row.children.length) el.setAttribute("aria-expanded", String(state.expanded));
  if (row.derived) el.classList.add("mkd-outline__row--derived");
  if (state.hovered) el.classList.add("mkd-outline__row--hover");
  if (state.current) el.classList.add("mkd-outline__row--current");
  el.dataset.key = row.key;
  el.style.paddingInlineStart = `${(row.level - 1) * OUTLINE_INDENT}px`;
  const twisty = doc.createElement("span");
  twisty.className = `mkd-outline__twisty${row.children.length ? state.expanded ? " mkd-outline__twisty--open" : " mkd-outline__twisty--closed" : ""}`;
  twisty.setAttribute("part", "twisty");
  twisty.setAttribute("aria-hidden", "true");
  el.append(twisty);
  if (row.derived) el.insertAdjacentHTML("beforeend", LINK_SVG);
  const nameEl = doc.createElement("span");
  nameEl.className = "mkd-outline__name";
  nameEl.setAttribute("part", "name");
  nameEl.textContent = row.name;
  el.append(nameEl);
  if (row.label) {
    const label = doc.createElement("span");
    label.className = "mkd-outline__label";
    label.setAttribute("part", "label");
    label.textContent = row.label;
    el.append(label);
  }
  if (row.id) {
    const chip = doc.createElement("span");
    chip.className = "mkd-outline__chip";
    chip.setAttribute("part", "chip");
    chip.textContent = `#${row.id}`;
    el.append(chip);
  }
  return el;
}
