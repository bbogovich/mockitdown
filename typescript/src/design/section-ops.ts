/**
 * The section operations of a design session (R-TOOL-014): the current section, adding, deleting,
 * moving, resizing and renaming a section, putting the sections back for an undo or a redo, and writing
 * the canvas's view to the document. {@link Sections} holds the current section and reads its session
 * through the {@link SectionHost} the session provides; the session's methods of the same names call it,
 * so that the session stays the single owner of every editing rule (A-WEB-5.K2): every change is a step
 * of the session's history and is notified through the session. The rules for a section's box are in
 * `sections.ts`.
 *
 * Imports the session's types and the document's helpers, never `session.ts`; not exported from `mockitdown/design`.
 */

import type { TextEdit } from "../core/syntax/tree.js";
import type { CanvasBox, CanvasView } from "./canvas.js";
import { findMockup, type DesignDocument, type DesignMockup, type DesignSection, type DesignView } from "./document.js";
import type { History } from "./history.js";
import { documentView, framesInside, sectionAround, sectionNameRefusal } from "./sections.js";
import type { DesignNotification, Place, Refused, SectionsSnapshot } from "./session-types.js";

/** What the section operations read and call of their session. */
export interface SectionHost {
  readonly document: DesignDocument;
  readonly history: History;
  /** The active mockup, or null. */
  activeMockup(): DesignMockup | null;
  /** A mockup's frame for placing. */
  box(m: DesignMockup): CanvasBox;
  /** The active mockup and the selection as they are now. */
  place(): Place;
  notify(n: DesignNotification): void;
}

/** The sections of a session's document and its current section. */
export class Sections {
  private readonly host: SectionHost;
  /** The current section (C11), held as the object so that it follows its index. */
  private current: DesignSection | null = null;
  /** Whether the document was opened with `sections`, which deleting its last section then keeps (C15). */
  private readonly openedWithSections: boolean;

  constructor(host: SectionHost) {
    this.host = host;
    this.openedWithSections = host.document.sections !== undefined;
  }

  /** The document's sections, in document order (none when it has no `sections`). */
  get list(): readonly DesignSection[] {
    return this.host.document.sections ?? [];
  }

  /** The current section's index (C11), or null when none is. */
  get currentIndex(): number | null {
    const k = this.current ? this.list.indexOf(this.current) : -1;
    return k < 0 ? null : k;
  }

  /**
   * Add a section named `name` enclosing the active mockup's frame with a margin of 40 canvas units
   * (C2, {@link sectionAround}; the frame's size from the session's `measure`), at the end of the
   * document's `sections`, which it creates when the document has none, and make it current. Refused,
   * changing nothing, for an empty name or with no active mockup. One `change` of kind `sections`; one
   * undo step.
   */
  add(name: string): { section: number } | Refused {
    const refused = sectionNameRefusal(name);
    if (refused !== null) return { error: refused };
    const active = this.host.activeMockup();
    if (!active) return { error: "there is no active mockup" };
    const section: DesignSection = { name, ...sectionAround(this.host.box(active)) };
    return this.change((list) => {
      list.push(section);
      return list.length - 1;
    }, section);
  }

  /**
   * Make section `index` the current section, or none with null (C11): notifies `section` when it
   * changes; no step of the history. Refused for an index no section has.
   */
  setCurrent(index: number | null): { section: number | null } | Refused {
    if (index === null) {
      this.makeCurrent(null);
      return { section: null };
    }
    const section = this.list[index];
    if (!section) return { error: `there is no section ${index}` };
    this.makeCurrent(section);
    return { section: index };
  }

  /**
   * Delete section `index`, the current section by default (C12): the section leaves the document's
   * `sections` (and the key with its last section when the document opened without one, C15), every
   * frame stays where it is, and no section is current. One `change` of kind `sections`; one undo step.
   * Refused, changing nothing, for an index no section has and, without one, with no current section.
   */
  remove(index?: number): { section: number } | Refused {
    const k = index ?? this.currentIndex;
    if (k === null) return { error: "no section is current" };
    if (!this.list[k]) return { error: `there is no section ${k}` };
    return this.change((list) => {
      list.splice(k, 1);
      return k;
    }, null);
  }

  /**
   * Move section `index` to `(x, y)` (C3) with every frame lying wholly inside it before the move
   * ({@link framesInside}, the frames' sizes from the session's `measure`), each by the same distance.
   * One `change` of kind `sections`; one undo step; a move to where it is changes nothing.
   */
  move(index: number, x: number, y: number): { section: number } | Refused {
    const section = this.list[index];
    if (!section) return { error: `there is no section ${index}` };
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { error: "x and y must be finite numbers" };
    if (section.x === x && section.y === y) return { section: index };
    const dx = x - section.x;
    const dy = y - section.y;
    const mockups = this.host.document.mockups;
    const inside = new Set(framesInside(section, mockups.map((m) => [m.name, this.host.box(m)] as const)));
    return this.change(() => {
      section.x = x;
      section.y = y;
      for (const m of mockups) {
        if (!inside.has(m.name)) continue;
        m.x += dx;
        m.y += dy;
      }
      return index;
    });
  }

  /** Give section `index` the box `box` (C3), its frames left where they are. One `change` of kind `sections`; one undo step. */
  resize(index: number, box: CanvasBox): { section: number } | Refused {
    const section = this.list[index];
    if (!section) return { error: `there is no section ${index}` };
    const ok = box && Number.isFinite(box.x) && Number.isFinite(box.y) && Number.isFinite(box.w) && Number.isFinite(box.h) && box.w > 0 && box.h > 0;
    if (!ok) return { error: "a section's box needs finite x and y and a positive w and h" };
    if (section.x === box.x && section.y === box.y && section.w === box.w && section.h === box.h) return { section: index };
    return this.change(() => {
      Object.assign(section, { x: box.x, y: box.y, w: box.w, h: box.h });
      return index;
    });
  }

  /**
   * Rename section `index` (C3): refused for an empty name; section names need not be unique, and
   * renaming to its own name changes nothing. One `change` of kind `sections`; one undo step.
   */
  rename(index: number, name: string): { section: number } | Refused {
    const section = this.list[index];
    if (!section) return { error: `there is no section ${index}` };
    const refused = sectionNameRefusal(name);
    if (refused !== null) return { error: refused };
    if (section.name === name) return { section: index };
    return this.change(() => {
      section.name = name;
      return index;
    });
  }

  /** Put the sections and the frames back to a snapshot (the history's `HistoryHost.restoreSections`): one `change` of kind `sections`. */
  restore(snap: SectionsSnapshot): { mockup: string; edits: TextEdit[] } {
    const doc = this.host.document;
    if (snap.list === undefined) delete doc.sections;
    else if (doc.sections) doc.sections.splice(0, doc.sections.length, ...snap.list);
    else doc.sections = [...snap.list];
    for (const [s, v] of snap.values) Object.assign(s, v);
    for (const [m, x, y] of snap.frames) {
      m.x = x;
      m.y = y;
    }
    // A current section the snapshot does not hold is current no more.
    if (this.currentIndex === null) this.current = null;
    this.host.notify({ kind: "change", detail: { kind: "sections", mockup: "", edits: [], code: "" } });
    return { mockup: "", edits: [] };
  }

  /** Make `section` (or none) the current section, notifying `section` when that changes. */
  private makeCurrent(section: DesignSection | null): void {
    const before = this.currentIndex;
    this.current = section;
    const after = this.currentIndex;
    if (after !== before) this.host.notify({ kind: "section", detail: { section: after } });
  }

  /**
   * Change the sections as one step of the history: `change` the document's list of sections, notify,
   * settle. With `current` (a section, or null for none) the current section becomes it before `change`
   * is notified, which then also stands for the change of the current section.
   */
  private change(change: (list: DesignSection[]) => number, current?: DesignSection | null): { section: number } {
    const doc = this.host.document;
    const place = this.host.place();
    const before = this.snapshot();
    const list = (doc.sections ??= []);
    const index = change(list);
    if (list.length === 0 && !this.openedWithSections) delete doc.sections;
    if (current !== undefined) this.current = current;
    const step = this.host.history.recordSections(before, this.snapshot(), place);
    this.host.notify({ kind: "change", detail: { kind: "sections", mockup: "", edits: [], code: "" } });
    this.host.history.settle(step);
    return { section: index };
  }

  private snapshot(): SectionsSnapshot {
    const doc = this.host.document;
    const list = doc.sections;
    return {
      list: list === undefined ? undefined : [...list],
      values: (list ?? []).map((s) => [s, { name: s.name, x: s.x, y: s.y, w: s.w, h: s.h }]),
      frames: doc.mockups.map((m) => [m, m.x, m.y]),
    };
  }
}

/**
 * Write a canvas's view and the active mockup's name to the document's `view` (C4): `zoom`, `x`, `y`
 * and `active` (removed when no mockup is active), its other keys kept, but only when the view or the
 * active mockup differs from the one the document opens with ({@link documentView}, and `view.active`
 * when a mockup holds it, else the first mockup), so that a document opened and written back without
 * an edit is unchanged (C5). Not a step of the history and notifies nothing. Without `view` the
 * document's own is kept and only the active mockup is compared. Returns the document's view.
 */
export function saveView(doc: DesignDocument, active: string | null, view?: CanvasView): DesignView | undefined {
  const opened = documentView(doc.view);
  const named = doc.view?.active;
  const openedActive = typeof named === "string" && findMockup(doc, named) ? named : doc.mockups[0]?.name ?? null;
  const v = view && Number.isFinite(view.zoom) && Number.isFinite(view.x) && Number.isFinite(view.y) ? view : opened;
  if (v.zoom === opened.zoom && v.x === opened.x && v.y === opened.y && active === openedActive) return doc.view;
  const target = (doc.view ??= {});
  target.zoom = v.zoom;
  target.x = v.x;
  target.y = v.y;
  if (active === null) delete target.active;
  else target.active = active;
  return target;
}
