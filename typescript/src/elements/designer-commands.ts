/**
 * The commands menu of `<mockitdown-designer>` (R-TOOL-003.C19-C22, R-EDIT-009.C8, F-22.C8, A-WEB-5):
 * one menu (part `command-menu`, `role="menu"`) listing every entry of `session.commands` with its
 * shortcut and enabled state, opened by the toolbar's Commands button (part `commands`) and by a
 * right-click, Shift+F10 or the ContextMenu key in the canvas or the outline; and the inline prompt
 * (part `command-prompt`) that asks Wrap in Stack, Convert To… and Extract Component… for their name,
 * filled from `session.commandChoices`. The menu and the prompt hold no editing rule (A-WEB-5.K2): the
 * entries, their state and the choices come from the session, and every run goes to `session.run`, to
 * the designer's own paste, copy and cut, or to `designer.run` for New Section and New Mockup (which opens
 * the template picker, designer-templates.ts). Imports nothing from designer.ts.
 *
 *   ┌ Commands ─────────────┐
 *   │ Delete         Delete │   selection commands
 *   │ Duplicate      ⌘+D    │
 *   │ …                     │
 *   ├───────────────────────┤
 *   │ New Mockup            │   mockup commands
 *   ├───────────────────────┤
 *   │ New Section           │   section commands
 *   ├───────────────────────┤
 *   │ Undo           ⌘+Z    │   history
 *   └───────────────────────┘
 */

import type { CommandArgs, DesignCommand, DesignSession } from "../design/session.js";
import { CANVAS_TAG } from "./canvas.js";
import { EDITOR_TAG } from "./editor.js";
import { OUTLINE_TAG } from "./outline.js";

/** The commands that ask for their `{name}` in the inline prompt (C22), with the prompt's label. */
export const PROMPTED_COMMANDS: Readonly<Record<string, string>> = {
  wrap: "Wrap in",
  convert: "Convert to",
  extractComponent: "Component name",
};

/** The menu's groups (C19), a separator between each: selection, mockups, sections, history. */
const GROUP: Readonly<Record<string, number>> = {
  newMockup: 1, duplicateMockup: 1, deleteMockup: 1, newSection: 2, deleteSection: 2, undo: 3, redo: 3,
};

/** The components a right-click or the menu key opens the menu in (C20). */
const MENU_TAGS = new Set([CANVAS_TAG, EDITOR_TAG, OUTLINE_TAG]);

/** The id of the prompt's suggestions (a `datalist` in the designer's shadow root). */
const CHOICES_ID = "mkd-designer-command-choices";

/** Whether the platform is macOS (or iOS), where `Mod` is shown as ⌘. */
export function isMac(): boolean {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform ?? "");
}

/**
 * A command's shortcut as the menu shows it (C19): `Mod` as ⌘ on macOS and Ctrl elsewhere, the arrow
 * keys as ↑ and ↓; `""` for none.
 */
export function shortcutText(shortcut: string | null, mac: boolean): string {
  if (shortcut === null) return "";
  return shortcut.replace("Mod", mac ? "⌘" : "Ctrl").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}

/** What the menu reads from, and asks of, its designer. */
export interface CommandsHost {
  /** The designer element. */
  element(): HTMLElement;
  /** The designer's shadow root, holding the menu and the prompt. */
  root(): ShadowRoot;
  /** The designer's current session. */
  session(): DesignSession;
  /** Whether the designer is in Preview mode. */
  previewing(): boolean;
  /** Run a command as `designer.run` does (New Section opens the inline name field, New Mockup the template picker). */
  run(command: string, args?: CommandArgs): object;
  /** The designer's own copy, cut and paste, with its last copy and the clipboard (R-EDIT-008.C3, C14). */
  copy(): void;
  cut(): void;
  paste(): void;
}

export class DesignerCommands {
  readonly #host: CommandsHost;
  readonly #button: HTMLButtonElement;
  readonly #menu: HTMLElement;
  /** The open prompt, else null. */
  #prompt: HTMLElement | null = null;
  /** Where the focus was before the menu opened, given back when it closes (C21). */
  #returnFocus: HTMLElement | null = null;
  /** The menu's position (viewport coordinates), kept for the prompt shown in its place. */
  #at = { x: 0, y: 0 };
  /** When the keyboard last opened the menu, so that the `contextmenu` the key also fires is only suppressed. */
  #keyboardAt = -Infinity;
  readonly #outside = (e: Event): void => {
    const path = e.composedPath();
    if (path.includes(this.#menu) || (this.#prompt && path.includes(this.#prompt)) || path.includes(this.#button)) return;
    this.close(true);
  };

  constructor(host: CommandsHost, button: HTMLButtonElement, menu: HTMLElement) {
    this.#host = host;
    this.#button = button;
    this.#menu = menu;
    button.addEventListener("click", () => {
      if (this.isOpen) {
        this.close(true);
        return;
      }
      const r = button.getBoundingClientRect();
      this.open(r.left, r.bottom, button);
    });
    menu.addEventListener("keydown", (e) => this.#onMenuKey(e));
    menu.addEventListener("click", (e) => {
      const item = (e.target as Element).closest?.("[role=menuitem]") as HTMLElement | null;
      if (item) this.#activate(item);
    });
    menu.addEventListener("focusout", (e) => this.#onFocusOut(e));
  }

  /** Whether the menu or its prompt is open. */
  get isOpen(): boolean {
    return !this.#menu.hidden || this.#prompt !== null;
  }

  /**
   * Open the menu at `(x, y)` in viewport coordinates (C19, C20): its entries drawn afresh from
   * `session.commands`, the focus on the first enabled one, `returnFocus` taking the focus back when it
   * closes.
   */
  open(x: number, y: number, returnFocus: HTMLElement | null): void {
    if (this.#host.previewing()) return;
    this.#removePrompt();
    this.#returnFocus = returnFocus;
    this.#at = { x, y };
    this.#draw(this.#host.session().commands);
    this.#menu.hidden = false;
    this.#place(this.#menu);
    this.#button.setAttribute("aria-expanded", "true");
    globalThis.addEventListener?.("pointerdown", this.#outside, true);
    this.#items()[0]?.focus({ preventScroll: true });
    if (!this.#items().length) this.#menu.focus({ preventScroll: true });
  }

  /** Close the menu and its prompt (C21); `refocus` gives the focus back to where it was. */
  close(refocus: boolean): void {
    if (!this.isOpen) return;
    const back = this.#returnFocus;
    this.#returnFocus = null;
    // The focus moves first, so that hiding the focused entry does not drop it to the page.
    if (refocus && back?.isConnected) back.focus({ preventScroll: true });
    this.#menu.hidden = true;
    this.#removePrompt();
    this.#button.setAttribute("aria-expanded", "false");
    globalThis.removeEventListener?.("pointerdown", this.#outside, true);
  }

  /**
   * A right-click in the canvas or the outline (C20), outside Preview mode and outside a text field:
   * the node under the pointer selected when it is not already, and the menu opened at the pointer
   * instead of the browser's.
   */
  onContextMenu(e: MouseEvent): void {
    if (performance.now() - this.#keyboardAt < 500) {
      e.preventDefault();
      return;
    }
    const path = e.composedPath();
    if (!this.#inTools(path)) return;
    e.preventDefault();
    this.#selectUnder(path);
    this.open(e.clientX, e.clientY, deepActive());
  }

  /**
   * Shift+F10 or the ContextMenu key in the canvas or the outline (C20): the menu at the first selected
   * node. Returns whether it handled the key.
   */
  onKey(e: KeyboardEvent): boolean {
    const menuKey = e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey);
    if (!menuKey || e.defaultPrevented) return false;
    const path = e.composedPath();
    if (!this.#inTools(path)) return false;
    e.preventDefault();
    this.#keyboardAt = performance.now();
    const at = this.#selectionPoint(path);
    this.open(at.x, at.y, deepActive());
    return true;
  }

  // --- drawing ------------------------------------------------------------------------------------

  #draw(commands: readonly DesignCommand[]): void {
    const mac = isMac();
    const parts: HTMLElement[] = [];
    let group = -1;
    for (const c of commands) {
      const g = GROUP[c.name] ?? 0;
      if (group >= 0 && g !== group) {
        const sep = document.createElement("div");
        sep.setAttribute("role", "separator");
        sep.setAttribute("part", "command-separator");
        sep.className = "mkd-designer__menu-separator";
        parts.push(sep);
      }
      group = g;
      const item = document.createElement("div");
      item.setAttribute("role", "menuitem");
      item.setAttribute("part", "command-item");
      item.className = "mkd-designer__menu-item";
      item.tabIndex = -1;
      item.dataset.command = c.name;
      if (!c.enabled) item.setAttribute("aria-disabled", "true");
      const label = document.createElement("span");
      label.setAttribute("part", "command-label");
      label.textContent = c.label;
      item.append(label);
      const keys = shortcutText(c.shortcut, mac);
      if (keys) {
        const k = document.createElement("span");
        k.setAttribute("part", "command-shortcut");
        k.className = "mkd-designer__menu-shortcut";
        k.textContent = keys;
        item.setAttribute("aria-keyshortcuts", c.shortcut!.replace("Mod", mac ? "Meta" : "Control"));
        item.append(k);
      }
      parts.push(item);
    }
    this.#menu.replaceChildren(...parts);
  }

  /**
   * Place a popup at the menu's point: its top-left corner there, moved left and above the point when
   * it would leave the window, and no larger than the window.
   */
  #place(el: HTMLElement): void {
    const host = this.#host.element().getBoundingClientRect();
    const vw = globalThis.innerWidth || host.right;
    const vh = globalThis.innerHeight || host.bottom;
    el.style.maxHeight = `${Math.max(120, vh - 8)}px`;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    let { x, y } = this.#at;
    if (x + w > vw - 4) x = Math.max(4, vw - 4 - w);
    if (y + h > vh - 4) y = y - h >= 4 ? y - h : Math.max(4, vh - 4 - h);
    el.style.left = `${x - host.left}px`;
    el.style.top = `${y - host.top}px`;
  }

  #items(): HTMLElement[] {
    return [...this.#menu.querySelectorAll<HTMLElement>("[role=menuitem]:not([aria-disabled=true])")];
  }

  // --- keys and running ---------------------------------------------------------------------------

  /** Up and Down (wrapping), Home and End among the enabled entries; Enter and Space run; Esc and Tab close (C21). */
  #onMenuKey(e: KeyboardEvent): void {
    const items = this.#items();
    const current = items.indexOf(this.#host.root().activeElement as HTMLElement);
    const go = (i: number): void => {
      items[(i + items.length) % items.length]?.focus({ preventScroll: true });
    };
    switch (e.key) {
      case "ArrowDown": go(current + 1); break;
      case "ArrowUp": go(current < 0 ? -1 : current - 1); break;
      case "Home": go(0); break;
      case "End": go(-1); break;
      case "Enter":
      case " ": {
        const item = (this.#host.root().activeElement as HTMLElement | null)?.closest?.("[role=menuitem]") as HTMLElement | null;
        if (item) this.#activate(item);
        break;
      }
      case "Escape":
      case "Tab":
        this.close(true);
        break;
      default:
        return;
    }
    e.preventDefault();
    e.stopPropagation();
  }

  /**
   * Run an entry (C21, C22): nothing while it is disabled; the prompt for wrap, convert and extract
   * component; otherwise the menu closes, the focus goes back, and the command runs.
   */
  #activate(item: HTMLElement): void {
    if (item.getAttribute("aria-disabled") === "true") return;
    const name = item.dataset.command ?? "";
    if (name in PROMPTED_COMMANDS) {
      this.#showPrompt(name);
      return;
    }
    this.close(true);
    const host = this.#host;
    if (name === "paste") host.paste();
    else if (name === "copy") host.copy();
    else if (name === "cut") host.cut();
    else host.run(name);
  }

  // --- the prompt ---------------------------------------------------------------------------------

  /**
   * The inline prompt (C22) in place of the menu: a field prefilled and suggesting what
   * `session.commandChoices` gives, Enter running the command (a refusal shown beside the field, the
   * prompt kept), Esc cancelling.
   */
  #showPrompt(command: string): void {
    const { value, choices } = this.#host.session().commandChoices(command);
    const prompt = document.createElement("div");
    prompt.className = "mkd-designer__prompt";
    prompt.setAttribute("part", "command-prompt");
    prompt.setAttribute("role", "dialog");
    const title = PROMPTED_COMMANDS[command]!;
    prompt.setAttribute("aria-label", title);
    const label = document.createElement("label");
    const caption = document.createElement("span");
    caption.textContent = title;
    const input = document.createElement("input");
    input.type = "text";
    input.setAttribute("part", "command-field");
    input.setAttribute("list", CHOICES_ID);
    input.autocomplete = "off";
    input.spellcheck = false;
    input.value = value;
    label.append(caption, input);
    const list = document.createElement("datalist");
    list.id = CHOICES_ID;
    for (const c of choices) {
      const o = document.createElement("option");
      o.value = c;
      list.append(o);
    }
    const error = document.createElement("span");
    error.className = "mkd-designer__prompt-error";
    error.setAttribute("part", "command-error");
    error.setAttribute("role", "alert");
    error.hidden = true;
    prompt.append(label, list, error);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const r = this.#host.run(command, { name: input.value.trim() });
        if ("error" in r) {
          error.textContent = String((r as { error: unknown }).error);
          error.hidden = false;
        } else this.close(true);
      } else if (e.key === "Escape") this.close(true);
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
    input.addEventListener("input", () => {
      error.hidden = true;
    });
    prompt.addEventListener("focusout", (e) => this.#onFocusOut(e));
    this.#menu.after(prompt);
    this.#prompt = prompt;
    this.#place(prompt);
    // The field takes the focus before the menu hides, so that the focus never leaves the designer.
    input.focus({ preventScroll: true });
    input.select();
    this.#menu.hidden = true;
  }

  #removePrompt(): void {
    this.#prompt?.remove();
    this.#prompt = null;
  }

  /** The focus leaving the designer closes the menu (C21), leaving the focus where it went. */
  #onFocusOut(e: FocusEvent): void {
    const to = e.relatedTarget as Node | null;
    const host = this.#host;
    if (to && (host.root().contains(to) || host.element().contains(to))) return;
    this.close(false);
  }

  // --- where the menu opens -----------------------------------------------------------------------

  /** Whether an event's path is in the session's canvas or outline, outside Preview mode and outside a text field. */
  #inTools(path: EventTarget[]): boolean {
    const host = this.#host;
    if (host.previewing()) return false;
    const first = path[0];
    if (first instanceof HTMLElement && (first.isContentEditable || first.localName === "input" || first.localName === "textarea" || first.localName === "select")) return false;
    const session = host.session();
    return path.some((t) => t instanceof Element && MENU_TAGS.has(t.localName) && (t as unknown as { session?: unknown }).session === session);
  }

  /**
   * Select the node under a right-click (C20) when it is not selected already: an element of the
   * editor, mapped through `session.nodeFor`; a row of the outline; or, on another mockup's frame, that
   * mockup made active.
   */
  #selectUnder(path: EventTarget[]): void {
    const session = this.#host.session();
    let node: string | null = null;
    const editor = path.find((t): t is HTMLElement => t instanceof HTMLElement && t.localName === EDITOR_TAG);
    const outline = path.find((t): t is HTMLElement => t instanceof HTMLElement && t.localName === OUTLINE_TAG);
    if (editor) {
      const mockup = (editor as unknown as { mockup?: string | null }).mockup ?? null;
      const marked = path.slice(0, path.indexOf(editor)).find((t): t is Element => t instanceof Element
        && (t.hasAttribute("data-mkd-derived") || t.hasAttribute("data-mkd-node")));
      if (mockup !== null && marked) {
        if (session.active !== mockup) session.setActive(mockup);
        node = session.nodeFor(mockup, marked.getAttribute("data-mkd-derived") ?? marked.getAttribute("data-mkd-node")!);
      }
    } else if (outline) {
      const row = path.find((t): t is HTMLElement => t instanceof HTMLElement && t.getAttribute("role") === "treeitem");
      const rows = (outline as unknown as { rows?: readonly { key: string; node: string | null }[] }).rows ?? [];
      node = row ? rows.find((r) => r.key === row.dataset.key)?.node ?? null : null;
    } else {
      const frame = path.find((t): t is HTMLElement => t instanceof HTMLElement && t.classList.contains("mkd-canvas__frame"));
      const name = frame?.dataset.mockup;
      if (name !== undefined && !frame!.hasAttribute("data-active") && session.mockup(name)) session.setActive(name);
    }
    if (node !== null && !session.selection.includes(node)) session.select([node]);
  }

  /**
   * Where the keyboard opens the menu (C20): below the first selected node — its row in the outline,
   * its selection outline on the canvas — else the component's top-left corner.
   */
  #selectionPoint(path: EventTarget[]): { x: number; y: number } {
    const outline = path.find((t): t is HTMLElement => t instanceof HTMLElement && t.localName === OUTLINE_TAG);
    const canvas = path.find((t): t is HTMLElement => t instanceof HTMLElement && t.localName === CANVAS_TAG);
    const editor = (canvas ?? path.find((t): t is HTMLElement => t instanceof HTMLElement && t.localName === EDITOR_TAG)) as HTMLElement | undefined;
    let target: Element | null | undefined = null;
    if (outline) target = outline.shadowRoot?.querySelector('[role="treeitem"][aria-selected="true"]');
    else if (editor) {
      const ed = editor.localName === EDITOR_TAG ? editor : editor.querySelector(EDITOR_TAG) ?? this.#host.root().querySelector(EDITOR_TAG);
      target = ed?.shadowRoot?.querySelector('[part~="selection"]');
    }
    const box = (target ?? outline ?? editor ?? this.#host.element()).getBoundingClientRect();
    return target ? { x: box.left + 8, y: box.bottom } : { x: box.left + 8, y: box.top + 8 };
  }
}

/** The element that has the focus, inside the shadow roots it is in. */
export function deepActive(): HTMLElement | null {
  let a: Element | null = typeof document === "undefined" ? null : document.activeElement;
  while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
  return a instanceof HTMLElement ? a : null;
}
