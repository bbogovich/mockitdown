/**
 * The template picker of `<mockitdown-designer>` (R-TOOL-015, A-WEB-5): the dialog "New mockup" (part
 * `template-picker`) that the Mockups tab's Add button, the Commands menu's New Mockup and
 * `designer.run("newMockup")` open over the view. It lists Blank and the templates of the active
 * mockup's pack (parts `template-list`, `template`), shows the focused one rendered read-only beside the
 * list (part `template-preview`) and adds the chosen one through `session.newMockup`.
 *
 *   ┌ New mockup ───────────────────────────┐
 *   │ Blank          │ ┌───────────────┐    │
 *   │ Sign-in form   │ │   the focused │    │
 *   │ Settings       │ │   template    │    │
 *   │ …              │ └───────────────┘    │
 *   │ the reason a file was not read        │   part template-error
 *   │                       Cancel  Create  │   parts template-cancel, template-create
 *   └───────────────────────────────────────┘
 *
 * The templates come from the designer's `templates` property, else from the patterns index that its
 * `templates-href` attribute names, read when the picker first opens. Which of them a pack is offered
 * and what options a template gives its mockup are the rules of `design/templates.ts`
 * (A-WEB-5.K2). Holds the picker's markup, style sheet and behaviour; imports nothing from designer.ts.
 */

import type { Platform } from "../core/packs/registry.js";
import type { DesignSession } from "../design/session.js";
import {
  BLANK_TEMPLATE, findTemplate, newMockupOptions, pickerTemplates, readTemplateIndex, templatePack, templatePlatform,
  type DesignTemplate, type TemplateEntry,
} from "../design/templates.js";
import { deepActive } from "./designer-commands.js";
import { DIAGNOSTICS_EVENT, MOCKUP_TAG, type MockupElement } from "./mockup.js";
import { naturalWidth, optionAttributes } from "./rendering.js";

/** Typed characters within this many milliseconds of each other form one search (C5). */
const TYPEAHEAD_MS = 600;
/** The focus rests on a template this long before its preview is drawn, so that a held arrow key draws none on the way. */
const PREVIEW_MS = 90;
/** The picker's greatest size, the space it keeps to the designer's edges, and the width below which its list is above the preview. */
const WIDTH = 860;
const HEIGHT = 600;
const MARGIN = 8;
const NARROW = 560;

/** The picker's part of the designer's style sheet. */
export const TEMPLATES_CSS = `.mkd-templates__backdrop{position:absolute;inset:0;z-index:20;background:var(--mkd-designer-backdrop,rgba(20,22,30,.28))}
.mkd-templates{position:absolute;z-index:21;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:12px;outline:none;background:var(--mkd-designer-background,#fff);border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.28);user-select:none;-webkit-user-select:none}
.mkd-templates[hidden],.mkd-templates__backdrop[hidden],.mkd-templates__error[hidden]{display:none}
.mkd-templates__title{flex:none;margin:0;font:600 14px/1.4 system-ui,sans-serif}
.mkd-templates__body{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,17rem) minmax(0,1fr);gap:10px}
.mkd-templates[data-narrow] .mkd-templates__body{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) minmax(0,1fr)}
.mkd-templates__list{min-height:0;overflow:hidden auto;box-sizing:border-box;padding:4px;border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:6px}
.mkd-templates__option{padding:4px 8px;border-radius:5px;cursor:default;outline:none;overflow-wrap:anywhere}
.mkd-templates__option:hover{background:var(--mkd-designer-menu-focus-background,#e2e4ea)}
.mkd-templates__option[aria-selected="true"]{background:var(--mkd-outline-selected-background,rgba(255,138,0,.22))}
.mkd-templates__option:focus{box-shadow:inset 0 0 0 2px var(--mkd-selection-color,#ff8a00)}
.mkd-templates__preview{position:relative;min-height:0;min-width:0;overflow:hidden;border-radius:6px;background:var(--mkd-designer-canvas-background,#f0f1f4)}
.mkd-templates__stage{position:absolute;left:0;top:0;width:max-content;transform-origin:0 0;pointer-events:none}
.mkd-templates__error{flex:none;margin:0;font-size:12px;color:var(--mkd-designer-error-color,#d12f2f);overflow-wrap:anywhere;user-select:text;-webkit-user-select:text}
.mkd-templates__actions{flex:none;display:flex;justify-content:flex-end;gap:8px}
.mkd-templates__actions button{font:inherit;color:inherit;background:none;border:1px solid var(--mkd-designer-border,#d0d0d7);border-radius:5px;padding:3px 14px;cursor:pointer}
.mkd-templates__actions button:hover,.mkd-templates__actions .mkd-templates__create{background:var(--mkd-designer-pressed-background,#e2e4ea)}
.mkd-templates__actions .mkd-templates__create{font-weight:600}
.mkd-templates__actions button:focus-visible{outline:2px solid var(--mkd-selection-color,#ff8a00);outline-offset:1px}`;

/** The picker's markup: the backdrop, and beside it (not around it) the dialog, so that a press begun in the dialog is no click on the backdrop. */
export const TEMPLATES_HTML = `<div class="mkd-templates__backdrop" part="template-backdrop" hidden></div>`
  + `<div class="mkd-templates" part="template-picker" role="dialog" aria-modal="true" aria-labelledby="mkd-templates-title" tabindex="-1" hidden>`
  + `<h2 class="mkd-templates__title" id="mkd-templates-title">New mockup</h2>`
  + `<div class="mkd-templates__body">`
  + `<div class="mkd-templates__list" part="template-list" role="listbox" aria-label="Templates"></div>`
  + `<div class="mkd-templates__preview" inert><div class="mkd-templates__stage"></div></div></div>`
  + `<p class="mkd-templates__error" part="template-error" role="alert" hidden></p>`
  + `<div class="mkd-templates__actions">`
  + `<button type="button" class="mkd-templates__cancel" part="template-cancel">Cancel</button>`
  + `<button type="button" class="mkd-templates__create" part="template-create">Create</button></div></div>`;

/** What the picker reads from its designer. */
export interface TemplatesHost {
  /** The designer element. */
  element(): HTMLElement;
  /** The designer's shadow root, holding the picker. */
  root(): ShadowRoot;
  /** What the picker is centred over: the centre column with the view. */
  centre(): HTMLElement;
  /** The canvas, which takes the focus when what had it before is gone. */
  canvas(): HTMLElement;
  /** The designer's current session. */
  session(): DesignSession;
  /** Whether the designer is in Preview mode. */
  previewing(): boolean;
}

export class DesignerTemplates {
  readonly #host: TemplatesHost;
  readonly #picker: HTMLElement;
  readonly #backdrop: HTMLElement;
  readonly #list: HTMLElement;
  readonly #pane: HTMLElement;
  readonly #stage: HTMLElement;
  readonly #error: HTMLElement;
  /** The host's own templates (C2), offered instead of the index. */
  #own: DesignTemplate[] | null = null;
  /** The index once read, and while it is being read. */
  #entries: TemplateEntry[] | null = null;
  #reading: Promise<TemplateEntry[]> | null = null;
  /** The address of the index {@link #entries} were read from, which their files are resolved against. */
  #base = "";
  /** The template files read, by address. */
  readonly #texts = new Map<string, Promise<string>>();
  /** The open picker's list, its pack and the focused template. */
  #offered: DesignTemplate[] = [];
  #pack = "base";
  /** The platform of the pack the active mockup is on when the picker opens; new mockups join it. */
  #platform: Platform | null = null;
  #at = 0;
  /** Why the index was not read (shown while the picker is open). */
  #indexError = "";
  /** Counts openings, closings and focused templates: what was awaited for an older one is dropped. */
  #opening = 0;
  #previewing = 0;
  #choosing = false;
  #timer: ReturnType<typeof setTimeout> | undefined;
  #returnFocus: HTMLElement | null = null;
  #typed = "";
  #typedAt = 0;
  readonly #resize: ResizeObserver | null;
  readonly #outside = (e: Event): void => {
    if (!e.composedPath().includes(this.#host.element())) this.close(true);
  };

  constructor(host: TemplatesHost) {
    this.#host = host;
    const q = (cls: string): HTMLElement => host.root().querySelector(`.mkd-templates${cls}`) as HTMLElement;
    this.#picker = q("");
    this.#backdrop = q("__backdrop");
    this.#list = q("__list");
    this.#pane = q("__preview");
    this.#stage = q("__stage");
    this.#error = q("__error");
    this.#resize = typeof ResizeObserver === "function" ? new ResizeObserver(() => this.#place()) : null;
    this.#backdrop.addEventListener("click", () => this.close(true));
    q("__cancel").addEventListener("click", () => this.close(true));
    q("__create").addEventListener("click", () => void this.#choose());
    this.#picker.addEventListener("keydown", (e) => this.#onKey(e));
    this.#list.addEventListener("focusin", (e) => {
      const k = this.#options().indexOf(e.target as HTMLElement);
      if (k >= 0) this.#focused(k);
    });
    this.#list.addEventListener("dblclick", (e) => {
      if ((e.target as Element).closest?.("[role=option]")) void this.#choose();
    });
    // A template's own diagnostics are not the design's: they stay in the picker.
    this.#stage.addEventListener(DIAGNOSTICS_EVENT, (e) => e.stopPropagation());
  }

  /** Whether the picker is open. */
  get isOpen(): boolean {
    return !this.#picker.hidden;
  }

  /** The host's templates (C2); null offers those of the index. */
  get templates(): DesignTemplate[] | null {
    return this.#own;
  }

  set templates(value: readonly DesignTemplate[] | null | undefined) {
    this.#own = Array.isArray(value) ? [...value] : null;
    this.close(true);
  }

  /** `templates-href` changed: its index is read at the next opening. */
  forget(): void {
    this.close(true);
    this.#entries = null;
    this.#reading = null;
  }

  /**
   * Open the picker (C4) with Blank focused: the templates read already at once, else as soon as the
   * index is read. Refused in Preview mode; nothing more when it is open.
   */
  open(): { picker: true } | { error: string } {
    const host = this.#host;
    if (host.previewing()) return { error: "a mockup cannot be added in Preview mode" };
    if (this.isOpen) return { picker: true };
    const session = host.session();
    const opening = ++this.#opening;
    this.#returnFocus = deepActive();
    this.#pack = templatePack(session.document, session.active);
    this.#platform = templatePlatform(session, session.active);
    this.#indexError = "";
    this.#typed = "";
    this.#draw(this.#own ? [BLANK_TEMPLATE, ...this.#own] : pickerTemplates(this.#entries ?? [], this.#pack, this.#platform));
    this.#showError("");
    this.#backdrop.hidden = false;
    this.#picker.hidden = false;
    this.#place();
    for (const el of [host.element(), this.#stage]) this.#resize?.observe(el);
    globalThis.addEventListener?.("pointerdown", this.#outside, true);
    this.#focus(0);
    const href = host.element().getAttribute("templates-href");
    if (!this.#own && !this.#entries && href) void this.#read(href, opening);
    return { picker: true };
  }

  /** Close the picker, nothing added (C5); `refocus` gives the focus back to where it was. */
  close(refocus: boolean): void {
    if (!this.isOpen) return;
    this.#opening++;
    this.#previewing++;
    clearTimeout(this.#timer);
    const back = this.#returnFocus;
    this.#returnFocus = null;
    // The focus moves first, so that hiding the focused template does not drop it to the page.
    if (refocus) (back && !back.isConnected ? this.#host.canvas() : back)?.focus({ preventScroll: true });
    this.#resize?.disconnect();
    globalThis.removeEventListener?.("pointerdown", this.#outside, true);
    this.#picker.hidden = true;
    this.#backdrop.hidden = true;
    this.#stage.replaceChildren();
  }

  // --- reading ------------------------------------------------------------------------------------

  /** Read the index (C2) for the opening that asked for it, adding its templates below Blank, or show why not. */
  async #read(href: string, opening: number): Promise<void> {
    this.#list.setAttribute("aria-busy", "true");
    let reason = "";
    const reading = (this.#reading ??= (async () => {
      const url = new URL(href, document.baseURI).href;
      const entries = readTemplateIndex(await readText(url));
      this.#base = url;
      return entries;
    })());
    try {
      const entries = await reading;
      if (reading === this.#reading) this.#entries = entries;
    } catch (e) {
      // Not kept: the next opening tries again.
      if (reading === this.#reading) this.#reading = null;
      reason = `The templates could not be read from ${href}: ${messageOf(e)}.`;
    }
    this.#list.removeAttribute("aria-busy");
    if (opening !== this.#opening) return;
    if (reason) {
      this.#indexError = reason;
      this.#showError("");
    } else this.#draw(pickerTemplates(this.#entries ?? [], this.#pack, this.#platform));
  }

  /** A template's code (C6): its own, else its file's text, read once (again after a failure). */
  #codeOf(template: DesignTemplate): Promise<string> {
    if (typeof template.code === "string") return Promise.resolve(template.code);
    let url: string;
    try {
      url = new URL(template.file ?? "", this.#base).href;
    } catch (e) {
      return Promise.reject(e);
    }
    let text = this.#texts.get(url);
    if (!text) {
      text = readText(url);
      this.#texts.set(url, text);
      text.catch(() => this.#texts.delete(url));
    }
    return text;
  }

  // --- the list -----------------------------------------------------------------------------------

  #options(): HTMLElement[] {
    return [...this.#list.children] as HTMLElement[];
  }

  /**
   * Draw the list; in the open picker the options below Blank are added to it, which stays in place and
   * keeps the focus when the index arrives.
   */
  #draw(offered: DesignTemplate[]): void {
    if (!this.isOpen) this.#list.replaceChildren();
    this.#offered = offered;
    this.#list.append(...offered.slice(this.#list.childElementCount).map((t) => {
      const option = document.createElement("div");
      option.className = "mkd-templates__option";
      option.setAttribute("role", "option");
      option.setAttribute("part", "template");
      option.setAttribute("aria-selected", "false");
      option.dataset.template = t.id;
      option.tabIndex = -1;
      option.textContent = t.title;
      return option;
    }));
  }

  /** Give the focus to option `k`, wrapping at both ends. */
  #focus(k: number): void {
    const options = this.#options();
    options[(k + options.length) % options.length]?.focus();
  }

  /** Option `k` has the focus: it is the selected one, and its preview follows. */
  #focused(k: number): void {
    const again = k === this.#at && this.#options()[k]?.getAttribute("aria-selected") === "true";
    this.#at = k;
    this.#options().forEach((o, i) => {
      o.setAttribute("aria-selected", String(i === k));
      o.tabIndex = i === k ? 0 : -1;
    });
    if (again) return;
    this.#showError("");
    this.#previewing++;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => void this.#preview(), PREVIEW_MS);
  }

  /** Show why a template's file was not read, else why the index was not, else nothing. */
  #showError(reason: string): void {
    const text = reason || this.#indexError;
    this.#error.textContent = text;
    this.#error.hidden = !text;
  }

  // --- keys ---------------------------------------------------------------------------------------

  /** The picker's keys (C5); none of them reaches the designer, whose commands wait while it is open. */
  #onKey(e: KeyboardEvent): void {
    e.stopPropagation();
    const active = this.#host.root().activeElement as HTMLElement | null;
    if (e.key === "Escape") {
      e.preventDefault();
      this.close(true);
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const stops: (Element | null | undefined)[] = [this.#options()[this.#at], ...this.#picker.querySelectorAll<HTMLElement>("button")];
      const at = stops.indexOf(active);
      (stops[(at + (e.shiftKey ? (at < 0 ? 0 : -1) : 1) + stops.length) % stops.length] as HTMLElement | null | undefined)?.focus();
      return;
    }
    if (active?.localName === "button" || e.altKey || e.ctrlKey || e.metaKey) return;
    switch (e.key) {
      case "ArrowDown": this.#focus(this.#at + 1); break;
      case "ArrowUp": this.#focus(this.#at - 1); break;
      case "Home": this.#focus(0); break;
      case "End": this.#focus(-1); break;
      case "Enter":
        if (!e.repeat) void this.#choose();
        break;
      default:
        if (e.key.length !== 1) return;
        this.#type(e.key);
    }
    e.preventDefault();
  }

  /** Typed characters move the focus to the title they find; a space only goes on with a search. */
  #type(key: string): void {
    const now = Date.now();
    const going = this.#typed !== "" && now - this.#typedAt <= TYPEAHEAD_MS;
    if (key === " " && !going) return;
    this.#typed = going ? this.#typed + key : key;
    this.#typedAt = now;
    const found = findTemplate(this.#offered.map((t) => t.title), this.#typed, going ? this.#at : this.#at + 1);
    if (found >= 0) this.#focus(found);
  }

  // --- choosing -----------------------------------------------------------------------------------

  /**
   * Add a mockup from the focused template (C6): its code read, then one `session.newMockup`, the picker
   * closing; while its code cannot be read (or the session refuses it) the picker stays open with the reason.
   */
  async #choose(): Promise<void> {
    const template = this.#offered[this.#at];
    if (!template || this.#choosing) return;
    const opening = this.#opening;
    this.#choosing = true;
    let reason = "";
    try {
      const code = await this.#codeOf(template);
      if (opening !== this.#opening) return;
      const session = this.#host.session();
      const added = session.newMockup(code, newMockupOptions(session.document, this.#pack, template, this.#platform, code));
      if ("error" in added) reason = added.error;
    } catch (e) {
      reason = unread(template, e);
    } finally {
      this.#choosing = false;
    }
    if (opening !== this.#opening) return;
    if (reason) this.#showError(reason);
    else this.close(true);
  }

  // --- the preview --------------------------------------------------------------------------------

  /** Render the focused template read-only beside the list (C5), as its mockup will look on the canvas. */
  async #preview(): Promise<void> {
    const template = this.#offered[this.#at];
    const ticket = this.#previewing;
    if (!template) return;
    const { document: design } = this.#host.session();
    let code: string;
    try {
      code = await this.#codeOf(template);
    } catch (e) {
      if (ticket !== this.#previewing) return;
      this.#stage.replaceChildren();
      this.#showError(unread(template, e));
      return;
    }
    if (ticket !== this.#previewing) return;
    // A new element each time: the one shown stays until the next is rendered and fitted.
    const mockup = document.createElement(MOCKUP_TAG) as MockupElement;
    mockup.setAttribute("part", "template-preview");
    const options = { ...(design.defaults ?? {}), ...newMockupOptions(design, this.#pack, template, this.#platform, code) };
    for (const [name, value] of optionAttributes({ pack: this.#pack, ...options })) mockup.setAttribute(name, value);
    for (const base of ["import-base", "asset-base"]) {
      const value = this.#host.element().getAttribute(base);
      if (value !== null) mockup.setAttribute(base, value);
    }
    mockup.code = code;
    this.#stage.replaceChildren(mockup);
    await mockup.rendered;
    if (ticket === this.#previewing) this.#fit();
  }

  /** Scale the preview down to its pane, whole and centred. */
  #fit(): void {
    const mockup = this.#stage.firstElementChild;
    const width = naturalWidth(mockup?.shadowRoot ?? null);
    const stage = this.#stage;
    stage.style.width = width ? `${Math.ceil(width)}px` : "max-content";
    const [w, h] = [stage.offsetWidth, stage.offsetHeight];
    const [pw, ph] = [this.#pane.clientWidth - 2 * MARGIN, this.#pane.clientHeight - 2 * MARGIN];
    if (!w || !h || pw <= 0 || ph <= 0) return;
    const scale = Math.min(1, pw / w, ph / h);
    stage.style.transform = `translate(${MARGIN + (pw - w * scale) / 2}px, ${MARGIN + (ph - h * scale) / 2}px) scale(${scale})`;
  }

  /** Centre the picker over the view, inside the designer (C4), and fit the preview in it. */
  #place(): void {
    const host = this.#host.element().getBoundingClientRect();
    const centre = this.#host.centre().getBoundingClientRect();
    const w = Math.min(WIDTH, host.width - 2 * MARGIN);
    const h = Math.min(HEIGHT, host.height - 2 * MARGIN);
    const within = (at: number, size: number, all: number): number => Math.max(MARGIN, Math.min(at, all - MARGIN - size));
    const style = this.#picker.style;
    style.width = `${w}px`;
    style.height = `${h}px`;
    style.left = `${within(centre.left + centre.width / 2 - host.left - w / 2, w, host.width)}px`;
    style.top = `${within(centre.top + centre.height / 2 - host.top - h / 2, h, host.height)}px`;
    this.#picker.toggleAttribute("data-narrow", w < NARROW);
    this.#fit();
  }
}

/** A file's text; an `Error` saying why when it cannot be read. */
async function readText(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

const messageOf = (e: unknown): string => (e instanceof Error ? e.message : String(e));
const unread = (template: DesignTemplate, e: unknown): string => `${template.title}: ${template.file ?? "its code"} could not be read: ${messageOf(e)}.`;
