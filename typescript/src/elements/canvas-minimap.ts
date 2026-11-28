/**
 * The minimap of `<mockitdown-canvas>` (R-TOOL-011.C7, A-WEB-5): every frame (part `minimap-frame`)
 * and the viewport's rectangle (part `minimap-viewport`) in the minimap (part `minimap`, bottom right);
 * a click there centres the viewport on that point and dragging pans. It changes nothing but the view,
 * which it sets through its {@link MinimapHost}, the canvas; the geometry is `mockitdown/design`'s
 * canvas.ts. Imports nothing from canvas.ts.
 */

import { fromMinimap, minimapMapping, toMinimap, viewBox, type CanvasBox, type CanvasView, type MinimapMapping } from "../design/canvas.js";

/** The minimap's size in CSS pixels (C7). */
export const MINIMAP_WIDTH = 160;
export const MINIMAP_HEIGHT = 110;

/** What the minimap reads from, and asks of, its canvas. */
export interface MinimapHost {
  /** The current view. */
  view(): CanvasView;
  /** The viewport's size in CSS pixels. */
  size(): [number, number];
  /** The frames' boxes in canvas units, by mockup name, in document order. */
  boxes(): Map<string, CanvasBox>;
  /** The active mockup's name, or null. */
  active(): string | null;
  /** Whether a pan is under way. */
  panning(): boolean;
  /** Change the view. */
  setView(v: CanvasView): void;
}

export class CanvasMinimap {
  readonly #el: HTMLElement;
  readonly #viewport: HTMLElement;
  readonly #host: MinimapHost;
  readonly #frames = new Map<string, HTMLElement>();
  #drag: { id: number; x: number; y: number; view: CanvasView; map: MinimapMapping } | null = null;
  #queued = false;

  /** `el` is the minimap (part `minimap`) holding the viewport's rectangle (part `minimap-viewport`). */
  constructor(el: HTMLElement, host: MinimapHost) {
    this.#el = el;
    this.#viewport = el.querySelector(".mkd-canvas__mini-viewport")!;
    this.#host = host;
    el.addEventListener("pointerdown", (e) => this.#onDown(e));
    el.addEventListener("pointermove", (e) => this.#onMove(e));
    el.addEventListener("pointerup", (e) => this.#onEnd(e));
    el.addEventListener("pointercancel", (e) => this.#onEnd(e));
  }

  /** The minimap element. */
  get element(): HTMLElement {
    return this.#el;
  }

  /** Whether the minimap is being dragged. */
  get dragging(): boolean {
    return this.#drag !== null;
  }

  /** Draw the minimap at the next animation frame, once however often it is asked. */
  queue(): void {
    if (this.#queued) return;
    this.#queued = true;
    const run = (): void => {
      this.#queued = false;
      this.draw();
    };
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
    else setTimeout(run, 0);
  }

  #mapping(): MinimapMapping | null {
    if (this.#drag) return this.#drag.map;
    const boxes = [...this.#host.boxes().values()];
    if (!boxes.length) return null;
    const [w, h] = this.#host.size();
    return minimapMapping(boxes, viewBox(this.#host.view(), w, h), MINIMAP_WIDTH, MINIMAP_HEIGHT);
  }

  /** The minimap (C7): every frame and the viewport's rectangle; hidden without frames. */
  draw(): void {
    const map = this.#mapping();
    this.#el.hidden = map === null;
    if (!map) return;
    const active = this.#host.active();
    const seen = new Set<string>();
    for (const [name, b] of this.#host.boxes()) {
      seen.add(name);
      let el = this.#frames.get(name);
      if (!el) {
        el = document.createElement("div");
        el.className = "mkd-canvas__mini-frame";
        el.setAttribute("part", "minimap-frame");
        this.#frames.set(name, el);
      }
      el.dataset.mockup = name;
      el.toggleAttribute("data-active", name === active);
      const p = toMinimap(map, b.x, b.y);
      Object.assign(el.style, { left: `${p.x}px`, top: `${p.y}px`, width: `${Math.max(1, b.w * map.scale)}px`, height: `${Math.max(1, b.h * map.scale)}px` });
      if (el.parentNode !== this.#el) this.#el.insertBefore(el, this.#viewport);
    }
    for (const [name, el] of [...this.#frames]) {
      if (seen.has(name)) continue;
      el.remove();
      this.#frames.delete(name);
    }
    const [w, h] = this.#host.size();
    const vb = viewBox(this.#host.view(), w, h);
    const p = toMinimap(map, vb.x, vb.y);
    Object.assign(this.#viewport.style, { left: `${p.x}px`, top: `${p.y}px`, width: `${vb.w * map.scale}px`, height: `${vb.h * map.scale}px` });
  }

  /** A press in the minimap: on the viewport's rectangle it starts a drag; elsewhere it centres the viewport there first (C6, C7). */
  #onDown(e: PointerEvent): void {
    if (e.button !== 0 || this.#host.panning()) return;
    const map = this.#mapping();
    if (!map) return;
    e.preventDefault();
    e.stopPropagation();
    const r = this.#el.getBoundingClientRect();
    const mx = e.clientX - r.left - this.#el.clientLeft;
    const my = e.clientY - r.top - this.#el.clientTop;
    if (!e.composedPath().includes(this.#viewport)) {
      const c = fromMinimap(map, mx, my);
      const [w, h] = this.#host.size();
      const z = this.#host.view().zoom;
      this.#host.setView({ zoom: z, x: c.x - w / 2 / z, y: c.y - h / 2 / z });
    }
    this.#el.setPointerCapture?.(e.pointerId);
    this.#drag = { id: e.pointerId, x: e.clientX, y: e.clientY, view: { ...this.#host.view() }, map };
  }

  #onMove(e: PointerEvent): void {
    const m = this.#drag;
    if (!m || m.id !== e.pointerId) return;
    this.#host.setView({ zoom: m.view.zoom, x: m.view.x + (e.clientX - m.x) / m.map.scale, y: m.view.y + (e.clientY - m.y) / m.map.scale });
  }

  #onEnd(e: PointerEvent): void {
    const m = this.#drag;
    if (!m || m.id !== e.pointerId) return;
    this.#drag = null;
    this.#el.releasePointerCapture?.(e.pointerId);
    this.draw();
  }
}
