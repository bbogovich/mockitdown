/**
 * Drag and drop onto `<mockitdown-editor>` (R-TOOL-005, `./drag.ts`, A-WEB-5): while a gallery card or
 * outline rows are dragged over the view, the innermost container under the pointer
 * (`session.isContainer`; the top level when there is none), the gap between its children nearest the
 * pointer, the session's answer (`checkDrop`), and the drop target and insertion bar drawn for it in
 * the overlay. A drop calls `session.drop`; the session decides (A-WEB-5.K2). Only the session's active
 * mockup takes drops. Imports nothing from editor.ts.
 */

import type { DesignSession, DropPosition } from "../design/session.js";
import type { Drag, DropAnswer } from "./drag.js";
import { insertionBar, layoutAxis, outerBox, placeAt, relativeBox, type Axis, type Box } from "./editor-geometry.js";

/** What the drop target reads from, and asks of, its editor. */
export interface DropHost {
  /** The editor's shadow root, whose elements are hit-tested. */
  root(): ShadowRoot;
  /** The rendering's `view` part, or null before the first render. */
  view(): HTMLElement | null;
  /** The name of the mockup shown, or null. */
  mockup(): string | null;
  /** The current session, or null. */
  current(): DesignSession | null;
  /** The editor's session, attaching it when needed. */
  session(): DesignSession;
  /** The pack of the last render, whose role rules a drop is checked by. */
  pack(): string;
  /** The editor host's client rectangle. */
  rect(): DOMRect;
  /** The client pixels per CSS pixel of the editor (R-TOOL-011.C8). */
  scale(host: DOMRect): number;
  /** Redraw the overlay. */
  redraw(): void;
}

/** The drop position the editor shows during a drag: its container, the bar and the session's answer. */
interface DropMark {
  position: DropPosition;
  allowed: boolean;
  container: Box;
  bar: Box;
  /** The axis the container's children are laid out along; the bar runs across it. */
  axis: Axis;
}

export class EditorDrop {
  readonly #host: DropHost;
  #mark: DropMark | null = null;

  constructor(host: DropHost) {
    this.#host = host;
  }

  /** C3, C4: the innermost container under a point, the gap nearest it, and the session's answer. */
  over(drag: Drag, x: number, y: number): DropAnswer | null {
    const h = this.#host;
    const session = h.current();
    const view = h.view();
    const name = h.mockup();
    if (!session || !view || drag.session !== session || name === null || session.active !== name) return this.clear();
    const root = h.root() as ShadowRoot & { elementsFromPoint?: (x: number, y: number) => Element[] };
    const hits = typeof root.elementsFromPoint === "function" ? root.elementsFromPoint(x, y) : [];
    if (!hits.some((e) => e === view || view.contains(e))) return this.clear();
    const pack = h.pack();
    let containerEl: Element = view;
    let parent: string | null = null;
    for (const e of hits) {
      if (e === view || !view.contains(e) || !e.hasAttribute("data-mkd-node")) continue;
      const id = session.nodeFor(name, e.getAttribute("data-mkd-node")!);
      if (id !== null && session.isContainer(id, pack)) {
        containerEl = e;
        parent = id;
        break;
      }
    }
    const host = h.rect();
    const scale = h.scale(host);
    const children = session.childrenOf(parent);
    const rects: { index: number; box: Box }[] = [];
    children.forEach((id, index) => {
      const box = this.#boxWithin(session, name, containerEl, id);
      if (box) rects.push({ index, box: relativeBox(box, host, scale) });
    });
    const axis = layoutAxis(containerEl, rects.map((r) => r.box));
    const px = (x - host.left) / scale;
    const py = (y - host.top) / scale;
    const centre = (b: Box): number => (axis === "vertical" ? b.top + b.height / 2 : b.left + b.width / 2);
    const k = rects.findIndex((r) => centre(r.box) > (axis === "vertical" ? py : px));
    const index = k < 0 ? (rects.length ? rects[rects.length - 1]!.index + 1 : "end") : rects[k]!.index;
    const container = relativeBox(containerEl.getBoundingClientRect(), host, scale);
    const prev = k < 0 ? rects[rects.length - 1]?.box : k > 0 ? rects[k - 1]!.box : undefined;
    const next = k < 0 ? undefined : rects[k]!.box;
    const position: DropPosition = { parent, index: index === "end" || index >= children.length ? "end" : index };
    const check = session.checkDrop(drag.source, position, pack);
    this.#mark = { position, allowed: check.ok, container, bar: insertionBar(axis, container, prev, next), axis };
    h.redraw();
    return check.ok ? { allowed: true } : { allowed: false, reason: check.reason };
  }

  /** The drag left the editor, or no longer points at a place in it: the marks go. */
  clear(): null {
    if (this.#mark !== null) {
      this.#mark = null;
      this.#host.redraw();
    }
    return null;
  }

  /** C5, C6: one session operation — an insert, selected, or a move of the dragged nodes. */
  drop(drag: Drag): void {
    const mark = this.#mark;
    this.#mark = null;
    this.#host.redraw();
    if (mark?.allowed) this.#host.session().drop(drag.source, mark.position, this.#host.pack());
  }

  /** Draw the drop target and the insertion bar into the overlay, in the refused colour when refused. */
  draw(overlay: HTMLElement): void {
    const drop = this.#mark;
    if (!drop) return;
    const place = (cls: string, part: string, at: Box): HTMLElement => {
      const d = document.createElement("div");
      d.className = `${cls}${drop.allowed ? "" : ` ${cls}--refused`}`;
      d.setAttribute("part", part);
      placeAt(d, at);
      overlay.append(d);
      return d;
    };
    place("mkd-editor__drop", "drop-target", drop.container).dataset.refused = String(!drop.allowed);
    const bar = place("mkd-editor__bar", "drop-bar", drop.bar);
    bar.dataset.orientation = drop.axis === "vertical" ? "horizontal" : "vertical";
    bar.dataset.refused = String(!drop.allowed);
  }

  /** The box around a child node's outermost elements inside a container element, or null when it has none there. */
  #boxWithin(session: DesignSession, name: string, container: Element, id: string): Box | null {
    const node = session.tree(name)?.byId(id);
    if (!node) return null;
    return outerBox(Array.from(container.querySelectorAll(`[data-mkd-node="${node.ordinal}"],[data-mkd-derived="${node.ordinal}"]`)));
  }
}
