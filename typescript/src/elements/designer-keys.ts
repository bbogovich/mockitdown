/**
 * The keyboard of `<mockitdown-designer>` (R-TOOL-003.C11, R-EDIT-007.C10, R-EDIT-008.C9,
 * R-EDIT-009.C9, R-TOOL-010.C4, A-WEB-5): the designer's keys forwarded to its session, and the
 * clipboard for cut, copy and paste (R-EDIT-008.C3, C5). Every change goes to the session the
 * {@link KeysHost} names (A-WEB-5.K2). Imports nothing from designer.ts.
 */

import { WRAP_DEFAULT, type DesignSession } from "../design/session.js";
import { CANVAS_TAG } from "./canvas.js";
import { EDITOR_TAG } from "./editor.js";
import { OUTLINE_TAG } from "./outline.js";

/** The components whose focus makes Delete and Backspace delete the selection (C11). */
const COMPONENT_TAGS = new Set([EDITOR_TAG, OUTLINE_TAG, CANVAS_TAG]);

/** What the keys read from, and ask of, their designer. */
export interface KeysHost {
  /** The designer's current session. */
  session(): DesignSession;
  /** Whether the designer is in Preview mode. */
  previewing(): boolean;
  /** Whether the diagnostics list is open. */
  diagnosticsOpen(): boolean;
  /** The diagnostics list's container (part `problems`). */
  problems(): HTMLElement;
  /** Close the diagnostics list; `refocus` moves the focus to the status bar's diagnostic count. */
  closeDiagnostics(refocus: boolean): void;
  /** Undo or redo one step, as the toolbar's buttons do. */
  history(which: "undo" | "redo"): void;
}

export class DesignerKeys {
  readonly #host: KeysHost;
  /** The text the designer copied or cut last (R-EDIT-008.C3), pasted when the clipboard cannot be read. */
  #copied = "";

  constructor(host: KeysHost) {
    this.#host = host;
  }

  /**
   * Delete or Backspace with the focus in the outline or the view deletes the selection (C11);
   * Cmd/Ctrl+Z undoes, Shift+Cmd/Ctrl+Z and Ctrl+Y redo anywhere in the designer (R-EDIT-007.C10).
   * With the focus in the outline or the view (R-EDIT-008.C9): Cmd/Ctrl+D duplicates, Cmd/Ctrl+X, C and
   * V cut, copy and paste through the clipboard, Alt+Up and Alt+Down move the selection, and
   * Cmd/Ctrl+G wraps it in a `VStack` and Shift+Cmd/Ctrl+G unwraps it (R-EDIT-009.C9). None of them
   * in a text field, nor in Preview mode. Esc closes the diagnostics list wherever the focus is.
   */
  onKey(e: KeyboardEvent): void {
    const host = this.#host;
    // R-TOOL-010.C4: Esc closes the diagnostics list, wherever the focus is in the designer.
    if (e.key === "Escape" && host.diagnosticsOpen()) {
      e.preventDefault();
      host.closeDiagnostics(e.composedPath().includes(host.problems()));
      return;
    }
    if (e.defaultPrevented) return;
    if (host.previewing()) return;
    const path = e.composedPath();
    const first = path[0];
    if (first instanceof HTMLElement && (first.isContentEditable || first.localName === "input" || first.localName === "textarea" || first.localName === "select")) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const command = e.ctrlKey || e.metaKey;
    const session = host.session();
    const inTools = (): boolean => path.some((t) => t instanceof Element && COMPONENT_TAGS.has(t.localName)
      && (t as unknown as { session?: unknown }).session === session);
    if (e.altKey) {
      if (command || e.shiftKey || (key !== "ArrowUp" && key !== "ArrowDown") || !inTools() || !session.selection.length) return;
      e.preventDefault();
      if (key === "ArrowUp") session.moveUp();
      else session.moveDown();
      return;
    }
    if (command && key === "z") {
      e.preventDefault();
      host.history(e.shiftKey ? "redo" : "undo");
      return;
    }
    if (e.ctrlKey && !e.metaKey && !e.shiftKey && key === "y") {
      e.preventDefault();
      host.history("redo");
      return;
    }
    if (command && key === "g") {
      if (!inTools() || !session.selection.length) return;
      e.preventDefault();
      if (e.shiftKey) session.unwrap();
      else session.wrap(WRAP_DEFAULT);
      return;
    }
    if (command && !e.shiftKey && ["d", "x", "c", "v"].includes(key)) {
      if (!inTools()) return;
      if (key === "v") {
        e.preventDefault();
        void this.#paste(session);
        return;
      }
      if (!session.selection.length) return;
      e.preventDefault();
      if (key === "d") session.duplicate();
      else if (key === "c") this.#toClipboard(session.copy());
      else {
        const r = session.cut();
        if (!("error" in r)) this.#toClipboard(r.text);
      }
      return;
    }
    if (command || e.shiftKey) return;
    if (e.key !== "Delete" && e.key !== "Backspace") return;
    if (!inTools() || !session.selection.length) return;
    e.preventDefault();
    session.delete();
  }

  /** Copy the selection, as Cmd/Ctrl+C does (R-EDIT-008.C3): for the commands menu (R-TOOL-003.C22). */
  copy(): void {
    const session = this.#host.session();
    if (session.selection.length) this.#toClipboard(session.copy());
  }

  /** Cut the selection, as Cmd/Ctrl+X does (R-EDIT-008.C4): for the commands menu. */
  cut(): void {
    const r = this.#host.session().cut();
    if (!("error" in r)) this.#toClipboard(r.text);
  }

  /**
   * Paste for the commands menu (R-TOOL-003.C22): the text this designer copied or cut last, else the
   * system clipboard's, so that a menu entry needs no clipboard permission after a copy.
   */
  async pasteLast(): Promise<void> {
    const session = this.#host.session();
    let text = this.#copied;
    if (!text) {
      try {
        text = (await navigator.clipboard?.readText()) ?? "";
      } catch {
        text = "";
      }
    }
    if (text && session === this.#host.session()) session.paste(text);
  }

  /**
   * Write copied code to the system clipboard as `text/plain` (R-EDIT-008.C3). The designer keeps the
   * text too, for a paste where the clipboard cannot be read.
   */
  #toClipboard(text: string): void {
    this.#copied = text;
    const clipboard = typeof navigator === "undefined" ? undefined : navigator.clipboard;
    clipboard?.writeText(text).catch(() => undefined);
  }

  /**
   * Paste the clipboard's text into the session (R-EDIT-008.C5): the system clipboard's, else, when it
   * cannot be read or is empty, the text this designer copied last.
   */
  async #paste(session: DesignSession): Promise<void> {
    let text = "";
    try {
      text = (await navigator.clipboard?.readText()) ?? "";
    } catch {
      text = "";
    }
    if (!text) text = this.#copied;
    if (text && session === this.#host.session()) session.paste(text);
  }
}
