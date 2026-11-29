/**
 * `<mockitdown-library>`: a library block of the page (R-IMP-008.C8), the web components' counterpart of
 * the fence's `library="name"`.
 *
 *   <mockitdown-library name="cards">
 *     <script type="text/mockitdown">
 *       struct Pill: View {
 *         var text: String
 *         var body: some View { Text(text).padding(4) }
 *       }
 *     </script>
 *   </mockitdown-library>
 *   <mockitdown-mockup><script type="text/mockitdown">import "#cards"
 *     Pill(text: "On")</script></mockitdown-mockup>
 *
 * It takes its code as the mockup element does (the first `<script type="text/mockitdown">` child, or the
 * `code` property) and its name from `name`; the mockup elements after it in document order import it as
 * `import "#name"` (`pageLibraries` in `mockup.ts`), a later library of the same name replacing it for
 * the mockups after that one. It renders nothing, unless it has the attribute `source` (present without a
 * value, or a true value), when it shows its code as a listing (`libraryHtml`).
 *
 * Its diagnostics (the `diagnostics` property and a `mockitdown-diagnostics` event, as the mockup's): a
 * name that is not an identifier (code `element`), its syntax, its own imports (through its `import-base`
 * and `imports`, as a mockup's), ignored top-level views, and the redefinition of an earlier library
 * (R-IMP-008.C5). When its name or code changes it dispatches `mockitdown-library-change`, and the document
 * receives one when it is removed, so the mockups after it render again.
 */

import { assetsLoaded, Diagnostic, isIdentifier, libraryHtml, Location, parseBool, values } from "../core/index.js";
import { loadAssetsFromUrl } from "./assets.js";
import {
  baseUrls, checkLibraryWithImports, DIAGNOSTICS_EVENT, LIBRARY_EVENT, LIBRARY_TAG, libraryChangeConcerns, pageLibraries,
  SCRIPT_TYPE, scriptChild, scriptCode,
} from "./mockup.js";
import { RenderScheduler, renderFailure } from "./scheduler.js";

export { LIBRARY_EVENT, LIBRARY_TAG };
/** The attributes the element observes. */
export const LIBRARY_ATTRIBUTES: readonly string[] = ["name", "source", "import-base", "imports"];

const Base: typeof HTMLElement = (typeof HTMLElement !== "undefined" ? HTMLElement : class {}) as typeof HTMLElement;

export class LibraryElement extends Base {
  static get observedAttributes(): string[] {
    return [...LIBRARY_ATTRIBUTES];
  }

  #root: ShadowRoot;
  #observer: MutationObserver | null = null;
  #diagnostics: Diagnostic[] = [];
  #document: Document | null = null;
  /** The name and code the mockups were last told about. */
  #announced: string | null = null;
  readonly #scheduler = new RenderScheduler(this, (generation) => this.#renderOnce(generation));
  readonly #onLibrary = (e: Event): void => {
    if (libraryChangeConcerns(e, this)) this.#scheduler.schedule();
  };

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
  }

  /** The library's name: its `name` attribute ("" without one). */
  get name(): string {
    return this.getAttribute("name") ?? "";
  }

  /** The code: the dedented text of the script child; "" without one. */
  get code(): string {
    const script = scriptChild(this);
    return script ? scriptCode(script.textContent ?? "") : "";
  }

  /** Replace the script child's text (creating the child when there is none) and re-render. */
  set code(value: string) {
    let script = scriptChild(this);
    if (!script) {
      script = document.createElement("script");
      script.type = SCRIPT_TYPE;
      this.append(script);
    }
    script.textContent = String(value);
    this.#observer?.takeRecords();
    this.#scheduler.schedule();
  }

  /** The last check's diagnostics. */
  get diagnostics(): Diagnostic[] {
    return [...this.#diagnostics];
  }

  /** A promise that resolves after the next render, or at once when rendered and up to date. */
  get rendered(): Promise<void> {
    if (this.#observer && this.#observer.takeRecords().length) this.#scheduler.schedule();
    return this.#scheduler.rendered;
  }

  connectedCallback(): void {
    this.#observer ??= new MutationObserver(() => this.#scheduler.schedule());
    this.#observer.observe(this, { childList: true, characterData: true, subtree: true });
    this.#document = this.ownerDocument;
    this.#document.addEventListener(LIBRARY_EVENT, this.#onLibrary);
    this.#announced = null;
    this.#scheduler.schedule();
  }

  disconnectedCallback(): void {
    this.#observer?.disconnect();
    const doc = this.#document;
    this.#document = null;
    if (doc) {
      doc.removeEventListener(LIBRARY_EVENT, this.#onLibrary);
      doc.dispatchEvent(new CustomEvent(LIBRARY_EVENT));
    }
  }

  attributeChangedCallback(_name: string, old: string | null, value: string | null): void {
    if (old !== value) this.#scheduler.schedule();
  }

  async #renderOnce(generation: number): Promise<void> {
    const stale = (): boolean => this.#scheduler.stale(generation);
    const name = this.name;
    const code = this.code;
    let diagnostics: Diagnostic[];
    let html = "";
    try {
      if (!assetsLoaded()) await loadAssetsFromUrl();
      if (stale()) return;
      if (!isIdentifier(name)) {
        diagnostics = [new Diagnostic("error", `library name ${values.strRepr(name)} is not an identifier`, new Location(), "element")];
      } else {
        const { importBase } = baseUrls(this);
        const checked = await checkLibraryWithImports(name, code, importBase, stale, this);
        if (checked === null) return;
        diagnostics = checked;
        if (Object.hasOwn(pageLibraries(this), name)) {
          diagnostics.push(new Diagnostic("warning", `library block ${values.strRepr("#" + name)} redefined`, new Location(1, 1), "import"));
        }
      }
      const source = this.getAttribute("source");
      if (source !== null && (source === "" || parseBool(source))) html = libraryHtml(name, code);
    } catch (e) {
      if (stale()) return;
      ({ diagnostics, html } = renderFailure(e));
    }
    if (stale()) return;
    this.#root.innerHTML = html;
    this.#diagnostics = diagnostics;
    this.#scheduler.done();
    const key = `${name}\u0000${code}`;
    if (key !== this.#announced) {
      this.#announced = key;
      this.dispatchEvent(new CustomEvent(LIBRARY_EVENT, { bubbles: true, composed: true }));
    }
    if (diagnostics.length) {
      this.dispatchEvent(new CustomEvent(DIAGNOSTICS_EVENT, { bubbles: true, composed: true, detail: { diagnostics: [...diagnostics] } }));
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mockitdown-library": LibraryElement;
  }
}
