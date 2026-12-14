/**
 * `<mockitdown-outline>`: the element tree of a design session's active mockup (R-TOOL-002, A-WEB-5).
 *
 *   <mockitdown-outline></mockitdown-outline>
 *   <script type="module">outline.session = editor.session;</script>
 *
 * The rows follow the views of the mockup's edit-mode evaluation (R-EDIT-004): one row per view a view
 * node produced (`View.node`) or that was derived from one (`View.derived`), nested as the views are;
 * views no view node produced are skipped and their children take their place. A row shows the element
 * name, its main label (the first positional argument, when its value is a string) and an `#id` chip
 * for `.id(…)`, indented 14 CSS pixels per level. A derived row (a `ForEach` item, an `if` branch, a
 * struct's views) is italic with a link icon and stands for the node that produced it, as a click on
 * its element in the editor does (R-TOOL-001.C5).
 *
 * The tree is an ARIA tree (`role="tree"`, rows `role="treeitem"` with `aria-level`, `aria-expanded`
 * and `aria-selected`) that keeps the focus on itself and points at the current row with
 * `aria-activedescendant`. Selection follows the current row: a click, Up and Down, Home and End, Left
 * (collapse, else the parent row), Right (expand, else the first child) and typed characters (the next
 * row whose name starts with them) select its node in the session; Shift-click selects the siblings
 * from the selection's first node to the clicked one, Cmd/Ctrl-click adds or removes the clicked one
 * (R-EDIT-008.C8, `session.selectRange`, `session.toggleSelected`); the disclosure triangle expands and
 * collapses. Top-level rows start expanded, deeper ones collapsed; a selection made anywhere expands the
 * selected rows' ancestors and scrolls the first into view (`expandTo`). Hovering a row sets the
 * session's hovered node; the rows of the node hovered elsewhere are highlighted.
 *
 * Two tabs: Elements (the tree) and Mockups (the document's mockups by name, the active one marked with
 * `aria-current`, a default name `Mockup <n>` with `data-default-name` and a warning icon of part
 * `name-warning` whose title says that SpecItOut tools import mockups by name, R-TOOL-012.C9; a click on
 * a row, or Enter or Space on it, makes its mockup the active one through `session.setActive`,
 * R-TOOL-013.C1) below an Add button (part `add-mockup`, C16), which dispatches a cancelable
 * `mockitdown-new-mockup` and, unless a listener cancels it (the designer does, opening its template
 * picker), adds a blank mockup. The session is joined as the editor joins one (R-EDIT-006.C11): the nearest
 * `mockitdown-designer`'s, else the host's `session` property, else one of its own over an empty
 * document, whose notifications it dispatches as DOM events (R-EDIT-006.C7, C8). The outline holds no
 * editing rule (A-WEB-5.K2).
 *
 * While the mockup's code does not parse (R-TOOL-009.C3), the rows stay those of its last valid version
 * (`session.validCode`), the tree carries `data-readonly` and dimmed rows, and the note of part
 * `readonly` says so; the session refuses every edit meanwhile.
 *
 * Drag and drop (R-TOOL-005, `./drag.ts`, `./outline-drag.ts`): a row of a view that is not derived drags its node (the
 * selection, when the row is one of several selected rows); over a row the outline shows where a
 * drop goes — before the row, inside it or after it, by the upper, middle or lower third of the row —
 * and marks a position the session refuses (`checkDrop`), whose reason the drag shows by the pointer.
 * Below the last row a drop goes to the end of the mockup's top level. A drop calls `session.drop`.
 */

import { assetsLoaded } from "../core/index.js";
import { mockupOptions, newDesign } from "../design/document.js";
import { DEFAULT_NAME_WARNING, isDefaultName } from "../design/frames.js";
import { DesignSession, type DesignNotification } from "../design/session.js";
import { READ_ONLY_NOTE } from "../design/code-sync.js";
import { loadAssetsFromUrl } from "./assets.js";
import { registerDropTarget } from "./drag.js";
import { baseUrls, evaluateWithImports } from "./mockup.js";
import { OUTLINE_CSS } from "./outline-css.js";
import { OutlineDrag } from "./outline-drag.js";
import { allRows, rowElement, rowsFrom, visibleRows, type OutlineRow } from "./outline-rows.js";
import { RenderScheduler } from "./scheduler.js";
import { SessionLink } from "./session-link.js";

export const OUTLINE_TAG = "mockitdown-outline";
/** The attributes the outline observes: the base URL its mockups' imports resolve against. */
export const OUTLINE_ATTRIBUTES: readonly string[] = ["import-base"];
export { OUTLINE_INDENT, type OutlineRow } from "./outline-rows.js";
/** The Add button's cancelable event (C16): not cancelled, the outline adds a blank mockup. */
export const NEW_MOCKUP_EVENT = "mockitdown-new-mockup";
/** Typed characters within this many milliseconds of each other form one search (C5). */
const TYPEAHEAD_MS = 600;

const Base: typeof HTMLElement = (typeof HTMLElement !== "undefined" ? HTMLElement : class {}) as typeof HTMLElement;

export class OutlineElement extends Base {
  static get observedAttributes(): string[] {
    return [...OUTLINE_ATTRIBUTES];
  }

  #root: ShadowRoot;
  readonly #link = new SessionLink(this, {
    own: () => new DesignSession(newDesign(OUTLINE_TAG)),
    notified: (n) => this.#notified(n),
    joined: () => {
      this.#current = null;
      this.#scheduler.schedule();
    },
  });
  #tree: HTMLElement | null = null;
  #mockupsPanel: HTMLElement | null = null;
  #treePanel: HTMLElement | null = null;
  #tabs: HTMLElement[] = [];
  #tab: "elements" | "mockups" = "elements";
  /** The rows of the shown mockup, top level first, and every row in document order. */
  #roots: OutlineRow[] = [];
  #all: OutlineRow[] = [];
  /** The mockup the rows belong to. */
  #rowsOf: string | null = null;
  /** Expansion by row key; a row not in it is expanded at level 1 only. */
  #expanded = new Map<string, boolean>();
  /** The key of the current (focused) row. */
  #current: string | null = null;
  /** The node whose rows to scroll into view after the next draw. */
  #reveal: string | null = null;
  /** The pack of the active mockup's evaluation, whose role rules a drop is checked by. */
  #pack = "";
  /** The drag and drop (R-TOOL-005): the drag from a row, the drop position shown, the drop. */
  readonly #drag = new OutlineDrag({
    root: () => this.#root,
    tree: () => this.#tree,
    current: () => this.#link.current,
    session: () => this.session,
    mockup: () => this.#rowsOf,
    showsTree: () => this.#tab === "elements",
    pack: () => this.#pack,
    row: (key) => this.#all.find((r) => r.key === key),
    rowAt: (e) => this.#rowAt(e),
  });
  #typed = "";
  #typedAt = 0;
  readonly #scheduler = new RenderScheduler(this, (generation) => this.#build(generation));

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
    this.#root.innerHTML = `<style>${OUTLINE_CSS}</style><div class="mkd-outline__tabs" role="tablist" part="tabs">`
      + `<button type="button" class="mkd-outline__tab" role="tab" part="tab" id="tab-elements" aria-controls="panel-elements" data-tab="elements">Elements</button>`
      + `<button type="button" class="mkd-outline__tab" role="tab" part="tab" id="tab-mockups" aria-controls="panel-mockups" data-tab="mockups">Mockups</button></div>`
      + `<div class="mkd-outline__panel" role="tabpanel" id="panel-elements" aria-labelledby="tab-elements" part="elements">`
      + `<p class="mkd-outline__readonly" part="readonly" role="status" hidden>${READ_ONLY_NOTE}</p>`
      + `<div class="mkd-outline__tree" role="tree" part="tree" aria-label="Elements" tabindex="0"></div></div>`
      + `<div class="mkd-outline__panel" role="tabpanel" id="panel-mockups" aria-labelledby="tab-mockups" part="mockups" hidden>`
      + `<button type="button" class="mkd-outline__add" part="add-mockup" aria-label="Add mockup" title="Add a mockup"><span aria-hidden="true">+</span> Add</button>`
      + `<ul class="mkd-outline__mockups" role="list"></ul></div>`;
    this.#tree = this.#root.querySelector(".mkd-outline__tree");
    this.#treePanel = this.#root.querySelector("#panel-elements");
    this.#mockupsPanel = this.#root.querySelector("#panel-mockups");
    this.#tabs = Array.from(this.#root.querySelectorAll<HTMLElement>(".mkd-outline__tab"));
    for (const tab of this.#tabs) {
      tab.addEventListener("click", () => this.#showTab(tab.dataset.tab as "elements" | "mockups"));
      tab.addEventListener("keydown", (e) => this.#onTabKey(e));
    }
    this.#mockupsPanel?.querySelector(".mkd-outline__add")?.addEventListener("click", (e) => this.#addMockup(e));
    const mockupList = this.#mockupsPanel?.querySelector("ul");
    mockupList?.addEventListener("click", (e) => this.#activateRow(e));
    mockupList?.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      this.#activateRow(e);
    });
    this.#tree?.addEventListener("click", (e) => this.#onClick(e));
    this.#tree?.addEventListener("keydown", (e) => this.#onKey(e));
    this.#tree?.addEventListener("pointerover", (e) => this.#onPointer(e));
    this.#tree?.addEventListener("pointerleave", () => this.#setHover(null));
    this.#tree?.addEventListener("pointerdown", (e) => this.#drag.press(e));
    registerDropTarget(this, {
      over: (drag, x, y) => this.#drag.over(drag, x, y),
      leave: () => this.#drag.show(null),
      drop: (drag) => this.#drag.drop(drag),
    });
    this.#showTab("elements");
  }

  // --- properties ---------------------------------------------------------------------------------

  /** The design session the outline shows (R-EDIT-006.C11); setting it makes the host's session the outline's. */
  get session(): DesignSession {
    return this.#link.attach();
  }

  set session(value: DesignSession | null) {
    this.#link.give(value);
  }

  /** The rows of the active mockup's tree, in document order (visible or not). */
  get rows(): readonly OutlineRow[] {
    return [...this.#all];
  }

  /** A promise that resolves after the next rebuild of the rows, or at once when up to date; it never rejects. */
  get rendered(): Promise<void> {
    return this.#scheduler.rendered;
  }

  /**
   * Expand the ancestors of the rows of a node of the active mockup and scroll the first into view
   * (C6). Rows not built yet are revealed once they are.
   */
  expandTo(nodeId: string): void {
    const rows = this.#all.filter((r) => r.node === nodeId);
    for (const r of rows) for (let p = r.parent; p; p = p.parent) this.#expanded.set(p.key, true);
    this.#reveal = nodeId;
    this.#draw();
  }

  // --- lifecycle ----------------------------------------------------------------------------------

  connectedCallback(): void {
    this.#link.attach();
    this.#scheduler.schedule();
  }

  attributeChangedCallback(_name: string, old: string | null, value: string | null): void {
    if (old !== value) this.#scheduler.schedule();
  }

  // --- the session --------------------------------------------------------------------------------

  #notified(n: DesignNotification): void {
    const session = this.#link.current;
    switch (n.kind) {
      case "change":
        if (n.detail.kind === "mockups") this.#drawMockups();
        // Deleting the last mockup leaves none active and notifies no `active` (R-TOOL-013.C2).
        if ((n.detail.mockup === session?.active && n.detail.kind !== "move") || (n.detail.kind === "mockups" && session?.active === null)) this.#scheduler.schedule();
        break;
      case "active":
        this.#current = null;
        this.#scheduler.schedule();
        this.#drawMockups();
        this.#mockupsPanel?.querySelector('[aria-current="true"]')?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        break;
      case "rename":
        this.#drawMockups();
        break;
      case "select": {
        if (n.detail.mockup === session?.active) {
          const cur = this.#currentRow();
          if (!cur || cur.node === null || !n.detail.nodes.includes(cur.node)) {
            const first = n.detail.nodes.length ? this.#all.find((r) => r.node === n.detail.nodes[0]) : undefined;
            this.#current = first?.key ?? this.#current;
          }
          for (const id of n.detail.nodes) this.expandTo(id);
          if (!n.detail.nodes.length) this.#draw();
        }
        break;
      }
      case "hover":
        this.#draw();
        break;
    }
    this.#link.forward(n);
  }

  // --- building the rows --------------------------------------------------------------------------

  /** Evaluate the active mockup in edit mode and make its rows; the last rows stay when it does not evaluate. */
  async #build(generation: number): Promise<void> {
    const stale = (): boolean => this.#scheduler.stale(generation);
    const session = this.session;
    const name = session.active;
    let roots: OutlineRow[] | null = null;
    try {
      if (name !== null && session.mockup(name)) {
        if (!assetsLoaded()) await loadAssetsFromUrl();
        if (stale()) return;
        const options = { ...(mockupOptions(session.document, name) ?? {}), edit: true };
        // The last valid version while the code does not parse (R-TOOL-009.C3).
        const result = await evaluateWithImports(session.validCode(name) ?? "", options, baseUrls(this).importBase, stale);
        if (result === null) return;
        if (result.screen) {
          roots = rowsFrom(session, name, result.screen.views, result.screen.pack);
          this.#pack = result.screen.pack.id;
        }
      } else {
        roots = [];
      }
    } catch {
      // A mockup that does not evaluate keeps its last rows, as the session keeps its last valid tree.
    }
    if (stale()) return;
    if (roots === null) roots = name === this.#rowsOf ? this.#roots : [];
    this.#roots = roots;
    this.#rowsOf = name;
    this.#all = allRows(roots);
    this.#scheduler.done();
    for (const id of session.selection) this.expandTo(id);
    this.#draw();
    this.#drawMockups();
  }

  // --- drawing ------------------------------------------------------------------------------------

  #isExpanded(row: OutlineRow): boolean {
    return this.#expanded.get(row.key) ?? row.level === 1;
  }

  /** The rows whose ancestors are all expanded, in document order. */
  #visible(): OutlineRow[] {
    return visibleRows(this.#roots, (r) => this.#isExpanded(r));
  }

  #currentRow(): OutlineRow | undefined {
    return this.#current === null ? undefined : this.#all.find((r) => r.key === this.#current);
  }

  #draw(): void {
    const tree = this.#tree;
    const session = this.#link.current;
    if (!tree || !session) return;
    const name = session.active;
    const shown = name !== null && name === this.#rowsOf;
    const selection = shown ? session.selection : [];
    const hovered = shown ? session.hovered : null;
    const visible = shown ? this.#visible() : [];
    if (this.#current !== null && !visible.some((r) => r.key === this.#current)) {
      // The current row was collapsed away: its nearest visible ancestor becomes current.
      let r = this.#currentRow()?.parent ?? null;
      while (r && !visible.includes(r)) r = r.parent;
      this.#current = r?.key ?? null;
    }
    const doc = tree.ownerDocument;
    const items: HTMLElement[] = visible.map((row, i) => rowElement(doc, row, i, {
      expanded: this.#isExpanded(row),
      selected: row.node !== null && selection.includes(row.node),
      hovered: hovered !== null && row.node === hovered,
      current: row.key === this.#current,
    }));
    // R-TOOL-009.C3: the last valid tree, read-only, while the code does not parse.
    const readOnly = name !== null && !!session.mockup(name) && !session.parses(name);
    const note = this.#root.querySelector<HTMLElement>(".mkd-outline__readonly");
    if (note) note.hidden = !readOnly;
    if (readOnly) tree.setAttribute("data-readonly", "");
    else tree.removeAttribute("data-readonly");
    if (items.length) tree.replaceChildren(...items);
    else {
      const empty = doc.createElement("div");
      empty.className = "mkd-outline__empty";
      empty.textContent = name === null ? "No mockup" : "No elements";
      tree.replaceChildren(empty);
    }
    this.#drag.mark();
    const current = items.find((el) => el.dataset.key === this.#current);
    if (current) tree.setAttribute("aria-activedescendant", current.id);
    else tree.removeAttribute("aria-activedescendant");
    if (this.#reveal !== null) {
      const id = this.#reveal;
      this.#reveal = null;
      const index = visible.findIndex((r) => r.node === id);
      const el = index < 0 ? undefined : items[index];
      if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  #drawMockups(): void {
    const list = this.#mockupsPanel?.querySelector("ul");
    const session = this.#link.current;
    if (!list || !session) return;
    const doc = list.ownerDocument;
    list.replaceChildren(...session.document.mockups.map((m) => {
      const li = doc.createElement("li");
      li.className = "mkd-outline__mockup";
      li.setAttribute("part", "mockup");
      li.textContent = m.name;
      li.dataset.mockup = m.name;
      li.tabIndex = 0;
      if (m.name === session.active) li.setAttribute("aria-current", "true");
      if (isDefaultName(m.name)) {
        li.toggleAttribute("data-default-name", true);
        const warn = doc.createElement("span");
        warn.className = "mkd-outline__name-warning";
        warn.setAttribute("part", "name-warning");
        warn.setAttribute("role", "img");
        warn.setAttribute("aria-label", DEFAULT_NAME_WARNING);
        warn.title = DEFAULT_NAME_WARNING;
        li.append(warn);
      }
      return li;
    }));
  }

  /** R-TOOL-013.C1: a Mockups row clicked, or Enter or Space on it, makes its mockup the active one. */
  #activateRow(e: Event): void {
    const row = e.composedPath().find((t) => t instanceof HTMLElement && t.classList.contains("mkd-outline__mockup")) as HTMLElement | undefined;
    const name = row?.dataset.mockup;
    if (name === undefined || !this.#link.current) return;
    this.#link.current.setActive(name);
    // The list is redrawn on `active`: keep the focus on the row of the mockup made active.
    const again = this.#mockupsPanel?.querySelector<HTMLElement>(`[data-mockup="${CSS.escape(name)}"]`);
    if (e.type === "keydown") again?.focus();
  }

  /** C16: ask the host (the designer opens its template picker), else add a blank mockup. */
  #addMockup(e: Event): void {
    // Safari does not focus a clicked button: the focus the picker gives back when it closes.
    (e.currentTarget as HTMLElement).focus({ preventScroll: true });
    if (this.dispatchEvent(new CustomEvent(NEW_MOCKUP_EVENT, { bubbles: true, composed: true, cancelable: true }))) this.session.run("newMockup");
  }

  #showTab(tab: "elements" | "mockups"): void {
    this.#tab = tab;
    for (const t of this.#tabs) {
      const on = t.dataset.tab === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    }
    if (this.#treePanel) this.#treePanel.hidden = tab !== "elements";
    if (this.#mockupsPanel) this.#mockupsPanel.hidden = tab !== "mockups";
  }

  #onTabKey(e: KeyboardEvent): void {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = this.#tab === "elements" ? "mockups" : "elements";
    this.#showTab(next);
    this.#tabs.find((t) => t.dataset.tab === next)?.focus();
  }

  // --- pointer and keys ---------------------------------------------------------------------------

  #rowAt(e: Event): OutlineRow | undefined {
    const el = e.composedPath().find((t): t is HTMLElement => t instanceof HTMLElement && t.getAttribute("role") === "treeitem");
    return el ? this.#all.find((r) => r.key === el.dataset.key) : undefined;
  }

  #onClick(e: MouseEvent): void {
    const row = this.#rowAt(e);
    this.#tree?.focus({ preventScroll: true });
    if (!row) return;
    const onTwisty = e.composedPath().some((t) => t instanceof HTMLElement && t.classList.contains("mkd-outline__twisty"));
    if (onTwisty && row.children.length) {
      this.#expanded.set(row.key, !this.#isExpanded(row));
      this.#draw();
      return;
    }
    this.#choose(row, e.shiftKey ? "range" : e.metaKey || e.ctrlKey ? "toggle" : "replace");
  }

  /**
   * Make a row current and select its node: alone, or (R-EDIT-008.C8) with Shift the siblings from the
   * selection's first node to it (`session.selectRange`), with Cmd/Ctrl added to or removed from the
   * selection (`session.toggleSelected`).
   */
  #choose(row: OutlineRow, how: "replace" | "range" | "toggle" = "replace"): void {
    this.#current = row.key;
    const session = this.session;
    if (row.node !== null && session.active === this.#rowsOf) {
      if (how === "range") session.selectRange(row.node);
      else if (how === "toggle") session.toggleSelected(row.node);
      else session.select([row.node]);
    }
    this.#reveal = row.node;
    this.#draw();
    const el = this.#tree?.querySelector<HTMLElement>(`[data-key="${CSS.escape(row.key)}"]`);
    if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  #onKey(e: KeyboardEvent): void {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const visible = this.#visible();
    if (!visible.length) return;
    const cur = this.#currentRow();
    const index = cur ? visible.indexOf(cur) : -1;
    const go = (row: OutlineRow | undefined): void => {
      e.preventDefault();
      if (row) this.#choose(row);
    };
    switch (e.key) {
      case "ArrowDown":
        return go(visible[index < 0 ? 0 : Math.min(index + 1, visible.length - 1)]);
      case "ArrowUp":
        return go(visible[index < 0 ? 0 : Math.max(index - 1, 0)]);
      case "Home":
        return go(visible[0]);
      case "End":
        return go(visible[visible.length - 1]);
      case "ArrowRight":
        if (!cur) return go(visible[0]);
        if (cur.children.length && !this.#isExpanded(cur)) {
          e.preventDefault();
          this.#expanded.set(cur.key, true);
          this.#draw();
          return;
        }
        return go(cur.children[0]);
      case "ArrowLeft":
        if (!cur) return go(visible[0]);
        if (cur.children.length && this.#isExpanded(cur)) {
          e.preventDefault();
          this.#expanded.set(cur.key, false);
          this.#draw();
          return;
        }
        return go(cur.parent ?? undefined);
    }
    if (e.key.length === 1 && e.key.trim() !== "") {
      e.preventDefault();
      const now = Date.now();
      this.#typed = now - this.#typedAt > TYPEAHEAD_MS ? e.key : this.#typed + e.key;
      this.#typedAt = now;
      const prefix = this.#typed.toLowerCase();
      // A new search starts after the current row; a longer one may stay on it.
      const start = this.#typed.length === 1 ? index + 1 : Math.max(index, 0);
      for (let k = 0; k < visible.length; k++) {
        const row = visible[(start + k) % visible.length]!;
        if (row.name.toLowerCase().startsWith(prefix)) {
          this.#choose(row);
          return;
        }
      }
    }
  }

  #onPointer(e: Event): void {
    const row = this.#rowAt(e);
    this.#setHover(row?.node ?? null);
  }

  #setHover(id: string | null): void {
    const session = this.#link.current;
    if (!session || session.active === null || session.active !== this.#rowsOf) return;
    if (session.hovered !== id) session.hover(id);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mockitdown-outline": OutlineElement;
  }
}
