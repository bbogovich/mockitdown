/**
 * The inline rename field of `<mockitdown-canvas>` (R-TOOL-012.C3-C6, R-TOOL-014.C3, C14, A-WEB-5): an
 * input (part `rename-field`) replacing a mockup's or a section's label, with the refusal beside it
 * (part `rename-error`). Enter renames through `session.renameMockup` or `session.renameSection`, whose
 * refusal keeps the field open; Esc, or leaving the field with a refused name, cancels. It holds no
 * editing rule (A-WEB-5.K2): the session decides. Imports nothing from canvas.ts.
 */

import type { DesignSession } from "../design/session.js";

/** What the rename field reads from, and asks of, its canvas. */
export interface RenameHost {
  /** The canvas's shadow root, to tell whether the field has the focus. */
  root(): ShadowRoot;
  /** The canvas's session, attaching it when needed. */
  session(): DesignSession;
  /** The current session, or null. */
  current(): DesignSession | null;
  /** Give the canvas the focus again. */
  focus(): void;
}

interface Open {
  name: string;
  label: HTMLElement;
  input: HTMLInputElement;
  error: HTMLElement;
  section?: number;
  keepEmpty?: boolean;
}

export class CanvasRename {
  readonly #host: RenameHost;
  #open: Open | null = null;

  constructor(host: RenameHost) {
    this.#host = host;
  }

  /** The label the field is open on, or null. */
  get label(): HTMLElement | null {
    return this.#open?.label ?? null;
  }

  /** Whether an event's composed path passes through the open field's label. */
  covers(path: EventTarget[]): boolean {
    return this.#open !== null && path.includes(this.#open.label);
  }

  /** A mockup was renamed: the open field on it follows the name. */
  renamed(from: string, to: string): void {
    if (this.#open?.name === from) this.#open.name = to;
  }

  /**
   * Open the field on a mockup's label, or with `section` on that section's label; `keepEmpty` makes
   * an empty name keep the name instead of being refused.
   */
  open(label: HTMLElement, name: string, aria: string, section?: number, keepEmpty = false): void {
    this.close();
    const input = document.createElement("input");
    input.type = "text";
    input.className = "mkd-canvas__rename";
    input.setAttribute("part", "rename-field");
    input.setAttribute("aria-label", aria);
    input.spellcheck = false;
    input.value = name;
    input.size = Math.max(12, name.length + 2);
    const error = document.createElement("span");
    error.className = "mkd-canvas__rename-error";
    error.setAttribute("part", "rename-error");
    error.setAttribute("role", "alert");
    error.hidden = true;
    label.replaceChildren(input, error);
    const open: Open = { name, label, input, error, ...(section !== undefined ? { section } : {}), keepEmpty };
    this.#open = open;
    input.addEventListener("keydown", (k) => {
      if (k.key === "Enter") {
        k.preventDefault();
        k.stopPropagation();
        this.#commit(false);
      } else if (k.key === "Escape") {
        k.preventDefault();
        k.stopPropagation();
        this.close();
      }
    });
    input.addEventListener("input", () => {
      error.hidden = true;
      error.textContent = "";
    });
    input.addEventListener("blur", () => {
      if (this.#open === open) this.#commit(true);
    });
    input.focus();
    input.select();
  }

  /**
   * Rename to the field's text (C4-C6). A refusal is shown beside the field, which stays open (C5),
   * unless the field was left (`leaving`), which cancels.
   */
  #commit(leaving: boolean): void {
    const r = this.#open;
    if (!r) return;
    const session = (): DesignSession => this.#host.session();
    const result = r.input.value === r.name || (r.keepEmpty && r.input.value === "") ? { mockup: r.name }
      : r.section !== undefined ? session().renameSection(r.section, r.input.value)
      : session().renameMockup(r.name, r.input.value);
    if ("error" in result) {
      if (leaving) return this.close();
      r.error.textContent = result.error;
      r.error.hidden = false;
      return;
    }
    const focused = this.#host.root().activeElement === r.input;
    this.close();
    if (focused) this.#host.focus();
  }

  /** Close the field, putting the label's name back. */
  close(): void {
    const r = this.#open;
    if (!r) return;
    this.#open = null;
    const name = r.section !== undefined
      ? this.#host.current()?.sections[r.section]?.name ?? r.name
      : (r.label.parentElement as HTMLElement | null)?.dataset.mockup ?? r.name;
    r.label.textContent = name;
  }
}
