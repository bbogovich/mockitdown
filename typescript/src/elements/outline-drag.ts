/**
 * Drag and drop in `<mockitdown-outline>` (R-TOOL-005, `./drag.ts`, A-WEB-5): a row of a view that is
 * not derived drags its node (the selection, when the row is one of several selected rows); over a row
 * the drop goes before the row, inside it or after it, by the upper, middle or lower third of the row,
 * and below the last row to the end of the mockup's top level; the position is marked on the row (or
 * the tree) with the session's answer (`checkDrop`). A drop calls `session.drop`; the session decides
 * (A-WEB-5.K2). Imports nothing from outline.ts.
 */

import type { DesignSession, DropPosition, DropZone } from "../design/session.js";
import { armDrag, type Drag, type DropAnswer } from "./drag.js";
import type { OutlineRow } from "./outline-rows.js";

/** What the drag and drop reads from, and asks of, its outline. */
export interface OutlineDragHost {
  /** The outline's shadow root, whose elements are hit-tested. */
  root(): ShadowRoot;
  /** The tree element. */
  tree(): HTMLElement | null;
  /** The current session, or null. */
  current(): DesignSession | null;
  /** The outline's session, attaching it when needed. */
  session(): DesignSession;
  /** The mockup the rows belong to, or null. */
  mockup(): string | null;
  /** Whether the Elements tab is shown. */
  showsTree(): boolean;
  /** The pack of the rows' evaluation, whose role rules a drop is checked by. */
  pack(): string;
  /** The row of a key, if any. */
  row(key: string | undefined): OutlineRow | undefined;
  /** The row an event happened on, if any. */
  rowAt(e: Event): OutlineRow | undefined;
}

/** The drop position an outline shows during a drag: its row (null: the end of the top level), zone and answer. */
interface DropMark {
  key: string | null;
  zone: DropZone | "end";
  position: DropPosition | null;
  allowed: boolean;
}

export class OutlineDrag {
  readonly #host: OutlineDragHost;
  #drop: DropMark | null = null;

  constructor(host: OutlineDragHost) {
    this.#host = host;
  }

  /** C1: a row of a view that is not derived drags its node, or the selection it is part of. */
  press(e: PointerEvent): void {
    const h = this.#host;
    const row = h.rowAt(e);
    if (!row || row.derived || row.node === null) return;
    if (e.composedPath().some((t) => t instanceof HTMLElement && t.classList.contains("mkd-outline__twisty"))) return;
    const mockup = h.mockup();
    const node = row.node;
    armDrag(e, () => {
      const session = h.session();
      if (mockup === null || session.active !== mockup) return null;
      const sel = session.selection;
      const nodes = sel.length > 1 && sel.includes(node) ? [...sel] : [node];
      const label = nodes.length > 1 ? `${row.name} + ${nodes.length - 1}` : row.name;
      return { session, source: { kind: "nodes", mockup, nodes }, label };
    });
  }

  /** C2, C4: the drop position at a point — before, inside or after the row by its thirds — and the session's answer. */
  over(drag: Drag, x: number, y: number): DropAnswer | null {
    const h = this.#host;
    const session = h.current();
    if (!session || drag.session !== session || session.active === null || session.active !== h.mockup() || !h.showsTree()) {
      this.show(null);
      return null;
    }
    const root = h.root() as ShadowRoot & { elementsFromPoint?: (x: number, y: number) => Element[] };
    const hits = typeof root.elementsFromPoint === "function" ? root.elementsFromPoint(x, y) : [];
    const el = hits.find((e): e is HTMLElement => e instanceof HTMLElement && e.getAttribute("role") === "treeitem");
    const row = el ? h.row(el.dataset.key) : undefined;
    let state: DropMark;
    let reason: string | undefined;
    if (row && el && row.node !== null) {
      const r = el.getBoundingClientRect();
      const zone: DropZone = y < r.top + r.height / 3 ? "before" : y > r.top + (2 * r.height) / 3 ? "after" : "inside";
      const position = session.dropPosition(row.node, zone);
      if ("error" in position) {
        state = { key: row.key, zone, position: null, allowed: false };
        reason = position.error;
      } else {
        const check = session.checkDrop(drag.source, position, h.pack());
        state = { key: row.key, zone, position, allowed: check.ok };
        if (!check.ok) reason = check.reason;
      }
    } else if (hits.includes(h.tree()!) && !row) {
      const position: DropPosition = { parent: null, index: "end" };
      const check = session.checkDrop(drag.source, position, h.pack());
      state = { key: null, zone: "end", position, allowed: check.ok };
      if (!check.ok) reason = check.reason;
    } else {
      this.show(null);
      return null;
    }
    this.show(state);
    return state.allowed ? { allowed: true } : { allowed: false, reason };
  }

  drop(drag: Drag): void {
    const state = this.#drop;
    this.show(null);
    if (!state?.allowed || !state.position) return;
    // C5, C6: one session operation — an insert, selected, or a move of the dragged nodes.
    this.#host.session().drop(drag.source, state.position, this.#host.pack());
  }

  /** Show a drop position, or none. */
  show(state: DropMark | null): void {
    this.#drop = state;
    this.mark();
  }

  /** Mark the row (or the tree's end) where the drop goes; called again after every draw. */
  mark(): void {
    const tree = this.#host.tree();
    if (!tree) return;
    const zones = ["before", "inside", "after"];
    for (const el of Array.from(tree.querySelectorAll<HTMLElement>("[data-drop]"))) {
      el.removeAttribute("data-drop");
      for (const z of zones) el.classList.remove(`mkd-outline__row--drop-${z}`);
      el.classList.remove("mkd-outline__row--drop-refused");
    }
    tree.classList.remove("mkd-outline__tree--drop-end", "mkd-outline__tree--drop-refused");
    tree.removeAttribute("data-drop");
    const d = this.#drop;
    if (!d) return;
    if (d.key === null) {
      tree.dataset.drop = d.allowed ? "end" : "end refused";
      tree.classList.add("mkd-outline__tree--drop-end");
      if (!d.allowed) tree.classList.add("mkd-outline__tree--drop-refused");
      return;
    }
    const el = tree.querySelector<HTMLElement>(`[data-key="${CSS.escape(d.key)}"]`);
    if (!el) return;
    el.dataset.drop = d.allowed ? d.zone : `${d.zone} refused`;
    el.classList.add(`mkd-outline__row--drop-${d.zone}`);
    if (!d.allowed) el.classList.add("mkd-outline__row--drop-refused");
  }
}
