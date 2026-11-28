/**
 * `<mockitdown-editor>`: the editable view of one mockup of a design session (R-TOOL-001, A-WEB-5).
 *
 *   <mockitdown-editor pack="mui" device="phone">
 *     <script type="text/mockitdown">
 *       List { Card { Button("Open") {} } }
 *     </script>
 *   </mockitdown-editor>
 *
 * The editor renders the mockup its `mockup` attribute names, else the session's active mockup, with
 * the `edit` render option (R-EDIT-004) and the mockup's options (R-EDIT-005.C9) into its open shadow
 * root, resolving imports and images as `mockitdown-mockup` does (`import-base`, `asset-base`).
 *
 * Its session (R-EDIT-006.C11) is the one of the nearest enclosing `mockitdown-designer`, else the one
 * its host sets as `session`, else a session of its own over a one-mockup document made from its
 * `<script type="text/mockitdown">` child (named by `mockup`, default "Mockup") whose defaults are the
 * fence attributes (`pack`, `device`, …). Only an editor with a session of its own dispatches the
 * session's notifications as DOM events (`mockitdown-select`, …, R-EDIT-006.C7, C8).
 *
 * Pointer and keys (C4-C8): a click selects the innermost element under the pointer that a view node
 * produced (`data-mkd-node`), or the construct it was derived from (`data-mkd-derived`, shown with a
 * "derived" badge); a click on the selected element or Esc selects its parent, Enter goes back to the
 * child it came from (a click on a selected node without a parent selects the innermost element
 * again); Alt-click cycles through every element under the pointer, innermost first; Shift-click
 * selects the siblings from the selection's first node to the innermost element clicked, Cmd/Ctrl-click
 * adds it to the selection or removes it (R-EDIT-008.C8; a non-sibling replaces the selection); a click
 * outside every element clears the selection. Hovering sets the session's hovered node.
 *
 * The outlines are drawn in a layer above the rendering (`part="overlay"`), which changes neither its
 * layout nor its attributes, coloured by `--mkd-selection-color` (default `#ff8a00`) and
 * `--mkd-hover-color` (default `#2f80ed`). The editor holds no editing rule (A-WEB-5.K2): every
 * change goes through the session.
 *
 * The first text of a new element (R-TOOL-006): after an insertion into the shown mockup whose new
 * call's first positional argument is a string literal (`session.firstText`), the editor opens an
 * inline text field (`part="text-field"`) over the new element's rendering, holding that text, focused
 * with it selected. Enter or leaving the field commits the text through `session.setText`
 * (`setArgument`, one change of its own after the insertion's); Esc closes it and keeps the text.
 *
 * While the mockup's code does not parse (R-TOOL-009.C3), the editor shows its last valid version
 * (`session.validCode`), dimmed, with `aria-readonly` on the `view` part and the note of part
 * `readonly`; the session refuses every edit meanwhile, a drop included.
 *
 * Drag and drop (R-TOOL-005, `./drag.ts`): while a gallery card or outline rows are dragged over the
 * view, the editor outlines the innermost container under the pointer (`session.isContainer`; the top
 * level when there is none) and draws an insertion bar at the gap between its children nearest the
 * pointer, across the axis its children are laid out along (horizontal for a `VStack`, vertical for an
 * `HStack`). A position the session refuses (`checkDrop`) is drawn in the refused colour; a drop calls
 * `session.drop`. Only the session's active mockup takes drops.
 */

import { assetsLoaded, coerceFenceOptions, Diagnostic, errorHtml, FENCE_OPTIONS, Location } from "../core/index.js";
import { mockupOptions, newDesign } from "../design/document.js";
import { DesignSession, type DesignNotification } from "../design/session.js";
import { sameList } from "../design/session-helpers.js";
import { READ_ONLY_NOTE } from "../design/code-sync.js";
import { loadAssetsFromUrl } from "./assets.js";
import { registerDropTarget } from "./drag.js";
import { EDITOR_CSS } from "./editor-css.js";
import { EditorDrop } from "./editor-drop.js";
import { EditorField } from "./editor-field.js";
import { placeAt, relativeBox, scaleOf, type Box } from "./editor-geometry.js";
import { baseUrls, renderWithImports, SCRIPT_TYPE, scriptCode, showInShadow } from "./mockup.js";
import { RenderScheduler, renderFailure } from "./scheduler.js";
import { SessionLink } from "./session-link.js";

export const EDITOR_TAG = "mockitdown-editor";
/** The attributes the editor observes: `mockup`, the fence attributes (its own session's defaults) and the two base URLs. */
export const EDITOR_ATTRIBUTES: readonly string[] = ["mockup", ...FENCE_OPTIONS.keys(), "import-base", "asset-base"];
/** The name of the mockup of an editor's own session when its `mockup` attribute names none. */
const OWN_MOCKUP = "Mockup";
/** Below this distance from the editor's top edge a tag or badge is drawn inside its outline. */
const LABEL_ROOM = 18;


/** The element name an outline's tag shows: the role root's `data-el`, else its tag name. */
export function elementName(el: Element): string {
  return el.getAttribute("data-el") || el.localName;
}

/** The hover tag text (C8): `Button · 88 × 32`, the size in whole CSS pixels. */
export function sizeTag(name: string, width: number, height: number): string {
  return `${name} · ${Math.round(width)} × ${Math.round(height)}`;
}

const MARKED = (el: Element): boolean => el.hasAttribute("data-mkd-node") || el.hasAttribute("data-mkd-derived");

const Base: typeof HTMLElement = (typeof HTMLElement !== "undefined" ? HTMLElement : class {}) as typeof HTMLElement;

export class EditorElement extends Base {
  static get observedAttributes(): string[] {
    return [...EDITOR_ATTRIBUTES];
  }

  #root: ShadowRoot;
  readonly #link = new SessionLink(this, {
    own: () => this.#ownSession(),
    notified: (n) => this.#notified(n),
    joined: () => {
      this.#trail = [];
      this.#cycle = null;
      this.#hoverEl = null;
      this.#scheduler.schedule();
    },
  });
  #observer: MutationObserver | null = null;
  #resize: ResizeObserver | null = null;
  #view: HTMLElement | null = null;
  #overlay: HTMLElement | null = null;
  #diagnostics: Diagnostic[] = [];
  /** The element under the pointer (C8). */
  #hoverEl: Element | null = null;
  /** The children the selection climbed from, innermost last (C6, Enter). */
  #trail: string[] = [];
  /** The selection the editor itself is making by climbing: its `select` notification keeps the trail. */
  #expect: string[] | null = null;
  /** The last Alt-click's stack of nodes and the position in it (C7). */
  #cycle: { stack: string[]; index: number } | null = null;
  /** The pack of the last render, whose role rules a drop is checked by. */
  #pack = "";
  /** The drop target during a drag (R-TOOL-005). */
  readonly #drop = new EditorDrop({
    root: () => this.#root,
    view: () => this.#view,
    mockup: () => this.mockup,
    current: () => this.#link.current,
    session: () => this.session,
    pack: () => this.#pack,
    rect: () => this.getBoundingClientRect(),
    scale: (host) => this.#scale(host),
    redraw: () => this.#drawOverlay(),
  });
  /** The first text of a new element (R-TOOL-006). */
  readonly #field = new EditorField({
    root: () => this.#root,
    session: () => this.session,
    mockup: () => this.mockup,
    elementsOf: (id) => this.#elementsOf(id),
    rect: () => this.getBoundingClientRect(),
    scale: (host) => this.#scale(host),
    focus: () => this.focus({ preventScroll: true }),
  });
  readonly #scheduler = new RenderScheduler(this, (generation) => this.#renderOnce(generation));

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
    this.#root.addEventListener("click", (e) => this.#onClick(e as MouseEvent));
    this.#root.addEventListener("pointermove", (e) => this.#onPointer(e));
    this.#root.addEventListener("scroll", () => this.#drawOverlay(), true);
    this.addEventListener("pointerleave", () => this.#onLeave());
    this.addEventListener("keydown", (e) => this.#onKey(e));
    registerDropTarget(this, {
      over: (drag, x, y) => this.#drop.over(drag, x, y),
      leave: () => {
        this.#drop.clear();
      },
      drop: (drag) => this.#drop.drop(drag),
    });
  }

  // --- properties ---------------------------------------------------------------------------------

  /** The design session the editor shows (R-EDIT-006.C11); setting it makes the host's session the editor's. */
  get session(): DesignSession {
    return this.#link.attach();
  }

  set session(value: DesignSession | null) {
    this.#link.give(value);
  }

  /** The name of the mockup shown: the `mockup` attribute, else the session's active mockup. */
  get mockup(): string | null {
    return this.getAttribute("mockup") ?? this.session.active;
  }

  /** The shown mockup's code (C3); setting it changes the code through the session (`setCode`). */
  get code(): string {
    const name = this.mockup;
    return name === null ? "" : this.session.code(name) ?? "";
  }

  set code(value: string) {
    const name = this.mockup;
    if (name !== null) this.session.setCode(name, String(value));
  }

  /** The last render's diagnostics. */
  get diagnostics(): Diagnostic[] {
    return [...this.#diagnostics];
  }

  /** A promise that resolves after the next render, or at once when rendered and up to date; it never rejects. */
  get rendered(): Promise<void> {
    return this.#scheduler.rendered;
  }

  /**
   * Select one view node of the shown mockup (C3), making the mockup active first; null clears the
   * selection. Returns the session's answer.
   */
  select(nodeId: string | null): { selection: string[] } | { error: string } {
    const name = this.#activate();
    if (name === null) return { error: "there is no mockup to select in" };
    this.#trail = [];
    return this.session.select(nodeId === null ? [] : [nodeId]);
  }

  // --- lifecycle ----------------------------------------------------------------------------------

  connectedCallback(): void {
    if (!this.hasAttribute("tabindex")) this.tabIndex = 0;
    this.#observer ??= new MutationObserver(() => this.#scriptChanged());
    this.#observer.observe(this, { childList: true, characterData: true, subtree: true });
    if (typeof ResizeObserver !== "undefined") {
      this.#resize ??= new ResizeObserver(() => this.#drawOverlay());
      this.#resize.observe(this);
    }
    this.#link.attach();
    this.#scheduler.schedule();
  }

  disconnectedCallback(): void {
    this.#observer?.disconnect();
    this.#resize?.disconnect();
  }

  attributeChangedCallback(name: string, old: string | null, value: string | null): void {
    if (old === value) return;
    if (this.#link.own && this.#link.isOwn && FENCE_OPTIONS.has(name)) this.#link.own.document.defaults = this.#fenceOptions()[0];
    this.#scheduler.schedule();
  }

  // --- the session --------------------------------------------------------------------------------

  #ownSession(): DesignSession {
    const doc = newDesign(EDITOR_TAG);
    doc.defaults = this.#fenceOptions()[0];
    doc.mockups.push({ name: this.getAttribute("mockup") ?? OWN_MOCKUP, x: 0, y: 0, code: this.#scriptCode() });
    return new DesignSession(doc);
  }

  #fenceOptions(): [Record<string, unknown>, string[]] {
    const raw: Record<string, string> = {};
    for (const name of FENCE_OPTIONS.keys()) {
      const value = this.getAttribute(name);
      if (value === null) continue;
      raw[name] = value === "" && FENCE_OPTIONS.get(name) === "bool" ? "true" : value;
    }
    return coerceFenceOptions(raw);
  }

  #scriptCode(): string {
    for (const child of Array.from(this.children)) {
      if (child.localName === "script" && (child.getAttribute("type") ?? "").trim().toLowerCase() === SCRIPT_TYPE) {
        return scriptCode(child.textContent ?? "");
      }
    }
    return "";
  }

  /** The script child changed: an editor with its own session takes it as the mockup's new code. */
  #scriptChanged(): void {
    if (!this.#link.own || !this.#link.isOwn) return;
    const name = this.#link.own.document.mockups[0]?.name;
    if (name !== undefined) this.#link.own.setCode(name, this.#scriptCode());
  }

  #notified(n: DesignNotification): void {
    const name = this.mockup;
    switch (n.kind) {
      case "change":
        if (n.detail.mockup === name && n.detail.kind !== "move") this.#scheduler.schedule();
        else if (n.detail.kind === "mockups" && name === null) this.#scheduler.schedule();
        break;
      case "active":
        if (!this.hasAttribute("mockup")) this.#scheduler.schedule();
        this.#trail = [];
        break;
      case "select":
        if (!(this.#expect && sameList(this.#expect, n.detail.nodes))) this.#trail = [];
        if (n.detail.mockup === name) this.#reveal(n.detail.nodes);
        break;
      case "hover":
        if (n.detail.mockup === name) this.#drawOverlay();
        break;
      case "insert":
        // R-TOOL-006.C2: the new element's first text opens once it is rendered; an open field commits first.
        if (n.detail.mockup === name && this.session.active === name) {
          this.#field.inserted(n.detail.node);
          this.#scheduler.schedule();
        }
        break;
    }
    this.#link.forward(n);
  }

  /** Make the shown mockup the session's active one; null when there is none. */
  #activate(): string | null {
    const session = this.session;
    const name = this.mockup;
    if (name === null || !session.mockup(name)) return null;
    if (session.active !== name && "error" in session.setActive(name)) return null;
    return name;
  }

  // --- rendering ----------------------------------------------------------------------------------

  /** One render; abandoned (without touching the shadow root) when a newer change arrived meanwhile. */
  async #renderOnce(generation: number): Promise<void> {
    const stale = (): boolean => this.#scheduler.stale(generation);
    let html = "";
    let packs: string[] = [];
    let diagnostics: Diagnostic[] = [];
    let readOnly = false;
    try {
      if (!assetsLoaded()) await loadAssetsFromUrl();
      if (stale()) return;
      const session = this.session;
      const name = this.mockup;
      if (name !== null && session.mockup(name)) {
        const { importBase, assetBase } = baseUrls(this);
        const options = { ...(mockupOptions(session.document, name) ?? {}), edit: true };
        // While the code does not parse, the last valid version is shown, read-only (R-TOOL-009.C3).
        readOnly = !session.parses(name);
        const result = await renderWithImports(session.validCode(name) ?? "", options, importBase, assetBase, stale);
        if (result === null) return;
        const fence = this.#link.isOwn
          ? this.#fenceOptions()[1].map((p) => new Diagnostic("error", p, new Location(), "fence"))
          : [];
        diagnostics = [...result.diagnostics, ...fence];
        html = (fence.length ? errorHtml(fence) : "") + result.html;
        packs = result.packs;
        this.#pack = result.screen?.pack.id ?? this.#pack;
      }
    } catch (e) {
      if (stale()) return;
      ({ diagnostics, html } = renderFailure(e));
    }
    if (stale()) return;
    this.#field.replacing(() =>
      showInShadow(this.#root, packs, html, EDITOR_CSS, (h) =>
        (readOnly ? `<p class="mkd-editor__readonly" part="readonly" role="status">${READ_ONLY_NOTE}</p>` : "")
        + `<div class="mkd-editor__view" part="view"${readOnly ? ' aria-readonly="true" data-readonly=""' : ""}>${h}</div><div class="mkd-editor__overlay" part="overlay" aria-hidden="true"></div>`));
    this.#view = this.#root.querySelector(".mkd-editor__view");
    this.#overlay = this.#root.querySelector(".mkd-editor__overlay");
    this.#diagnostics = diagnostics;
    this.#hoverEl = null;
    this.#scheduler.done();
    this.#drawOverlay();
    this.#field.place();
  }

  // --- pointer and keys ---------------------------------------------------------------------------

  /** The node an element stands for: the construct it was derived from, else its own node (C4, C5). */
  #nodeOf(el: Element): string | null {
    const name = this.mockup;
    const ordinal = el.getAttribute("data-mkd-derived") ?? el.getAttribute("data-mkd-node");
    return name === null || ordinal === null ? null : this.session.nodeFor(name, ordinal);
  }

  /** The elements of the rendering an event passed through that a view node produced, innermost first. */
  #pathElements(e: Event): Element[] {
    const view = this.#view;
    if (!view) return [];
    return e.composedPath().filter((t): t is Element => t instanceof Element && t !== view && view.contains(t) && MARKED(t));
  }

  /** The nodes of elements, in their order, each once. */
  #nodes(elements: readonly Element[]): string[] {
    const out: string[] = [];
    for (const el of elements) {
      const id = this.#nodeOf(el);
      if (id !== null && !out.includes(id)) out.push(id);
    }
    return out;
  }

  #onClick(e: MouseEvent): void {
    if (!this.#view || !e.composedPath().includes(this.#view)) return;
    e.preventDefault();
    this.focus({ preventScroll: true });
    const name = this.#activate();
    if (name === null) return;
    const session = this.session;
    const elements = this.#pathElements(e);
    if (e.altKey) {
      const stack = this.#nodes(this.#elementsAt(e.clientX, e.clientY, elements));
      if (!stack.length) return;
      const sel = session.selection;
      const cycle = this.#cycle;
      const index = cycle && sameList(cycle.stack, stack) && sel.length === 1 && sel[0] === stack[cycle.index]
        ? (cycle.index + 1) % stack.length
        : 0;
      this.#cycle = { stack, index };
      this.#trail = [];
      session.select([stack[index]!]);
      return;
    }
    this.#cycle = null;
    const stack = this.#nodes(elements);
    if (!stack.length) {
      if (!e.shiftKey && !e.metaKey && !e.ctrlKey) session.select([]);
      return;
    }
    // R-EDIT-008.C8: Shift-click selects a range of siblings, Cmd/Ctrl-click adds or removes one.
    if (e.shiftKey || e.metaKey || e.ctrlKey) {
      this.#trail = [];
      if (e.shiftKey) session.selectRange(stack[0]!);
      else session.toggleSelected(stack[0]!);
      return;
    }
    const sel = session.selection;
    // A click on the selected element climbs; at a node without a parent it starts again at the innermost.
    if (sel.length === 1 && stack.includes(sel[0]!) && session.tree(name)?.byId(sel[0]!)?.parent) this.#climb();
    else {
      this.#trail = [];
      session.select([stack[0]!]);
    }
  }

  /** Every element under a point that a view node produced, innermost (topmost) first. */
  #elementsAt(x: number, y: number, fallback: Element[]): Element[] {
    const view = this.#view;
    const root = this.#root as ShadowRoot & { elementsFromPoint?: (x: number, y: number) => Element[] };
    if (!view || typeof root.elementsFromPoint !== "function") return fallback;
    return root.elementsFromPoint(x, y).filter((el) => el !== view && view.contains(el) && MARKED(el));
  }

  /** Move the selection to the parent view node (C6), remembering the child for Enter. */
  #climb(): void {
    const name = this.mockup;
    const session = this.session;
    const sel = session.selection;
    if (name === null || session.active !== name || !sel.length) return;
    const node = session.tree(name)?.byId(sel[0]!);
    const parent = node?.parent;
    if (!node || !parent) return;
    this.#selectKeepingTrail([parent.id], [...this.#trail, node.id]);
  }

  /** Move the selection back to the child it climbed from (C6). */
  #descend(): void {
    const name = this.mockup;
    const session = this.session;
    const sel = session.selection;
    const child = this.#trail[this.#trail.length - 1];
    if (name === null || session.active !== name || sel.length !== 1 || child === undefined) return;
    const node = session.tree(name)?.byId(child);
    if (!node || node.parent?.id !== sel[0]) {
      this.#trail = [];
      return;
    }
    this.#selectKeepingTrail([child], this.#trail.slice(0, -1));
  }

  #selectKeepingTrail(ids: string[], trail: string[]): void {
    this.#expect = ids;
    try {
      this.session.select(ids);
    } finally {
      this.#expect = null;
    }
    this.#trail = trail;
  }

  #onKey(e: KeyboardEvent): void {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape") {
      e.preventDefault();
      this.#climb();
    } else if (e.key === "Enter") {
      e.preventDefault();
      this.#descend();
    }
  }

  #onPointer(e: Event): void {
    const el = this.#pathElements(e)[0] ?? null;
    if (el === this.#hoverEl) return;
    this.#hoverEl = el;
    this.#setHover(el === null ? null : this.#nodeOf(el));
    this.#drawOverlay();
  }

  #onLeave(): void {
    if (this.#hoverEl === null) return;
    this.#hoverEl = null;
    this.#setHover(null);
    this.#drawOverlay();
  }

  #setHover(id: string | null): void {
    const session = this.#link.current;
    const name = this.mockup;
    if (session && name !== null && session.active === name) session.hover(id);
  }

  // --- outlines -----------------------------------------------------------------------------------

  /**
   * How many client pixels one of the editor's CSS pixels covers: 1, except inside a scaled or zoomed
   * ancestor such as `mockitdown-canvas` (R-TOOL-011.C8), where the overlay's boxes are divided by it.
   */
  #scale(host: DOMRect): number {
    return scaleOf(this.#overlay, this.offsetWidth, host);
  }

  /**
   * The elements of a view node (C8, C9): those carrying its ordinal as `data-mkd-node`, else the
   * outermost of those derived from it (a `ForEach`, an `if` or a struct call has no element of its own).
   */
  #elementsOf(id: string): Element[] {
    const view = this.#view;
    const name = this.mockup;
    const node = name === null ? null : this.session.tree(name)?.byId(id);
    if (!view || !node) return [];
    const own = Array.from(view.querySelectorAll(`[data-mkd-node="${node.ordinal}"]`));
    if (own.length) return own;
    const derived = Array.from(view.querySelectorAll(`[data-mkd-derived="${node.ordinal}"]`));
    return derived.filter((el) => !derived.some((other) => other !== el && other.contains(el)));
  }

  /** A new selection: scroll its first element into view (C9) and redraw. */
  #reveal(ids: readonly string[]): void {
    const first = ids.length ? this.#elementsOf(ids[0]!)[0] : undefined;
    if (first && typeof (first as HTMLElement).scrollIntoView === "function") {
      (first as HTMLElement).scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    this.#drawOverlay();
  }

  /** Redraw the selection and hover outlines over the rendering (C8-C10). */
  #drawOverlay(): void {
    const overlay = this.#overlay;
    if (!overlay) return;
    overlay.replaceChildren();
    const session = this.#link.current;
    const name = this.mockup;
    if (!session || name === null || !this.#view) return;
    const host = this.getBoundingClientRect();
    // Inside a zoomed canvas (R-TOOL-011) client pixels are k of the editor's own CSS pixels.
    const k = this.#scale(host);
    overlay.style.setProperty("--mkd-editor-scale", String(k));
    const box = (el: Element, kind: "selection" | "hover"): [HTMLElement, Box] => {
      const r = relativeBox(el.getBoundingClientRect(), host, k);
      const b = document.createElement("div");
      b.className = `mkd-editor__box mkd-editor__box--${kind}`;
      b.setAttribute("part", kind);
      placeAt(b, r);
      overlay.append(b);
      return [b, r];
    };
    const label = (b: HTMLElement, r: Box, cls: string, text: string): void => {
      const span = document.createElement("span");
      span.className = cls;
      span.setAttribute("part", cls === "mkd-editor__tag" ? "tag" : "badge");
      span.textContent = text;
      if (r.top * k < LABEL_ROOM) span.classList.add(`${cls}--inside`);
      b.append(span);
    };
    const active = session.active === name;
    if (active) {
      for (const id of session.selection) {
        for (const el of this.#elementsOf(id)) {
          const [b, r] = box(el, "selection");
          if (el.hasAttribute("data-mkd-derived")) label(b, r, "mkd-editor__badge", "derived");
        }
      }
    }
    const hovered = active ? session.hovered : null;
    let hoverEls: Element[] = [];
    if (this.#hoverEl && (!active || (hovered !== null && this.#nodeOf(this.#hoverEl) === hovered))) hoverEls = [this.#hoverEl];
    else if (hovered !== null) hoverEls = this.#elementsOf(hovered);
    hoverEls.forEach((el, i) => {
      const [b, r] = box(el, "hover");
      if (i === 0) label(b, r, "mkd-editor__tag", sizeTag(elementName(el), r.width, r.height));
    });
    this.#drop.draw(overlay);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mockitdown-editor": EditorElement;
  }
}
