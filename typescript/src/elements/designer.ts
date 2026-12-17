/**
 * `<mockitdown-designer>`: the composite designer (R-TOOL-003, A-WEB-5). It owns a design session
 * (R-EDIT-006) that its components join, and lays the design tools out in panels:
 *
 *   ┌ toolbar: mode switch · Undo, Redo · Commands · panel toggles · zoom · mockup, pack, device ┐
 *   │ outline (240 px)  │                                    │ properties (260 px)          │
 *   │ gallery           │ the canvas, the active mockup      │                              │
 *   │                   │ editable                           │                              │
 *   └ status bar: diagnostic count · breadcrumb ──────────────────────────────────────────────┘
 *
 *   <mockitdown-designer id="d"></mockitdown-designer>
 *   <script type="module">
 *     await d.open(await (await fetch("mail.mkdesign")).text());
 *     d.addEventListener("mockitdown-change", (e) => markEdited(e.detail.edits));
 *     save(writeDesign(d.toJSON()));
 *   </script>
 *
 * The side panels are resized by dragging their inner edges (or with the arrow keys on them) and
 * collapsed from the toolbar; `layout` reads and sets their sizes and collapsed states. The named slots
 * `toolbar`, `outline`, `gallery`, `view`, `inspector` and `status` replace a panel with the host's own
 * element, which is given the designer's session (`element.session = designer.session`); components
 * of the package anywhere inside the designer join it (R-EDIT-006.C11). Only the designer dispatches
 * the session's notifications as DOM events (R-EDIT-006.C7, C8): the components inside it never do.
 *
 * `open(json)` reads a design document with `readDesign` and starts a new session over it (rejecting
 * with a {@link DesignOpenError} and keeping the current document when it is not valid); `toJSON()` and
 * `document` return the session's live document with every edit applied. In Design and Preview modes
 * the view is a `mockitdown-canvas` (R-TOOL-011.C9, `canvas`) holding every mockup as a frame, the
 * active one shown by the designer's editor; the toolbar's zoom control (part `zoom`) offers its zoom
 * steps and Fit. `mode` is `design` (the
 * default), `preview` (every mockup read-only on the canvas through `mockitdown-mockup`, the side panels hidden, a
 * list of the mockups revealing each on the canvas and a light, dark and both appearance toggle) or `code` (the active mockup's code in a
 * `mockitdown-code` in the centre, R-TOOL-008, with the outline, the gallery and the inspector kept live).
 * The code view is joined to the session by a `CodeSync` (R-TOOL-009): typing is applied 300 ms after
 * the last keystroke (or when the focus leaves it), the caret moved by the pointer or a navigation key
 * selects the innermost node holding it (so the gallery's Add inserts there), other components'
 * changes reach it as text edits, and the selection's span is marked in it. While the code does not
 * parse, the outline and the view keep its last valid version, read-only, and the status bar names the
 * first error. In Design mode the toolbar's Dock code toggle (part `dock`, the `docked` attribute and
 * property) shows the same code view below the view. The inspector's Edit in code
 * (`mockitdown-edit-in-code`) switches to Code mode and reveals the node's span (R-TOOL-007.C11). The
 * status bar's diagnostic count is a button (part `diagnostics`, `aria-expanded`) that opens the
 * diagnostics list, a `mockitdown-diagnostics` above the status bar (part `problems`,
 * `diagnosticsOpen`), and Esc closes it (R-TOOL-010.C4); an entry with no node
 * (`mockitdown-reveal`) is revealed in the code view, the dock in Design mode with `docked`, else in
 * Code mode. Delete and Backspace with the focus in the outline or the
 * view delete the selection through `session.delete()`; there too Cmd/Ctrl+D duplicates, Cmd/Ctrl+X, C
 * and V cut, copy and paste with the system clipboard holding the code as `text/plain`, and Alt+Up and
 * Alt+Down move the selection among its siblings (R-EDIT-008). Cmd/Ctrl+Z undoes, Shift+Cmd/Ctrl+Z and Ctrl+Y
 * redo (R-EDIT-007.C10) while the focus is in the designer but not in a text field, outside Preview
 * mode; the toolbar's Undo and Redo buttons are enabled by `session.canUndo` and `session.canRedo`.
 * The gallery panel holds `mockitdown-gallery`
 * (R-TOOL-004) and the properties panel `mockitdown-inspector` (R-TOOL-007). A host naming its help
 * page in `help-href` (`helpHref`) gets a Help link (part `help`) at the end of the toolbar (C18). The
 * toolbar's Commands button (part `commands`), a right-click, Shift+F10 or the ContextMenu key in the
 * canvas or the outline open the commands menu (part `command-menu`) of every `session.commands` entry,
 * Wrap in Stack, Convert To… and Extract Component… asking for their name in an inline prompt (part
 * `command-prompt`) filled from `session.commandChoices` (C19-C22, designer-commands.ts). New Mockup
 * there, the Add button of the outline's Mockups tab and `run("newMockup")` open the template picker
 * (part `template-picker`, R-TOOL-015, designer-templates.ts), which offers Blank and the templates of
 * the host's `templates` property or of the patterns index `templates-href` names. The
 * designer holds no editing rule of its own (A-WEB-5.K2).
 */

import { readDesign, newDesign, type DesignDocument, type DesignError } from "../design/document.js";
import { CodeSync } from "../design/code-sync.js";
import { DESIGN_EVENTS, DesignSession, type CommandArgs, type DesignNotification } from "../design/session.js";
import { newSectionName } from "../design/sections.js";
import type { DesignTemplate } from "../design/templates.js";
import { REVEAL_EVENT } from "../design/diagnostics.js";
import { CANVAS_TAG, VIEW_EVENT, type CanvasElement } from "./canvas.js";
import { CODE_TAG, type CodeElement } from "./code.js";
import { designerHtml } from "./designer-css.js";
import { DesignerCommands } from "./designer-commands.js";
import { DesignerKeys } from "./designer-keys.js";
import { DesignerTemplates } from "./designer-templates.js";
import { copyLayout, DEFAULT_LAYOUT, drawLayout, drawSplitValue, makeResizable, makeSplitResizable, updateLayout, type DesignerLayout, type DesignerLayoutUpdate } from "./designer-layout.js";
import { drawAppearance, drawHelp, drawHistory, drawPreviewList, drawStatus, drawZoom, markPreview } from "./designer-toolbar.js";
import { DIAGNOSTICS_TAG } from "./diagnostics.js";
import { EDITOR_TAG } from "./editor.js";
import { GALLERY_TAG } from "./gallery.js";
import { EDIT_IN_CODE_EVENT, INSPECTOR_TAG } from "./inspector.js";
import { NEW_MOCKUP_EVENT, OUTLINE_TAG } from "./outline.js";

export { DEFAULT_LAYOUT, PANEL_MAX, PANEL_MIN, type DesignerLayout, type DesignerLayoutUpdate } from "./designer-layout.js";

export const DESIGNER_TAG = "mockitdown-designer";
/** The attributes the designer observes: `mode`, `docked`, the two base URLs it passes to its components, `help-href` (C18) and `templates-href` (R-TOOL-015.C2). */
export const DESIGNER_ATTRIBUTES: readonly string[] = ["mode", "docked", "import-base", "asset-base", "help-href", "templates-href"];
/** The designer's modes (C8); any other value of `mode` means `design`. */
export const DESIGNER_MODES = ["design", "preview", "code"] as const;
export type DesignerMode = (typeof DESIGNER_MODES)[number];
/** The named slots, each replacing one panel (C4). */
export const DESIGNER_SLOTS: readonly string[] = ["toolbar", "outline", "gallery", "view", "inspector", "status"];
/** The preview appearances of the toggle (C9). */
export const PREVIEW_APPEARANCES = ["light", "dark", "both"] as const;
export type PreviewAppearance = (typeof PREVIEW_APPEARANCES)[number];

/** Why `open` refused a document: the problems `readDesign` found (R-EDIT-005.C2). */
export class DesignOpenError extends Error {
  readonly errors: DesignError[];
  constructor(errors: DesignError[]) {
    super(`not a valid design document: ${errors.map((e) => (e.path ? `${e.path}: ${e.message}` : e.message)).join("; ")}`);
    this.name = "DesignOpenError";
    this.errors = errors;
  }
}

/** The package's components that join the designer's session (R-EDIT-006.C11). */
const SESSION_TAGS = new Set([EDITOR_TAG, OUTLINE_TAG, GALLERY_TAG, INSPECTOR_TAG, DIAGNOSTICS_TAG, CANVAS_TAG]);

const SHADOW_HTML = designerHtml(DESIGNER_MODES, PREVIEW_APPEARANCES);

const Base: typeof HTMLElement = (typeof HTMLElement !== "undefined" ? HTMLElement : class {}) as typeof HTMLElement;

/** A mode attribute's value as a mode: an unknown value (or none) is `design` (C8). */
export function designerMode(value: string | null | undefined): DesignerMode {
  const v = (value ?? "").trim().toLowerCase();
  return (DESIGNER_MODES as readonly string[]).includes(v) ? (v as DesignerMode) : "design";
}

export class DesignerElement extends Base {
  static get observedAttributes(): string[] {
    return [...DESIGNER_ATTRIBUTES];
  }

  #root: ShadowRoot;
  #session: DesignSession;
  #unsubscribe: (() => void) | null = null;
  /** The code view's join to the session (R-TOOL-009). */
  #sync: CodeSync | null = null;
  #layout: DesignerLayout = copyLayout(DEFAULT_LAYOUT);
  #appearance: PreviewAppearance | null = null;
  /** The keys forwarded to the session, and the clipboard (R-EDIT-008). */
  #keys: DesignerKeys;
  /** The commands menu and its inline prompt (C19-C22). */
  #commands: DesignerCommands;
  /** The template picker of a new mockup (R-TOOL-015). */
  #templates: DesignerTemplates;
  #el: {
    main: HTMLElement; left: HTMLElement; right: HTMLElement; leftEdge: HTMLElement; rightEdge: HTMLElement; splitEdge: HTMLElement;
    view: HTMLElement; code: HTMLElement; previewList: HTMLElement; canvas: HTMLElement; zoom: HTMLSelectElement;
    appearance: HTMLElement; name: HTMLElement; pack: HTMLElement; device: HTMLElement;
    undo: HTMLButtonElement; redo: HTMLButtonElement; commands: HTMLButtonElement; menu: HTMLElement;
    diagnostics: HTMLElement; statusMessage: HTMLElement; breadcrumb: HTMLElement; dock: HTMLElement;
    editor: HTMLElement; outline: HTMLElement; gallery: HTMLElement; inspector: HTMLElement;
    problems: HTMLElement; problemsList: HTMLElement;
  };

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
    this.#root.innerHTML = SHADOW_HTML;
    const q = <T extends HTMLElement>(sel: string): T => this.#root.querySelector(sel) as T;
    this.#el = {
      main: q(".mkd-designer__main"), left: q(".mkd-designer__left"), right: q(".mkd-designer__right"),
      leftEdge: q(".mkd-designer__resizer--left"), rightEdge: q(".mkd-designer__resizer--right"),
      splitEdge: q(".mkd-designer__resizer--split"),
      view: q(".mkd-designer__view"), code: q(".mkd-designer__code"), canvas: q(CANVAS_TAG), zoom: q(".mkd-designer__zoom"),
      previewList: q(".mkd-designer__preview-list"),
      appearance: q(".mkd-designer__appearance"), name: q(".mkd-designer__name"), pack: q(".mkd-designer__pack"),
      device: q(".mkd-designer__device"), diagnostics: q(".mkd-designer__diagnostics"),
      undo: q(".mkd-designer__undo"), redo: q(".mkd-designer__redo"),
      commands: q(".mkd-designer__commands"), menu: q(".mkd-designer__menu"),
      breadcrumb: q(".mkd-designer__breadcrumb"), statusMessage: q(".mkd-designer__status-message"), dock: q(".mkd-designer__dock"),
      editor: q("mockitdown-editor"), outline: q("mockitdown-outline"), gallery: q("mockitdown-gallery"),
      inspector: q("mockitdown-inspector"), problems: q(".mkd-designer__problems"), problemsList: q(DIAGNOSTICS_TAG),
    };
    this.#session = new DesignSession(newDesign(DESIGNER_TAG));
    this.#keys = new DesignerKeys({
      session: () => this.#session,
      previewing: () => this.mode === "preview",
      diagnosticsOpen: () => this.diagnosticsOpen,
      problems: () => this.#el.problems,
      closeDiagnostics: (refocus) => {
        this.diagnosticsOpen = false;
        if (refocus) this.#el.diagnostics.focus();
      },
      history: (which) => this.#history(which),
    });
    this.#commands = new DesignerCommands({
      element: () => this,
      root: () => this.#root,
      session: () => this.#session,
      previewing: () => this.mode === "preview",
      run: (command, args) => this.run(command, args),
      copy: () => this.#keys.copy(),
      cut: () => this.#keys.cut(),
      paste: () => void this.#keys.pasteLast(),
    }, this.#el.commands, this.#el.menu);
    this.#templates = new DesignerTemplates({
      element: () => this,
      root: () => this.#root,
      centre: () => q(".mkd-designer__center"),
      canvas: () => this.#el.canvas,
      session: () => this.#session,
      previewing: () => this.mode === "preview",
    });
    // R-TOOL-002.C16: the Mockups tab's Add button opens the picker instead of adding a blank mockup.
    this.addEventListener(NEW_MOCKUP_EVENT, (e) => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      this.#templates.open();
    });
    this.#subscribe();
    for (const b of this.#root.querySelectorAll<HTMLElement>(".mkd-designer__modes [role=radio]")) {
      b.addEventListener("click", () => {
        this.mode = designerMode(b.dataset.mode);
      });
    }
    this.#root.querySelector(".mkd-designer__modes")?.addEventListener("keydown", (e) => this.#onModeKey(e as KeyboardEvent));
    for (const b of this.#root.querySelectorAll<HTMLElement>(".mkd-designer__toggle")) {
      b.addEventListener("click", () => {
        const side = b.dataset.panel as "left" | "right";
        this.layout = { [side]: { collapsed: !this.#layout[side].collapsed } };
      });
    }
    for (const b of this.#root.querySelectorAll<HTMLElement>(".mkd-designer__appearance button")) {
      b.addEventListener("click", () => {
        const a = b.dataset.appearance as PreviewAppearance;
        this.#appearance = this.#appearance === a ? null : a;
        this.#drawAppearance();
      });
    }
    this.#el.dock.addEventListener("click", () => {
      this.docked = !this.docked;
    });
    // R-TOOL-011.C3: the zoom control offers the canvas's zoom steps and fit.
    this.#el.zoom.addEventListener("change", () => {
      const canvas = this.canvas;
      const value = this.#el.zoom.value;
      if (canvas && value === "fit") canvas.fit();
      else if (canvas && value !== "current") canvas.zoom = Number(value);
      this.#drawZoom();
    });
    this.#el.canvas.addEventListener(VIEW_EVENT, () => this.#drawZoom());
    this.addEventListener(EDIT_IN_CODE_EVENT, (e) => this.#editInCode(e as CustomEvent));
    this.addEventListener(REVEAL_EVENT, (e) => this.#reveal(e as CustomEvent));
    this.#el.diagnostics.addEventListener("click", () => {
      this.diagnosticsOpen = !this.diagnosticsOpen;
    });
    this.#el.undo.addEventListener("click", () => this.#history("undo"));
    this.#el.redo.addEventListener("click", () => this.#history("redo"));
    const resize = { layout: () => this.#layout, update: (v: DesignerLayoutUpdate) => (this.layout = v) };
    for (const edge of [this.#el.leftEdge, this.#el.rightEdge]) makeResizable(edge, resize);
    makeSplitResizable(this.#el.splitEdge, this.#el.left, resize);
    // C23: the split's values in percent follow the column's height; its panes do in the style sheet.
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(() => drawSplitValue(this.#el.splitEdge, this.#el.left, this.#layout.left.split)).observe(this.#el.left);
    }
    for (const slot of this.#root.querySelectorAll("slot")) slot.addEventListener("slotchange", () => this.#giveSlotted(slot));
    this.addEventListener("keydown", (e) => {
      if (!this.#commands.onKey(e)) this.#keys.onKey(e);
    });
    // C20: a right-click in the canvas or the outline opens the commands menu instead of the browser's.
    this.addEventListener("contextmenu", (e) => this.#commands.onContextMenu(e));
    this.#el.breadcrumb.addEventListener("click", (e) => {
      const crumb = (e.target as Element).closest?.(".mkd-designer__crumb") as HTMLElement | null;
      if (crumb?.dataset.node) this.#session.select([crumb.dataset.node]);
    });
    this.#el.previewList.addEventListener("click", (e) => {
      const b = (e.target as Element).closest?.("button") as HTMLElement | null;
      if (b) this.#showPreview(b.dataset.mockup ?? "");
    });
    this.#drawLayout();
    this.#drawMode();
    this.#drawState();
    this.#drawZoom();
    this.#drawHelp();
  }

  // --- properties ---------------------------------------------------------------------------------

  /** The design session the designer owns and its components join (C1); a new one with each `open`. */
  get session(): DesignSession {
    return this.#session;
  }

  /**
   * Run one of the session's commands by its name for a host's menu (R-EDIT-009.C8), as `session.run`
   * does, except New Section without a name (R-TOOL-014.C14): the section is added as `Section <n>`
   * ({@link newSectionName}) and the canvas's inline field opens over its label to name it, an empty or
   * cancelled name keeping `Section <n>`; and New Mockup without a `code` (R-TOOL-015.C4), which opens the
   * template picker and returns `{picker: true}`, or an `error` in Preview mode.
   */
  run(command: string, args: CommandArgs = {}): ReturnType<DesignSession["run"]> | { picker: true } {
    if (command === "newMockup" && typeof args?.code !== "string") return this.#templates.open();
    if (command !== "newSection" || (args && typeof args.name === "string")) return this.#session.run(command, args);
    const result = this.#session.newSection(newSectionName(this.#session.sections));
    if (!("error" in result)) this.canvas?.editSectionName(result.section);
    return result;
  }

  /** The opened document with every edit applied (C6): what {@link toJSON} returns; setting it opens it. */
  get document(): DesignDocument {
    return this.toJSON();
  }

  set document(value: string | object) {
    this.#open(value);
  }

  /** The mode (C8): `design`, `preview` or `code`, from the `mode` attribute (an unknown value is `design`). */
  get mode(): DesignerMode {
    return designerMode(this.getAttribute("mode"));
  }

  set mode(value: string) {
    this.setAttribute("mode", designerMode(value));
  }

  /**
   * The address of the host's help (C18): the `help-href` attribute, `""` without one. When it is not
   * empty the toolbar ends with a Help link (part `help`) to it; setting `""` removes the link.
   */
  get helpHref(): string {
    return this.getAttribute("help-href") ?? "";
  }

  set helpHref(value: string) {
    this.setAttribute("help-href", value == null ? "" : String(value));
  }

  /**
   * The templates the picker offers below Blank (R-TOOL-015.C2), each `{id, title, code, options}`, in
   * place of those of the index `templates-href` names; null (the default) offers the index's.
   */
  get templates(): DesignTemplate[] | null {
    return this.#templates.templates;
  }

  set templates(value: readonly DesignTemplate[] | null) {
    this.#templates.templates = value;
  }

  /** Whether Design mode shows the code view below the view (R-TOOL-009.C8): the `docked` attribute. */
  get docked(): boolean {
    return this.hasAttribute("docked");
  }

  set docked(on: boolean) {
    this.toggleAttribute("docked", Boolean(on));
  }

  /**
   * Whether the diagnostics list (R-TOOL-010.C4) is open above the status bar: activating the status
   * bar's diagnostic count toggles it, Esc closes it. Opening it focuses its first entry.
   */
  get diagnosticsOpen(): boolean {
    return !this.#el.problems.hidden;
  }

  set diagnosticsOpen(open: boolean) {
    const on = Boolean(open);
    if (on === this.diagnosticsOpen) return;
    this.#el.problems.hidden = !on;
    this.#el.diagnostics.setAttribute("aria-expanded", String(on));
    if (on) this.#el.problemsList.focus();
  }

  /**
   * The canvas (R-TOOL-011) that is the view in Design and Preview modes, once its custom element is
   * defined (upgraded first when the designer is not connected yet), else null.
   */
  get canvas(): CanvasElement | null {
    const el = this.#el.canvas;
    const registry = (globalThis as { customElements?: CustomElementRegistry }).customElements;
    if (registry?.get(CANVAS_TAG)) registry.upgrade(el);
    return typeof (el as unknown as Partial<CanvasElement>).fit === "function" ? (el as unknown as CanvasElement) : null;
  }

  /** The code view (R-TOOL-008) of Code mode and of the dock. */
  get codeView(): CodeElement {
    return this.#el.code as unknown as CodeElement;
  }

  /**
   * The side panels' sizes and collapsed states (C3) and `left.split`, the outline's share of the left
   * column's height (C23); setting it changes the parts it names.
   */
  get layout(): DesignerLayout {
    return copyLayout(this.#layout);
  }

  set layout(value: DesignerLayoutUpdate) {
    updateLayout(this.#layout, value, this.#el.left);
    this.#drawLayout();
  }

  /**
   * A promise that resolves once the outline, the view, the gallery, the inspector (its pack choices in their
   * groups, R-PACK-047.C9) and, in Preview mode, the previews are rendered.
   */
  get rendered(): Promise<void> {
    const parts: Promise<void>[] = [];
    for (const el of [this.#el.editor, this.#el.outline, this.#el.gallery, this.#el.inspector, this.#el.canvas]) {
      const r = (el as unknown as { rendered?: Promise<void> }).rendered;
      if (r) parts.push(r);
    }
    return Promise.all(parts).then(() => undefined);
  }

  /**
   * Open a design document (C5): JSON text or an object (written as JSON text first), read with
   * `readDesign`, in a new session whose active mockup is the one `view.active` names, else the first.
   * Rejects with a {@link DesignOpenError} holding `readDesign`'s errors, keeping the current document.
   */
  async open(json: string | object): Promise<void> {
    this.#open(json);
  }

  /**
   * The opened document with every edit applied (C7): the session's live document, its `view` given the
   * canvas's zoom and position and the active mockup's name by `session.saveView` (R-TOOL-014.C4) when
   * they differ from those the document opened with, so that a document written back without an edit
   * is unchanged (R-TOOL-014.C5).
   */
  toJSON(): DesignDocument {
    this.#session.saveView(this.canvas?.view);
    return this.#session.document;
  }

  // --- lifecycle ----------------------------------------------------------------------------------

  connectedCallback(): void {
    this.#rejoin();
    for (const slot of this.#root.querySelectorAll("slot")) this.#giveSlotted(slot);
  }

  disconnectedCallback(): void {
    /* the session stays: a designer moved in the page keeps its document */
  }

  attributeChangedCallback(name: string, old: string | null, value: string | null): void {
    if (old === value) return;
    if (name === "mode" || name === "docked") this.#drawMode();
    else if (name === "help-href") this.#drawHelp();
    else if (name === "templates-href") this.#templates.forget();
    else this.#passBases();
  }

  // --- the session --------------------------------------------------------------------------------

  #open(json: string | object): void {
    const text = typeof json === "string" ? json : JSON.stringify(json);
    const read = readDesign(text);
    if ("errors" in read) throw new DesignOpenError(read.errors);
    this.#unsubscribe?.();
    this.#templates.close(true);
    this.#session = new DesignSession(read.document);
    this.#subscribe();
    this.#rejoin();
    for (const slot of this.#root.querySelectorAll("slot")) this.#giveSlotted(slot);
    this.#drawState();
    this.#drawZoom();
    if (this.mode === "preview") this.#drawPreviewList();
  }

  #subscribe(): void {
    const session = this.#session;
    this.#unsubscribe = session.subscribe((n) => this.#notified(session, n));
    // The code view joins the new session; text typed for the old one is applied to it first.
    this.#sync?.dispose();
    this.#sync = null;
    const code = this.#el.code;
    const registry = (globalThis as { customElements?: CustomElementRegistry }).customElements;
    // The shadow root's elements are upgraded when the designer is connected; the code view is needed now.
    if (registry?.get(CODE_TAG)) registry.upgrade(code);
    if (typeof (code as unknown as Partial<CodeElement>).mark === "function") this.#sync = new CodeSync(session, code as unknown as CodeElement);
    else registry?.whenDefined(CODE_TAG).then(() => {
      if (this.#session !== session || this.#sync) return;
      registry.upgrade(code);
      this.#sync = new CodeSync(session, code as unknown as CodeElement);
    });
  }

  /** Edit in code (R-TOOL-007.C11): Code mode, the node's span revealed in the code view. */
  #editInCode(e: CustomEvent): void {
    const d = e.detail as { mockup?: string | null; range?: { start: number; end: number } } | null;
    if (!d?.range || (d.mockup ?? null) !== this.#session.active) return;
    this.mode = "code";
    (this.#el.code as unknown as CodeElement).reveal(d.range);
  }

  /**
   * A diagnostic with no node (R-TOOL-010.C2, `mockitdown-reveal`): its place revealed in the code view,
   * docked below the view in Design mode, else in Code mode.
   */
  #reveal(e: CustomEvent): void {
    const d = e.detail as { mockup?: string | null; range?: { start: number; end: number } } | null;
    if (!d?.range || (d.mockup ?? null) !== this.#session.active) return;
    if (!(this.mode === "design" && this.docked)) this.mode = "code";
    (this.#el.code as unknown as CodeElement).reveal(d.range);
  }

  /** The package's components inside the designer re-join its session: reading `session` re-attaches them. */
  #rejoin(): void {
    const parts: Element[] = [this.#el.canvas, this.#el.editor, this.#el.outline, this.#el.gallery, this.#el.inspector, this.#el.problemsList];
    for (const el of this.querySelectorAll("*")) if (SESSION_TAGS.has(el.localName)) parts.push(el);
    for (const el of parts) void (el as unknown as { session?: unknown }).session;
  }

  /** Give the elements a slot holds the designer's session (C4), once their class is defined. */
  #giveSlotted(slot: HTMLSlotElement): void {
    for (const el of slot.assignedElements()) {
      const name = el.localName;
      const registry = (globalThis as { customElements?: CustomElementRegistry }).customElements;
      if (name.includes("-") && registry && !registry.get(name)) {
        void registry.whenDefined(name).then(() => this.#give(el));
      } else if (name.includes("-") || "session" in el) this.#give(el);
    }
  }

  #give(el: Element): void {
    if (el.parentNode !== this) return;
    try {
      (el as unknown as { session: DesignSession }).session = this.#session;
    } catch {
      /* an element whose session cannot be set keeps its own */
    }
  }

  #notified(session: DesignSession, n: DesignNotification): void {
    if (session !== this.#session) return;
    switch (n.kind) {
      case "change":
        this.#drawState();
        if (this.mode === "preview" && n.detail.kind === "mockups") this.#drawPreviewList();
        break;
      case "rename":
        this.#drawState();
        if (this.mode === "preview") this.#drawPreviewList();
        break;
      case "active":
      case "select":
      case "diagnostics":
        this.#drawState();
        break;
    }
    if (n.kind in DESIGN_EVENTS) {
      const type = DESIGN_EVENTS[n.kind as keyof typeof DESIGN_EVENTS];
      this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail: n.detail }));
    }
  }

  // --- keys and layout ---------------------------------------------------------------------------

  /** Undo or redo one step of the session's history (R-EDIT-007.C3); nothing in Preview mode. */
  #history(which: "undo" | "redo"): void {
    if (this.mode === "preview") return;
    if (which === "undo") this.#session.undo();
    else this.#session.redo();
  }

  #onModeKey(e: KeyboardEvent): void {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = DESIGNER_MODES.indexOf(this.mode);
    this.mode = DESIGNER_MODES[(i + step + DESIGNER_MODES.length) % DESIGNER_MODES.length]!;
    (this.#root.querySelector(`[data-mode="${this.mode}"]`) as HTMLElement | null)?.focus();
  }

  #drawLayout(): void {
    drawLayout(this.#el, this.#root, this.#layout, this.mode === "preview");
  }

  // --- modes --------------------------------------------------------------------------------------

  #drawMode(): void {
    const mode = this.mode;
    for (const b of this.#root.querySelectorAll<HTMLElement>(".mkd-designer__modes [role=radio]")) {
      const on = b.dataset.mode === mode;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
    }
    const docked = mode === "design" && this.docked;
    // R-TOOL-011.C9: the canvas is the view in Design and Preview modes, read-only in Preview.
    this.#el.view.hidden = mode === "code";
    this.#el.canvas.toggleAttribute("preview", mode === "preview");
    this.#el.zoom.hidden = mode === "code";
    this.#el.code.hidden = mode !== "code" && !docked;
    this.#el.code.classList.toggle("mkd-designer__code--docked", docked);
    this.#el.dock.hidden = mode !== "design";
    // C19, C21: the Commands button outside Preview mode; a mode change closes the menu.
    this.#el.commands.hidden = mode === "preview";
    this.#commands?.close(true);
    this.#templates?.close(true);
    this.#el.dock.setAttribute("aria-pressed", String(this.docked));
    this.#el.previewList.hidden = mode !== "preview";
    this.#el.appearance.hidden = mode !== "preview";
    for (const b of this.#root.querySelectorAll<HTMLElement>(".mkd-designer__toggle")) b.hidden = mode === "preview";
    this.#drawLayout();
    this.#drawHistory();
    if (mode === "preview") this.#drawPreviewList();
    else this.#el.previewList.replaceChildren();
    this.#drawAppearance();
  }

  /**
   * Preview mode (C9): the canvas shows every mockup read-only through a `mockitdown-mockup` with its
   * options; beside it, the list of the mockups by name, each revealing its frame when activated.
   */
  #drawPreviewList(): void {
    drawPreviewList(this.#el.previewList, this.#session);
  }

  /** The appearance toggle (C9) sets every preview's `appearance` through the canvas, in Preview mode only. */
  #drawAppearance(): void {
    drawAppearance(this.#el.appearance, this.#el.canvas, this.#appearance, this.mode === "preview");
  }

  #showPreview(name: string): void {
    markPreview(this.#el.previewList, name);
    if (this.#session.mockup(name)) this.canvas?.reveal(name);
  }

  /** The zoom control shows the canvas's zoom: its step, else the zoom itself in the hidden first option. */
  #drawZoom(): void {
    drawZoom(this.#el.zoom, this.canvas?.zoom ?? 1);
  }

  #passBases(): void {
    for (const base of ["import-base", "asset-base"]) {
      const v = this.getAttribute(base);
      const targets: Element[] = [this.#el.editor, this.#el.canvas];
      if (base === "import-base") targets.push(this.#el.outline, this.#el.gallery);
      for (const t of targets) {
        if (v === null) t.removeAttribute(base);
        else t.setAttribute(base, v);
      }
    }
  }

  // --- toolbar and status bar ---------------------------------------------------------------------

  /** The toolbar's Help link (C18): its last item while `help-href` is not empty, else none. */
  #drawHelp(): void {
    drawHelp(this.#root.querySelector('slot[name="toolbar"]') as HTMLElement, this.helpHref);
  }

  /** The toolbar's name, pack and device (C10) and the status bar (C12, R-TOOL-009.C3), then Undo and Redo. */
  #drawState(): void {
    drawStatus(this.#el, this.#session);
    this.#drawHistory();
  }

  /** The toolbar's Undo and Redo follow `canUndo` and `canRedo` (R-EDIT-007.C10); disabled in Preview mode. */
  #drawHistory(): void {
    drawHistory(this.#el.undo, this.#el.redo, this.#session, this.mode === "preview");
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mockitdown-designer": DesignerElement;
  }
}
