/**
 * The first text of a new element in `<mockitdown-editor>` (R-TOOL-006, A-WEB-5): after an insertion
 * into the shown mockup whose new call's first positional argument is a string literal
 * (`session.firstText`), an inline text field (`part="text-field"`) over the new element's rendering,
 * holding that text, focused with it selected. Enter or leaving the field commits the text through
 * `session.setText` (`setArgument`, one change of its own after the insertion's); Esc closes it and
 * keeps the text. It holds no editing rule (A-WEB-5.K2). Imports nothing from editor.ts.
 */

import type { DesignSession } from "../design/session.js";

/** What the text field reads from, and asks of, its editor. */
export interface FieldHost {
  /** The editor's shadow root, which the field is appended to. */
  root(): ShadowRoot;
  /** The editor's session, attaching it when needed. */
  session(): DesignSession;
  /** The name of the mockup shown, or null. */
  mockup(): string | null;
  /** The rendered elements of a view node. */
  elementsOf(id: string): Element[];
  /** The editor host's client rectangle. */
  rect(): DOMRect;
  /** The client pixels per CSS pixel of the editor (R-TOOL-011.C8). */
  scale(host: DOMRect): number;
  /** Give the editor the focus again. */
  focus(): void;
}

export class EditorField {
  readonly #host: FieldHost;
  /** The node an insertion added, whose first text opens after the next render (R-TOOL-006.C2). */
  #pending: string | null = null;
  /** The open inline text field (C2, C3) and the node it edits. */
  #field: { node: string; input: HTMLInputElement } | null = null;
  /** Set while a render replaces the shadow root, so that the field's blur then commits nothing. */
  #replacing = false;

  constructor(host: FieldHost) {
    this.#host = host;
  }

  /** C2: an insertion added a node to the shown, active mockup; an open field commits first. */
  inserted(node: string): void {
    if (this.#field) this.#close(true, false, true);
    this.#pending = node;
  }

  /** Run a render's replacement of the shadow root, during which the field's blur commits nothing. */
  replacing(replace: () => void): void {
    this.#replacing = true;
    try {
      replace();
    } finally {
      this.#replacing = false;
    }
  }

  /**
   * After a render: open the field for a node an insertion just added (C2), or put back an open field
   * that the render removed, over its node's element; a field whose node is gone closes.
   */
  place(): void {
    const h = this.#host;
    const session = h.session();
    const name = h.mockup();
    const pending = this.#pending;
    this.#pending = null;
    if (pending !== null && !this.#field && name !== null && session.active === name) {
      const text = session.firstText(pending);
      if (text !== null && h.elementsOf(pending).length) this.#open(pending, text);
      return;
    }
    const field = this.#field;
    if (!field) return;
    if (name === null || session.active !== name || session.firstText(field.node) === null || !h.elementsOf(field.node).length) {
      this.#close(false, false);
      return;
    }
    const { selectionStart, selectionEnd } = field.input;
    h.root().append(field.input);
    this.#position();
    field.input.focus({ preventScroll: true });
    field.input.setSelectionRange(selectionStart, selectionEnd);
  }

  /** C2: an inline text field over the node's element, holding its text, focused with the text selected. */
  #open(node: string, text: string): void {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "mkd-editor__field";
    input.setAttribute("part", "text-field");
    input.setAttribute("aria-label", "Text");
    input.spellcheck = false;
    input.value = text;
    input.dataset.node = node;
    input.addEventListener("keydown", (e) => {
      // The field's keys are its own: neither the editor's Esc and Enter nor the designer's Delete see them.
      e.stopPropagation();
      if (e.key === "Enter") {
        e.preventDefault();
        this.#close(true, true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        this.#close(false, true);
      }
    });
    for (const type of ["click", "pointerdown", "pointermove", "dblclick"]) input.addEventListener(type, (e) => e.stopPropagation());
    input.addEventListener("blur", () => {
      if (this.#replacing || this.#field?.input !== input) return;
      this.#close(true, false);
    });
    this.#field = { node, input };
    this.#host.root().append(input);
    this.#position();
    input.focus({ preventScroll: true });
    input.select();
  }

  #position(): void {
    const field = this.#field;
    const el = field ? this.#host.elementsOf(field.node)[0] : undefined;
    if (!field || !el) return;
    const host = this.#host.rect();
    const k = this.#host.scale(host);
    const r = el.getBoundingClientRect();
    const st = field.input.style;
    st.left = `${(r.left - host.left) / k}px`;
    st.top = `${(r.top - host.top) / k}px`;
    st.width = `${Math.max(r.width / k, 64)}px`;
    st.height = `${Math.max(r.height / k, 20)}px`;
    if (typeof getComputedStyle === "function") st.font = getComputedStyle(el).font;
  }

  /**
   * Close the field (C3): with `commit`, its text becomes the node's first argument through the
   * session's `setText` (`setArgument`, one change of its own); without, the text stays as it was.
   * `refocus` gives the focus back to the editor (Enter and Esc); `later` commits after the session's
   * current notification (an insertion that arrived while the field was open).
   */
  #close(commit: boolean, refocus: boolean, later = false): void {
    const field = this.#field;
    if (!field) return;
    this.#field = null;
    const text = field.input.value;
    field.input.remove();
    if (refocus) this.#host.focus();
    if (!commit) return;
    const session = this.#host.session();
    if (later) queueMicrotask(() => session.setText(field.node, text));
    else session.setText(field.node, text);
  }
}
