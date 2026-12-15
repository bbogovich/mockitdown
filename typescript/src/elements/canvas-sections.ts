/**
 * The sections of `<mockitdown-canvas>` (R-TOOL-014, A-WEB-5): each section of the document is a
 * rectangle (part `section`, `data-section`) in a layer behind the frames (part `sections`), its name at
 * its top left corner (part `section-label`) and a resize handle on each edge and corner (part
 * `section-handle`, `data-edge`). Dragging the label moves the section and the frames lying wholly
 * inside it through `session.moveSection`; dragging a handle resizes it through `session.resizeSection`;
 * a click on the label makes it current (`session.setCurrentSection`), marked `data-current` outside
 * Preview mode; a double-click opens the canvas's rename field on it. None in Preview mode.
 *
 * It holds no editing rule (A-WEB-5.K2): the geometry is `mockitdown/design`'s sections.ts and every
 * change goes to the session. It reads the canvas through its {@link SectionsHost}, and imports nothing
 * from canvas.ts.
 */

import type { CanvasBox } from "../design/canvas.js";
import { framesInside, resizeSectionBox, SECTION_EDGES, snapSectionMove, type SectionEdge } from "../design/sections.js";
import type { DesignSession } from "../design/session.js";

/** How far, in CSS pixels, a label must be dragged before its frame or section moves. */
export const MOVE_THRESHOLD = 3;

/** What the sections read from, and ask of, their canvas. */
export interface SectionsHost {
  /** The canvas's session, attaching it when needed. */
  session(): DesignSession;
  /** The current session, or null. */
  current(): DesignSession | null;
  /** Whether the canvas is in Preview mode. */
  preview(): boolean;
  /** The zoom factor. */
  zoom(): number;
  /** The frames' boxes in canvas units, by mockup name. */
  boxes(): Map<string, CanvasBox>;
  /** The frame element of a mockup, if drawn. */
  frame(name: string): HTMLElement | undefined;
  /** Whether a pan or a frame move is under way. */
  busy(): boolean;
  /** Whether an event's composed path passes through the open rename field's label. */
  renaming(path: EventTarget[]): boolean;
  /** The label the rename field is open on, or null. */
  renameLabel(): HTMLElement | null;
  /** Open the rename field on a section's label. */
  rename(label: HTMLElement, name: string, index: number, keepEmpty?: boolean): void;
  /** Give the canvas the focus. */
  focus(): void;
  /** Swallow the click that ends a drag. */
  suppressClick(): void;
  /** Draw the frames and sections again, from the document. */
  redraw(): void;
}

export class CanvasSections {
  /** The layer behind the frames (part `sections`), one element per section in document order. */
  readonly layer: HTMLElement;
  readonly #host: SectionsHost;
  #els: HTMLElement[] = [];
  /** The section being moved by its label or resized by an edge (R-TOOL-014.C3). */
  #drag: {
    id: number; index: number; edge: SectionEdge | null; sx: number; sy: number;
    box: CanvasBox; inside: { name: string; x: number; y: number }[]; at: CanvasBox | null;
  } | null = null;

  /** Adds the layer to `world` and listens there for the presses on labels and handles. */
  constructor(world: HTMLElement, host: SectionsHost) {
    this.#host = host;
    this.layer = document.createElement("div");
    this.layer.className = "mkd-canvas__sections";
    this.layer.setAttribute("part", "sections");
    world.append(this.layer);
    world.addEventListener("pointerdown", (e) => this.#onDown(e));
    world.addEventListener("pointermove", (e) => this.#onMove(e));
    world.addEventListener("pointerup", (e) => this.#onUp(e, false));
    world.addEventListener("pointercancel", (e) => this.#onUp(e, true));
    world.addEventListener("dblclick", (e) => this.#onDoubleClick(e));
  }

  /** Remove every section's element (a new session). */
  clear(): void {
    for (const el of this.#els) el.remove();
    this.#els = [];
  }

  /** The label of section `index`, if drawn. */
  label(index: number): HTMLElement | undefined {
    return this.#els[index]?.firstElementChild as HTMLElement | undefined;
  }

  /**
   * The sections (R-TOOL-014.C1): one rectangle per section of the document (part `section`,
   * `data-section` its index) in the layer behind the frames, its name as a label at its top left
   * corner (part `section-label`) and a resize handle on each edge and corner (part `section-handle`,
   * `data-edge`).
   */
  draw(): void {
    const session = this.#host.current();
    const sections = session?.sections ?? [];
    const current = this.#host.preview() ? null : session?.currentSection ?? null;
    while (this.#els.length > sections.length) this.#els.pop()!.remove();
    sections.forEach((s, k) => {
      let el = this.#els[k];
      if (!el) {
        el = document.createElement("div");
        el.className = "mkd-canvas__section";
        el.setAttribute("part", "section");
        const label = document.createElement("div");
        label.className = "mkd-canvas__section-label";
        label.setAttribute("part", "section-label");
        el.append(label);
        for (const edge of SECTION_EDGES) {
          const h = document.createElement("div");
          h.className = "mkd-canvas__section-handle";
          h.setAttribute("part", "section-handle");
          h.dataset.edge = edge;
          el.append(h);
        }
        this.layer.append(el);
        this.#els[k] = el;
      }
      el.dataset.section = String(k);
      el.toggleAttribute("data-current", k === current);
      const label = el.firstElementChild as HTMLElement;
      if (this.#host.renameLabel() !== label && label.textContent !== s.name) label.textContent = s.name;
      place(el, s);
    });
  }

  /** The section label or handle an event is on, with the section's index, outside a rename field and Preview mode. */
  #partOf(e: Event): { index: number; label: HTMLElement | null; edge: SectionEdge | null } | null {
    if (this.#host.preview()) return null;
    const path = e.composedPath();
    if (this.#host.renaming(path)) return null;
    const part = path.find((t) => t instanceof HTMLElement
      && (t.classList.contains("mkd-canvas__section-label") || t.classList.contains("mkd-canvas__section-handle"))) as HTMLElement | undefined;
    const index = Number((part?.parentElement as HTMLElement | null)?.dataset.section);
    if (!part || !Number.isInteger(index) || !this.#host.session().sections[index]) return null;
    const label = part.classList.contains("mkd-canvas__section-label") ? part : null;
    return { index, label, edge: label ? null : (part.dataset.edge as SectionEdge) };
  }

  /** A press on a section's label starts a move, on an edge a resize. */
  #onDown(e: PointerEvent): void {
    if (e.button !== 0 || this.#host.busy() || this.#drag) return;
    const hit = this.#partOf(e);
    if (!hit) return;
    e.preventDefault();
    this.#host.focus();
    const session = this.#host.session();
    const s = session.sections[hit.index]!;
    const box = { x: s.x, y: s.y, w: s.w, h: s.h };
    const inside = hit.edge ? [] : framesInside(box, this.#host.boxes()).map((name) => {
      const m = session.mockup(name)!;
      return { name, x: m.x, y: m.y };
    });
    (e.target as Element).setPointerCapture?.(e.pointerId);
    this.#drag = { id: e.pointerId, index: hit.index, edge: hit.edge, sx: e.clientX, sy: e.clientY, box, inside, at: null };
  }

  /** Where the dragged section goes: moved (snapped to the grid) or resized, freely with Alt. */
  #at(e: PointerEvent): CanvasBox {
    const d = this.#drag!;
    const z = this.#host.zoom();
    const dx = (e.clientX - d.sx) / z;
    const dy = (e.clientY - d.sy) / z;
    if (d.edge) return resizeSectionBox(d.box, d.edge, dx, dy, e.altKey);
    return { ...d.box, ...snapSectionMove(d.box, dx, dy, e.altKey) };
  }

  #onMove(e: PointerEvent): void {
    const d = this.#drag;
    if (!d || d.id !== e.pointerId) return;
    if (!d.at && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < MOVE_THRESHOLD) return;
    d.at = this.#at(e);
    const el = this.#els[d.index];
    if (el) place(el, d.at);
    for (const f of d.inside) {
      const frame = this.#host.frame(f.name);
      if (!frame) continue;
      frame.style.left = `${f.x + d.at.x - d.box.x}px`;
      frame.style.top = `${f.y + d.at.y - d.box.y}px`;
    }
  }

  /** Whether a section is being moved or resized. */
  get dragging(): boolean {
    return this.#drag !== null;
  }

  /** The drag ends: one `moveSection` or `resizeSection`, one undo step; a cancelled drag puts everything back. */
  #onUp(e: PointerEvent, cancelled: boolean): void {
    const d = this.#drag;
    if (!d || d.id !== e.pointerId) return;
    const at = d.at ? this.#at(e) : null;
    this.#drag = null;
    const session = this.#host.session();
    if (!at) {
      // A click on the label, not a drag: the section becomes current (R-TOOL-014.C11).
      if (!cancelled && !d.edge) session.setCurrentSection(d.index);
      return;
    }
    this.#host.suppressClick();
    const result = cancelled ? null : d.edge ? session.resizeSection(d.index, at) : session.moveSection(d.index, at.x, at.y);
    if (!result || "error" in result) this.#host.redraw();
  }

  /** A double-click on a section's label opens its rename field. */
  #onDoubleClick(e: MouseEvent): void {
    const hit = this.#partOf(e);
    if (!hit?.label) return;
    e.preventDefault();
    this.#host.rename(hit.label, this.#host.session().sections[hit.index]!.name, hit.index);
  }
}

function place(el: HTMLElement, b: CanvasBox): void {
  Object.assign(el.style, { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` });
}
