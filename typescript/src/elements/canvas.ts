/**
 * `<mockitdown-canvas>`: the infinite canvas of a design session's mockups (R-TOOL-011, A-WEB-5).
 *
 *   <mockitdown-canvas>
 *     <mockitdown-editor></mockitdown-editor>   <!-- optional: shown in the active mockup's frame -->
 *   </mockitdown-canvas>
 *   <script type="module">
 *     canvas.session = session;
 *     canvas.fit();
 *     canvas.reveal("Inbox");
 *   </script>
 *
 * Every mockup of the session's document is a frame (part `frame`, `data-mockup`) at the mockup's `x`
 * and `y`, one canvas unit being one CSS pixel at 100 %, with its name above it (part `label`, drawn at
 * the same size at every zoom) (C1). The active mockup's frame (`data-active`) shows the canvas's
 * slotted child, an editor in the designer; every other frame, and every frame with the `preview`
 * attribute, shows the mockup read-only through a `mockitdown-mockup` whose attributes are the fence
 * options among the mockup's options, its `appearance` replaced by the canvas's `appearance` attribute
 * when it has one, and the canvas's `import-base` and `asset-base`. A click on an inactive frame makes
 * its mockup the active one (F-20.C5).
 *
 * The view (`view`: `{zoom, x, y}`, the canvas point at the viewport's top left corner) starts as the
 * document's `view` (`documentView`); the canvas never writes it back itself: the designer's `toJSON()`
 * does, through `session.saveView` (R-TOOL-014.C4). `zoom` holds the zoom factor, clamped to 0.1 to 4
 * (C2). Cmd/Ctrl with the wheel or a pinch zooms about the pointer, Cmd/Ctrl+plus and minus step
 * through 10, 25, 50, 75, 100, 150, 200, 300 and 400 % about the viewport's centre (C3); `fit()` and
 * Cmd/Ctrl+0 fit every frame with 40 px margins, Cmd/Ctrl+1 sets 100 %, Shift+2 fits the selected
 * element, else the active mockup (`fitSelection()`) (C4); `reveal(name)` centres and fits a mockup
 * and throws for a name the document does not hold (C5); a fit made while the frames are being measured
 * is made again on their measured boxes, unless the view changed since (C16). The wheel or trackpad scroll pans (Shift turns
 * a vertical wheel horizontal), and so does a drag with the space bar held or with the middle button
 * (C6). The minimap (part `minimap`, bottom right) shows every frame (part `minimap-frame`) and the
 * viewport's rectangle (part `minimap-viewport`); a click there centres the viewport on that point
 * and dragging pans (C7). Up to 200 % the frames are scaled by a CSS transform; above it they are laid
 * out again with the CSS `zoom` at the zoomed size and not scaled, so text stays sharp (C8). Every view
 * change dispatches `mockitdown-view` (bubbling, composed, `detail: {zoom, x, y}`).
 *
 * Frames (R-TOOL-012): dragging a frame's label moves the frame, snapped to the 8-unit grid and to the
 * edges of other frames within 6 CSS pixels (`snapMove`), freely with Alt held; the mockup's `x` and
 * `y` are set through `session.moveMockup` when the drag ends, one undo step. A double-click on the
 * label opens an inline field (part `rename-field`): Enter renames through `session.renameMockup`,
 * whose refusal is shown beside it (part `rename-error`) with the field kept open; Esc, or leaving the
 * field with a refused name, cancels. Neither in Preview mode. The canvas measures the frames for the
 * session (`session.measure`), which places a new mockup by them.
 *
 * Sections (R-TOOL-014): each section of the document is a rectangle (part `section`, `data-section`)
 * in a layer behind the frames (part `sections`), its name at its top left corner (part
 * `section-label`). Dragging the label moves the section and the frames lying wholly inside it (its
 * corner snapped to the grid, freely with Alt) through `session.moveSection`; dragging an edge or corner
 * (part `section-handle`, `data-edge`) resizes it through `session.resizeSection`; a double-click on the
 * label renames it through `session.renameSection` in the same inline field as a frame's; a click on
 * the label makes it the session's current section (`session.setCurrentSection`), marked
 * `data-current` on its `section` part outside Preview mode; `editSectionName(index)` opens the inline
 * field on a section's label, as the designer's New Section does. Each is one
 * undo step; none in Preview mode.
 *
 * The geometry is `mockitdown/design`'s canvas.ts, frames.ts and sections.ts. The canvas holds no editing
 * rule (A-WEB-5.K2): it changes the session only through `setActive`, `moveMockup`, `renameMockup`,
 * `moveSection`, `resizeSection` and `renameSection`. Its
 * session is the nearest enclosing designer's, else the one its host sets, else an empty one of its own
 * (R-EDIT-006.C11).
 *
 * Its parts live beside it: the style sheet in canvas-css.ts, the sections in canvas-sections.ts, the
 * inline rename field in canvas-rename.ts and the minimap in canvas-minimap.ts, each reading the canvas
 * through a host interface and never importing this module.
 *
 * Parts: `viewport`, `world`, `sections`, `section`, `section-label`, `section-handle`, `frame`, `label`, `rename-field`, `rename-error`, `body`, `minimap`,
 * `minimap-frame`, `minimap-viewport`.
 * Custom properties: `--mkd-canvas-background`, `--mkd-canvas-label-color`, `--mkd-selection-color`,
 * `--mkd-canvas-minimap-background`, `--mkd-canvas-minimap-frame`, `--mkd-canvas-minimap-viewport`,
 * `--mkd-canvas-section-background`, `--mkd-canvas-section-border`, `--mkd-canvas-section-label-color`,
 * `--mkd-canvas-section-current-border`.
 */

import { FENCE_OPTIONS } from "../core/index.js";
import { clampZoom, fitView, stepZoom, unionBox, zoomAt, zoomRendering, type CanvasBox, type CanvasView } from "../design/canvas.js";
import { mockupOptions, newDesign } from "../design/document.js";
import { snapMove } from "../design/frames.js";
import { documentView } from "../design/sections.js";
import { DesignSession, type DesignNotification, type FrameMeasure } from "../design/session.js";
import { CANVAS_CSS } from "./canvas-css.js";
import { CanvasMinimap } from "./canvas-minimap.js";
import { CanvasRename } from "./canvas-rename.js";
import { CanvasSections, MOVE_THRESHOLD } from "./canvas-sections.js";
import { MOCKUP_TAG } from "./mockup.js";
import { naturalWidth, optionAttributes } from "./rendering.js";
import { SessionLink } from "./session-link.js";

export const CANVAS_TAG = "mockitdown-canvas";
/** The attributes the canvas observes. */
export const CANVAS_ATTRIBUTES: readonly string[] = ["preview", "appearance", "import-base", "asset-base"];
/** The event of every view change: `detail: {zoom, x, y}`. */
export const VIEW_EVENT = "mockitdown-view";
/** The minimap's size in CSS pixels (C7). */
export { MINIMAP_HEIGHT, MINIMAP_WIDTH } from "./canvas-minimap.js";
/** Wheel zoom: the factor per pixel of wheel delta, and the largest delta one event counts. */
const WHEEL_ZOOM = 0.005;
const WHEEL_ZOOM_MAX = 60;
const BASES = ["import-base", "asset-base"] as const;

const Base: typeof HTMLElement = (typeof HTMLElement !== "undefined" ? HTMLElement : class {}) as typeof HTMLElement;

interface Frame {
  el: HTMLElement;
  label: HTMLElement;
  body: HTMLElement;
  mockup: (HTMLElement & { code: string; rendered?: Promise<void> }) | null;
}

const isTextField = (t: EventTarget | undefined): boolean => t instanceof HTMLElement
  && (t.isContentEditable || t.localName === "input" || t.localName === "textarea" || t.localName === "select");

export class CanvasElement extends Base {
  static get observedAttributes(): string[] {
    return [...CANVAS_ATTRIBUTES];
  }

  #root: ShadowRoot;
  #viewport: HTMLElement;
  #world: HTMLElement;
  #minimap: CanvasMinimap;
  #slot: HTMLSlotElement;
  #frames = new Map<string, Frame>();
  #sections: CanvasSections;
  readonly #link = new SessionLink(this, {
    own: () => new DesignSession(newDesign(CANVAS_TAG)),
    notified: (n) => this.#notified(n),
    leaving: (previous) => {
      if (previous?.measure === this.#measure) previous.measure = null;
      this.#rename.close();
    },
    joined: (session) => {
      session.measure = this.#measure;
      this.#view = documentView(session.document.view);
      this.#refit = null;
      for (const f of this.#frames.values()) f.el.remove();
      this.#frames.clear();
      this.#sections.clear();
      this.#draw();
    },
  });
  #view: CanvasView = { zoom: 1, x: 0, y: 0 };
  #space = false;
  #pan: { id: number; x: number; y: number; view: CanvasView; button: number } | null = null;
  #suppressClick = false;
  #gesture: number | null = null;
  #resize: ResizeObserver | null = null;
  /** The latest measuring of the frames' widths, which waits for their renderings. */
  #measured: Promise<void> = Promise.resolve();
  #measuring = 0;
  /** Whether a measuring is pending: the frames' boxes may be those of their previous content. */
  #unmeasured = false;
  /** The box of a fit made meanwhile, read again once the frames are measured (C16). */
  #refit: (() => CanvasBox | null) | null = null;
  /** The frame being moved by its label (R-TOOL-012.C1, C2). */
  #move: { id: number; name: string; sx: number; sy: number; x: number; y: number; w: number; h: number; others: CanvasBox[]; at: { x: number; y: number } | null } | null = null;
  /** The rename field open on a mockup's label (R-TOOL-012.C3, C5) or a section's (R-TOOL-014.C3). */
  readonly #rename = new CanvasRename({
    root: () => this.#root,
    session: () => this.session,
    current: () => this.#link.current,
    focus: () => this.focus({ preventScroll: true }),
  });
  /** What the canvas gives its session as `measure`: its frames' sizes. */
  readonly #measure: FrameMeasure = (name) => {
    const box = this.#boxes().get(name);
    return box ? { w: box.w, h: box.h } : null;
  };

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
    this.#root.innerHTML = `<style>${CANVAS_CSS}</style><div class="mkd-canvas" part="viewport">`
      + `<div class="mkd-canvas__world" part="world"></div>`
      + `<div class="mkd-canvas__minimap" part="minimap" aria-hidden="true" hidden><div class="mkd-canvas__mini-viewport" part="minimap-viewport"></div></div>`
      + `</div>`;
    this.#viewport = this.#root.querySelector(".mkd-canvas")!;
    this.#world = this.#root.querySelector(".mkd-canvas__world")!;
    this.#sections = new CanvasSections(this.#world, {
      session: () => this.session,
      current: () => this.#link.current,
      preview: () => this.hasAttribute("preview"),
      zoom: () => this.#view.zoom,
      boxes: () => this.#boxes(),
      frame: (name) => this.#frames.get(name)?.el,
      busy: () => this.#pan !== null || this.#move !== null,
      renaming: (path) => this.#rename.covers(path),
      renameLabel: () => this.#rename.label,
      rename: (label, name, index, keepEmpty) => this.#rename.open(label, name, "Section name", index, keepEmpty),
      focus: () => this.focus({ preventScroll: true }),
      suppressClick: () => this.#suppressNextClick(),
      redraw: () => this.#draw(),
    });
    this.#minimap = new CanvasMinimap(this.#root.querySelector(".mkd-canvas__minimap")!, {
      view: () => this.#view,
      size: () => this.#size(),
      boxes: () => this.#boxes(),
      active: () => this.#link.current?.active ?? null,
      panning: () => this.#pan !== null,
      setView: (v) => this.#setView(v),
    });
    this.#slot = document.createElement("slot");
    this.#viewport.addEventListener("wheel", (e) => this.#onWheel(e), { passive: false });
    this.#viewport.addEventListener("gesturestart", (e) => this.#onGesture(e, "start"));
    this.#viewport.addEventListener("gesturechange", (e) => this.#onGesture(e, "change"));
    this.#viewport.addEventListener("gestureend", (e) => this.#onGesture(e, "end"));
    this.addEventListener("keydown", (e) => this.#onKey(e));
    this.addEventListener("keyup", (e) => {
      if (e.key === " ") this.#setSpace(false);
    });
    this.addEventListener("focusout", (e) => {
      if (!e.relatedTarget || !this.contains(e.relatedTarget as Node) && !this.#root.contains(e.relatedTarget as Node)) this.#setSpace(false);
    });
    // Pans take the pointer before the editor inside sees it (capture on the host).
    this.addEventListener("pointerdown", (e) => this.#onPanStart(e), { capture: true });
    this.addEventListener("pointermove", (e) => this.#onPanMove(e));
    this.addEventListener("pointerup", (e) => this.#onPanEnd(e));
    this.addEventListener("pointercancel", (e) => this.#onPanEnd(e));
    this.addEventListener("mousedown", (e) => {
      if (e.button === 1) e.preventDefault();
    }, { capture: true });
    this.addEventListener("click", (e) => {
      if (!this.#suppressClick) return;
      this.#suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
    }, { capture: true });
    this.#world.addEventListener("click", (e) => this.#onFrameClick(e));
    this.#world.addEventListener("pointerdown", (e) => this.#onLabelDown(e));
    this.#world.addEventListener("pointermove", (e) => this.#onLabelMove(e));
    this.#world.addEventListener("pointerup", (e) => this.#onLabelUp(e, false));
    this.#world.addEventListener("pointercancel", (e) => this.#onLabelUp(e, true));
    this.#world.addEventListener("dblclick", (e) => this.#onLabelDoubleClick(e));
    if (typeof ResizeObserver === "function") {
      this.#resize = new ResizeObserver((entries) => {
        // Shown again (from display: none): the frames are measured now that they are laid out.
        if (entries.some((e) => e.target === this.#viewport && e.contentRect.width > 0)) this.#remeasure();
        this.#minimap.queue();
      });
    }
    this.#resize?.observe(this.#viewport);
  }

  // --- properties ---------------------------------------------------------------------------------

  /** The design session whose mockups it shows (R-EDIT-006.C11); setting it gives the host's. */
  get session(): DesignSession {
    return this.#link.attach();
  }

  set session(value: DesignSession | null) {
    this.#link.give(value);
  }

  /** The zoom factor (C2), clamped to 0.1 to 4; setting it zooms about the viewport's centre. */
  get zoom(): number {
    return this.#view.zoom;
  }

  set zoom(value: number) {
    const [w, h] = this.#size();
    this.#setView(zoomAt(this.#view, clampZoom(Number(value)), w / 2, h / 2));
  }

  /** The view: the zoom and the canvas point at the viewport's top left corner. Setting it changes the parts it names. */
  get view(): CanvasView {
    return { ...this.#view };
  }

  set view(value: Partial<CanvasView>) {
    const v = { ...this.#view };
    if (typeof value?.zoom === "number") v.zoom = clampZoom(value.zoom);
    if (typeof value?.x === "number" && Number.isFinite(value.x)) v.x = value.x;
    if (typeof value?.y === "number" && Number.isFinite(value.y)) v.y = value.y;
    this.#setView(v);
  }

  /** The frames' boxes in canvas units, by mockup name, in document order. */
  get frames(): { name: string; x: number; y: number; w: number; h: number }[] {
    const out: { name: string; x: number; y: number; w: number; h: number }[] = [];
    for (const [name, box] of this.#boxes()) out.push({ name, ...box });
    return out;
  }

  /** A promise that resolves once every frame is rendered and sized. */
  get rendered(): Promise<void> {
    return Promise.all([...this.#contents().map((c) => c.rendered), this.#measured]).then(() => undefined);
  }

  /** Fit every frame in the viewport with a margin of 40 CSS pixels (C4); nothing without frames. */
  fit(): void {
    this.#fitTo(() => unionBox([...this.#boxes().values()]));
  }

  /** Centre and fit the named mockup (C5); throws for a name the document does not hold. */
  reveal(name: string): void {
    if (!this.#boxes().has(name)) throw new Error(`there is no mockup named ${JSON.stringify(name)}`);
    this.#fitTo(this.#frameBox(name));
  }

  /** Fit the selected element (its rendered elements), else the active mockup (C4, Shift+2). */
  fitSelection(): void {
    const { active, selection } = this.session;
    const ids = [...selection];
    const frame = active === null ? () => null : this.#frameBox(active);
    this.#fitTo(() => this.#selectionBox(ids) ?? frame());
  }

  // --- lifecycle ----------------------------------------------------------------------------------

  connectedCallback(): void {
    if (!this.hasAttribute("tabindex")) this.tabIndex = 0;
    this.#link.attach();
    this.#draw();
  }

  attributeChangedCallback(name: string, old: string | null, value: string | null): void {
    if (old === value) return;
    if (this.#link.current) this.#draw();
    void name;
  }

  #notified(n: DesignNotification): void {
    switch (n.kind) {
      case "change":
        if (n.detail.kind === "move") this.#place();
        else this.#draw();
        break;
      case "diagnostics":
        // A render the session's change caused has new content to size.
        this.#remeasure();
        break;
      case "rename": {
        this.#rename.renamed(n.detail.from, n.detail.to);
        const f = this.#frames.get(n.detail.from);
        if (f) {
          this.#frames.delete(n.detail.from);
          this.#frames.set(n.detail.to, f);
        }
        this.#draw();
        break;
      }
      case "active":
        this.#draw();
        break;
      case "section":
        this.#sections.draw();
        break;
    }
    this.#link.forward(n);
  }

  // --- frames -------------------------------------------------------------------------------------

  /** Bring the frames in line with the document: one per mockup, in document order, the active one holding the slot. */
  #draw(): void {
    const session = this.#link.current;
    if (!session) return;
    const doc = session.document;
    const preview = this.hasAttribute("preview");
    const seen = new Set<string>();
    const order: HTMLElement[] = [];
    for (const m of doc.mockups) {
      seen.add(m.name);
      let f = this.#frames.get(m.name);
      if (!f) {
        const el = document.createElement("div");
        el.className = "mkd-canvas__frame";
        el.setAttribute("part", "frame");
        const label = document.createElement("div");
        label.className = "mkd-canvas__label";
        label.setAttribute("part", "label");
        const body = document.createElement("div");
        body.className = "mkd-canvas__body";
        body.setAttribute("part", "body");
        el.append(label, body);
        f = { el, label, body, mockup: null };
        this.#frames.set(m.name, f);
        this.#resize?.observe(el);
      }
      f.el.dataset.mockup = m.name;
      if (this.#rename.label !== f.label && f.label.textContent !== m.name) f.label.textContent = m.name;
      const editable = !preview && m.name === session.active;
      f.el.toggleAttribute("data-active", !preview && m.name === session.active);
      if (editable) {
        if (this.#slot.parentNode !== f.body) f.body.replaceChildren(this.#slot);
      } else {
        const mockup = (f.mockup ??= document.createElement(MOCKUP_TAG) as Frame["mockup"] & HTMLElement);
        this.#mockupAttributes(mockup, mockupOptions(doc, m.name) ?? {});
        if (mockup.code !== m.code) mockup.code = m.code;
        if (mockup.parentNode !== f.body) f.body.replaceChildren(mockup);
      }
      order.push(f.el);
    }
    this.#remeasure();
    for (const [name, f] of [...this.#frames]) {
      if (seen.has(name)) continue;
      this.#resize?.unobserve(f.el);
      f.el.remove();
      this.#frames.delete(name);
    }
    const current = Array.from(this.#world.children).filter((el) => el !== this.#sections.layer);
    if (current.length !== order.length || current.some((el, k) => el !== order[k])) {
      for (const el of order) if (el.parentNode !== this.#world || this.#world.lastElementChild !== el) this.#world.append(el);
    }
    this.#sections.draw();
    this.#place();
  }

  /** What each frame shows, by mockup name: its read-only mockup or the slotted editor, with its `rendered` promise. */
  #contents(): { name: string; el: Element; rendered: Promise<void> }[] {
    const out: { name: string; el: Element; rendered: Promise<void> }[] = [];
    for (const [name, f] of this.#frames) {
      const el = f.body.firstElementChild === this.#slot ? this.#slot.assignedElements()[0] : f.mockup;
      if (!el?.isConnected) continue;
      const r = (el as unknown as { rendered?: Promise<void> }).rendered;
      out.push({ name, el, rendered: r instanceof Promise ? r : Promise.resolve() });
    }
    return out;
  }

  /**
   * Size every frame once what it shows is rendered (C1): a rendering fills the width it is given, its
   * device frames shrinking to fit it, so the frame is given the rendering's natural width — one cell's device
   * width (or a fit frame's own width), the cells of `both` sharing it side by side — at one canvas unit
   * per CSS pixel. Runs after the other listeners of the notification that called it.
   */
  #remeasure(): void {
    const ticket = ++this.#measuring;
    this.#unmeasured = true;
    this.#measured = Promise.resolve().then(async () => {
      await Promise.all(this.#contents().map((c) => c.rendered));
      // Not laid out (hidden): nothing to measure; the resize observer measures once it is shown.
      if (ticket !== this.#measuring || !this.#viewport.clientWidth) return;
      // Measured as laid out at 100 %: above 200 % a frame is laid out again at the zoom (C8), where its
      // text measures up to a pixel narrower or wider, so a width taken there would change the frame's
      // box with the zoom it happened to be measured at, and move a fitted view off centre.
      const zoomed = [...this.#frames.values()].filter((f) => f.el.style.zoom !== "");
      const layout = zoomed.map((f) => f.el.style.zoom);
      for (const f of zoomed) f.el.style.zoom = "";
      const widths = this.#contents().map((c) => ({ f: this.#frames.get(c.name), w: naturalWidth(c.el.shadowRoot) }));
      zoomed.forEach((f, k) => {
        f.el.style.zoom = layout[k];
      });
      for (const { f, w } of widths) {
        if (f && w !== null && w > 0) {
          const width = `${Math.ceil(w)}px`;
          if (f.el.style.width !== width) f.el.style.width = width;
        }
      }
      this.#minimap.draw();
      this.#unmeasured = false;
      const refit = this.#refit;
      this.#refit = null;
      // Not under a drag or a pinch, which goes on from the view it started at.
      const held = this.#pan || this.#move || this.#gesture !== null || this.#minimap.dragging || this.#sections.dragging;
      if (refit && !held) this.#fitTo(refit);
    });
  }

  /** A read-only mockup's attributes: the fence options among the mockup's options, the canvas's appearance and bases. */
  #mockupAttributes(el: HTMLElement, options: Record<string, unknown>): void {
    const want = optionAttributes(options);
    const appearance = this.getAttribute("appearance");
    if (appearance) want.set("appearance", appearance);
    for (const base of BASES) {
      const v = this.getAttribute(base);
      if (v !== null) want.set(base, v);
    }
    for (const a of el.getAttributeNames()) if (!want.has(a) && (FENCE_OPTIONS.has(a) || (BASES as readonly string[]).includes(a))) el.removeAttribute(a);
    for (const [k, v] of want) if (el.getAttribute(k) !== v) el.setAttribute(k, v);
  }

  /** Position the frames and draw the view. */
  #place(): void {
    const session = this.#link.current;
    if (!session) return;
    for (const m of session.document.mockups) {
      const f = this.#frames.get(m.name);
      if (!f) continue;
      f.el.style.left = `${m.x}px`;
      f.el.style.top = `${m.y}px`;
    }
    this.#applyView();
  }

  /** The frames' boxes in canvas units: the mockup's position and the frame's laid-out size. */
  #boxes(): Map<string, CanvasBox> {
    const out = new Map<string, CanvasBox>();
    const session = this.#link.current;
    if (!session) return out;
    for (const m of session.document.mockups) {
      const f = this.#frames.get(m.name);
      out.set(m.name, { x: m.x, y: m.y, w: f?.el.offsetWidth ?? 0, h: f?.el.offsetHeight ?? 0 });
    }
    return out;
  }

  /** Reads the box of a mockup's frame, under the name it has by then; null once it is gone. */
  #frameBox(name: string): () => CanvasBox | null {
    const el = this.#frames.get(name)?.el;
    return () => this.#boxes().get(el?.dataset.mockup ?? name) ?? null;
  }

  /** The box of the elements of the nodes `ids` in the active frame, in canvas units, or null. */
  #selectionBox(ids: readonly string[]): CanvasBox | null {
    const session = this.session;
    const name = session.active;
    const tree = name === null ? null : session.tree(name);
    const shown = this.#slot.assignedElements()[0];
    const root = shown?.shadowRoot;
    if (!tree || !root || !this.#slot.isConnected || !ids.length) return null;
    const vp = this.#viewport.getBoundingClientRect();
    const z = this.#view.zoom;
    const boxes: CanvasBox[] = [];
    for (const id of ids) {
      const node = tree.byId(id);
      if (!node) continue;
      for (const el of root.querySelectorAll(`[data-mkd-node="${node.ordinal}"],[data-mkd-derived="${node.ordinal}"]`)) {
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) continue;
        boxes.push({ x: this.#view.x + (r.left - vp.left) / z, y: this.#view.y + (r.top - vp.top) / z, w: r.width / z, h: r.height / z });
      }
    }
    return unionBox(boxes);
  }

  // --- moving and renaming frames (R-TOOL-012) ----------------------------------------------------

  /** The label an event is on, with its frame's mockup name, outside a rename field and Preview mode. */
  #labelOf(e: Event): { label: HTMLElement; name: string } | null {
    if (this.hasAttribute("preview")) return null;
    const path = e.composedPath();
    if (this.#rename.covers(path)) return null;
    const label = path.find((t) => t instanceof HTMLElement && t.classList.contains("mkd-canvas__label")) as HTMLElement | undefined;
    const name = (label?.parentElement as HTMLElement | null)?.dataset.mockup;
    return label && name !== undefined ? { label, name } : null;
  }

  /** A press on a label starts a move (C1). */
  #onLabelDown(e: PointerEvent): void {
    if (e.button !== 0 || this.#pan || this.#move) return;
    const hit = this.#labelOf(e);
    const m = hit ? this.session.mockup(hit.name) : null;
    if (!hit || !m) return;
    e.preventDefault();
    this.focus({ preventScroll: true });
    const boxes = this.#boxes();
    const own = boxes.get(hit.name)!;
    boxes.delete(hit.name);
    hit.label.setPointerCapture?.(e.pointerId);
    this.#move = { id: e.pointerId, name: hit.name, sx: e.clientX, sy: e.clientY, x: m.x, y: m.y, w: own.w, h: own.h, others: [...boxes.values()], at: null };
  }

  /** Where the moved frame goes: the drag in canvas units, snapped (C2) unless Alt is held. */
  #movedTo(e: PointerEvent): { x: number; y: number } {
    const mv = this.#move!;
    const z = this.#view.zoom;
    const raw = { x: mv.x + (e.clientX - mv.sx) / z, y: mv.y + (e.clientY - mv.sy) / z, w: mv.w, h: mv.h };
    return snapMove(raw, mv.others, z, e.altKey);
  }

  #onLabelMove(e: PointerEvent): void {
    const mv = this.#move;
    if (!mv || mv.id !== e.pointerId) return;
    if (!mv.at && Math.hypot(e.clientX - mv.sx, e.clientY - mv.sy) < MOVE_THRESHOLD) return;
    mv.at = this.#movedTo(e);
    const f = this.#frames.get(mv.name);
    if (!f) return;
    f.el.classList.add("mkd-canvas__frame--moving");
    f.el.style.left = `${mv.at.x}px`;
    f.el.style.top = `${mv.at.y}px`;
  }

  /** The drag ends: the mockup's `x` and `y` are set, one undo step (C1, C7); a cancelled drag puts the frame back. */
  #onLabelUp(e: PointerEvent, cancelled: boolean): void {
    const mv = this.#move;
    if (!mv || mv.id !== e.pointerId) return;
    const at = mv.at ? this.#movedTo(e) : null;
    this.#move = null;
    this.#frames.get(mv.name)?.el.classList.remove("mkd-canvas__frame--moving");
    if (!at) return;
    this.#suppressNextClick();
    if (cancelled) return this.#place();
    if ("error" in this.session.moveMockup(mv.name, at.x, at.y)) this.#place();
  }

  /** A double-click on a label opens the rename field (C3). */
  #onLabelDoubleClick(e: MouseEvent): void {
    const hit = this.#labelOf(e);
    if (!hit) return;
    e.preventDefault();
    this.#rename.open(hit.label, hit.name, "Mockup name");
  }

  /**
   * Open the inline field on section `index`'s label to name it (R-TOOL-014.C14), as the designer's New
   * Section does: Enter renames it through `session.renameSection`; an empty name, Esc or leaving the
   * field keeps its name. Nothing in Preview mode or for an index no section has.
   */
  editSectionName(index: number): void {
    const label = this.#sections.label(index);
    const section = this.#link.current?.sections[index];
    if (this.hasAttribute("preview") || !label || !section) return;
    this.#rename.open(label, section.name, "Section name", index, true);
  }

  #onFrameClick(e: MouseEvent): void {
    if (this.hasAttribute("preview")) return;
    const frame = e.composedPath().find((t) => t instanceof HTMLElement && t.classList.contains("mkd-canvas__frame")) as HTMLElement | undefined;
    const name = frame?.dataset.mockup;
    if (name === undefined || frame!.hasAttribute("data-active")) return;
    this.session.setActive(name);
  }

  // --- the view -----------------------------------------------------------------------------------

  #size(): [number, number] {
    return [this.#viewport.clientWidth || this.clientWidth, this.#viewport.clientHeight || this.clientHeight];
  }

  /**
   * Fit the box `read` gives. While the frames wait to be measured, or the canvas is hidden, that box may
   * be out of date, so it is read and fitted again after the measuring (C16), unless the view changed since.
   */
  #fitTo(read: () => CanvasBox | null): void {
    const box = read();
    if (box) {
      const [w, h] = this.#size();
      this.#setView(fitView(box, w, h));
    }
    if (this.#unmeasured || !this.#viewport.clientWidth) this.#refit = read;
  }

  #setView(v: CanvasView): void {
    this.#refit = null;
    const next = { zoom: clampZoom(v.zoom), x: v.x, y: v.y };
    if (!Number.isFinite(next.x) || !Number.isFinite(next.y)) return;
    const old = this.#view;
    if (old.zoom === next.zoom && old.x === next.x && old.y === next.y) return;
    this.#view = next;
    this.#applyView();
    this.dispatchEvent(new CustomEvent(VIEW_EVENT, { bubbles: true, composed: true, detail: { ...next } }));
  }

  /** Draw the view (C8): a transform up to 200 %, the frames laid out again with `zoom` above it. */
  #applyView(): void {
    const { zoom: z, x, y } = this.#view;
    const r = zoomRendering(z);
    this.#world.style.transform = `translate(${-x * z}px, ${-y * z}px) scale(${r.transform})`;
    this.#world.style.setProperty("--mkd-canvas-zoom", String(z));
    const layout = r.layout === 1 ? "" : String(r.layout);
    for (const f of this.#frames.values()) if (f.el.style.zoom !== layout) f.el.style.zoom = layout;
    this.#minimap.draw();
  }

  // --- input --------------------------------------------------------------------------------------

  #local(e: { clientX: number; clientY: number }): [number, number] {
    const r = this.#viewport.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  /** Cmd/Ctrl+wheel and a pinch zoom about the pointer (C3); the wheel alone pans (C6). */
  #onWheel(e: WheelEvent): void {
    e.preventDefault();
    const [, h] = this.#size();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? h : 1;
    const v = this.#view;
    if (e.ctrlKey || e.metaKey) {
      const dy = Math.max(-WHEEL_ZOOM_MAX, Math.min(WHEEL_ZOOM_MAX, e.deltaY * unit));
      const [px, py] = this.#local(e);
      this.#setView(zoomAt(v, v.zoom * Math.exp(-dy * WHEEL_ZOOM), px, py));
      return;
    }
    let dx = e.deltaX * unit;
    let dy = e.deltaY * unit;
    if (e.shiftKey && !dx) {
      dx = dy;
      dy = 0;
    }
    this.#setView({ zoom: v.zoom, x: v.x + dx / v.zoom, y: v.y + dy / v.zoom });
  }

  /** Safari's pinch: gesture events with a scale since the gesture began (C3). */
  #onGesture(e: Event, phase: "start" | "change" | "end"): void {
    const g = e as Event & { scale?: number; clientX?: number; clientY?: number };
    e.preventDefault();
    if (phase === "start") this.#gesture = this.#view.zoom;
    else if (phase === "end") this.#gesture = null;
    else if (this.#gesture !== null && typeof g.scale === "number") {
      const [px, py] = this.#local({ clientX: g.clientX ?? 0, clientY: g.clientY ?? 0 });
      this.#setView(zoomAt(this.#view, this.#gesture * g.scale, px, py));
    }
  }

  /** The zoom keys (C3, C4) and the space bar of a pan (C6); none in a text field. */
  #onKey(e: KeyboardEvent): void {
    if (e.defaultPrevented || isTextField(e.composedPath()[0])) return;
    const command = e.ctrlKey || e.metaKey;
    const [w, h] = this.#size();
    if (command && !e.altKey) {
      const v = this.#view;
      if (e.key === "=" || e.key === "+" || e.code === "NumpadAdd") this.#setView(zoomAt(v, stepZoom(v.zoom, 1), w / 2, h / 2));
      else if (e.key === "-" || e.key === "_" || e.code === "NumpadSubtract") this.#setView(zoomAt(v, stepZoom(v.zoom, -1), w / 2, h / 2));
      else if (e.key === "0" || e.code === "Digit0" || e.code === "Numpad0") this.fit();
      else if (e.key === "1" || e.code === "Digit1" || e.code === "Numpad1") this.#setView(zoomAt(v, 1, w / 2, h / 2));
      else return;
      e.preventDefault();
      return;
    }
    if (e.shiftKey && !command && !e.altKey && e.code === "Digit2") {
      e.preventDefault();
      this.fitSelection();
      return;
    }
    if (e.key === " " && !command && !e.altKey) {
      e.preventDefault();
      this.#setSpace(true);
    }
  }

  #setSpace(on: boolean): void {
    this.#space = on;
    this.#viewport.classList.toggle("mkd-canvas--grab", on);
  }

  /** A drag with the space bar held or with the middle button pans (C6); the editor never sees it. */
  #onPanStart(e: PointerEvent): void {
    if (e.button === 0 && !this.#minimap.dragging && e.composedPath().includes(this.#minimap.element)) return;
    if (!(e.button === 1 || (e.button === 0 && this.#space))) return;
    e.preventDefault();
    e.stopPropagation();
    this.focus({ preventScroll: true });
    this.setPointerCapture?.(e.pointerId);
    this.#pan = { id: e.pointerId, x: e.clientX, y: e.clientY, view: { ...this.#view }, button: e.button };
    this.#viewport.classList.add("mkd-canvas--panning");
  }

  #onPanMove(e: PointerEvent): void {
    const p = this.#pan;
    if (!p || p.id !== e.pointerId) return;
    const z = p.view.zoom;
    this.#setView({ zoom: z, x: p.view.x - (e.clientX - p.x) / z, y: p.view.y - (e.clientY - p.y) / z });
  }

  #onPanEnd(e: PointerEvent): void {
    const p = this.#pan;
    if (!p || p.id !== e.pointerId) return;
    this.#pan = null;
    this.releasePointerCapture?.(e.pointerId);
    this.#viewport.classList.remove("mkd-canvas--panning");
    if (p.button === 0) this.#suppressClick = true;
    // A click that never comes (the pointer was released elsewhere) must not swallow the next one.
    setTimeout(() => {
      this.#suppressClick = false;
    }, 0);
  }

  /** Swallow the click that ends a drag, and only that one. */
  #suppressNextClick(): void {
    this.#suppressClick = true;
    setTimeout(() => {
      this.#suppressClick = false;
    }, 0);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mockitdown-canvas": CanvasElement;
  }
}
