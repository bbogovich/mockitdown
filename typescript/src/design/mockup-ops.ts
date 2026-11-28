/**
 * The mockup operations of a design session (R-EDIT-006, R-TOOL-012, R-TOOL-013, R-EDIT-007): each
 * mockup's state (its last valid tree and its diagnostics, {@link MockupStates}), code typed as text, a mockup's options,
 * its frame's position and name, adding, duplicating and deleting a mockup, and putting one back for an
 * undo or a redo. Each is a function of the {@link MockupHost} its `DesignSession` provides, called only
 * by the session's method of the same name, so that the session stays the single owner of every editing
 * rule (A-WEB-5.K2): the host holds the state, and every change is recorded in the session's history and
 * notified through the session.
 *
 * Imports the session's types and helpers, never `session.ts`; not exported from `mockitdown/design`.
 */

import { check } from "../core/api.js";
import { assetsLoaded } from "../core/assets.js";
import { MockitdownError, type Diagnostic } from "../core/diagnostics.js";
import type { RenderOptions } from "../core/options.js";
import { registry } from "../core/packs/registry.js";
import { parseTree, reparse, type SyntaxTree, type TextEdit } from "../core/syntax/tree.js";
import type { CanvasBox } from "./canvas.js";
import { mockupOptions, type DesignDocument, type DesignMockup } from "./document.js";
import { duplicateMockupName, NEW_MOCKUP_CODE, newMockupName, newMockupPlace, renameRefusal } from "./frames.js";
import type { History, Restored } from "./history.js";
import { diff, sameDiagnostics, sameList } from "./session-helpers.js";
import type {
  DesignNotification, FrameMeasure, HistoryOptions, MockupState, MockupStep, Pending, Place, Refused, Snapshot,
} from "./session-types.js";

/**
 * Each mockup's state (R-EDIT-006.C2): its last valid tree and its current diagnostics, parsed when
 * first needed and again when its code changed outside the session.
 */
export class MockupStates {
  private readonly states = new Map<DesignMockup, MockupState>();
  private readonly document: DesignDocument;
  private readonly renderOptions: Partial<RenderOptions>;
  private readonly notify: (n: DesignNotification) => void;

  constructor(document: DesignDocument, renderOptions: Partial<RenderOptions>, notify: (n: DesignNotification) => void) {
    this.document = document;
    this.renderOptions = { ...renderOptions };
    this.notify = notify;
  }

  /** The state of a mockup, parsed when first needed or when its code changed outside the session. */
  of(mockup: DesignMockup): MockupState {
    let state = this.states.get(mockup);
    if (!state) {
      state = { code: mockup.code, tree: null, diagnostics: [] };
      state.tree = parseTree(mockup.code).tree;
      state.diagnostics = this.check(mockup.name, mockup.code);
      this.states.set(mockup, state);
    } else if (state.code !== mockup.code) {
      this.reparse(state, mockup.code);
      state.diagnostics = this.check(mockup.name, mockup.code);
    }
    return state;
  }

  /** Give a state `code`, its tree re-parsed from the last valid one (kept when `code` does not parse). */
  reparse(state: MockupState, code: string): void {
    const r = state.tree ? reparse(state.tree, diff(state.tree.source, code)) : parseTree(code);
    state.code = code;
    if (r.tree) state.tree = r.tree;
  }

  /** Check a mockup's code again, notifying `diagnostics` when they changed. */
  updateDiagnostics(name: string, state: MockupState): void {
    const next = this.check(name, state.code);
    if (sameDiagnostics(next, state.diagnostics)) return;
    state.diagnostics = next;
    this.notify({ kind: "diagnostics", detail: { mockup: name, diagnostics: [...next] } });
  }

  /**
   * A mockup's diagnostics: those of `check` with its render options when packs are loaded, else the
   * syntax diagnostics alone.
   */
  check(name: string, code: string): Diagnostic[] {
    if (!assetsLoaded() && registry.ids().length === 0) return parseTree(code).diagnostics;
    try {
      return check(code, { ...this.renderOptions, ...(mockupOptions(this.document, name) ?? {}) } as Partial<RenderOptions>);
    } catch (e) {
      if (e instanceof MockitdownError) return [e.diagnostic];
      throw e;
    }
  }
}

/** What the mockup operations read and call of their session. */
export interface MockupHost {
  readonly document: DesignDocument;
  readonly history: History;
  /** The name of the active mockup, or null. */
  active(): string | null;
  /** Make a mockup (or none) the active one without notifying. */
  setActiveName(name: string | null): void;
  /** Make a mockup the active one as `DesignSession.setActive` does, notifying. */
  activate(name: string): void;
  /** The selected node ids of the active mockup. */
  selection(): readonly string[];
  /** The hovered node id of the active mockup, or null. */
  hovered(): string | null;
  /** Set the selection, notifying `select` for mockup `mockup`. */
  selectNow(mockup: string, nodes: string[]): void;
  /** After a code change: drop the selected and hovered nodes that no longer exist, then check the diagnostics. */
  afterCodeChange(name: string, state: MockupState): void;
  /** Clear the hover, notifying `hover` for mockup `mockup`, when a node is hovered. */
  unhover(mockup: string): void;
  mockup(name: string): DesignMockup | null;
  tree(name: string): SyntaxTree | null;
  /** Each mockup's state. */
  readonly states: MockupStates;
  /** A mockup's frame for placing ({@link frameBox}). */
  box(m: DesignMockup): CanvasBox;
  /** The active mockup and the selection as they are now. */
  place(): Place;
  notify(n: DesignNotification): void;
}

/** A mockup's frame for placing (R-TOOL-012.C8): its position and the size `measure` gives, else its options' `width` and `height`, else 0. */
export function frameBox(m: DesignMockup, measure: FrameMeasure | null): CanvasBox {
  const size = measure?.(m.name) ?? null;
  const own = (key: "width" | "height"): number => {
    const v = m.options?.[key];
    return typeof v === "number" && Number.isFinite(v) ? v : 0;
  };
  return { x: m.x, y: m.y, w: size?.w ?? own("width"), h: size?.h ?? own("height") };
}

/**
 * Replace a mockup's code with text (R-EDIT-006.C2), as a code editor does: one `change` of kind `code`
 * whose single edit replaces the part that differs. The tree is re-parsed from the last valid one, so
 * nodes outside the changed text keep their ids; code that does not parse keeps the last valid tree and
 * reports its diagnostics.
 */
export function setCode(host: MockupHost, name: string, code: string, history: HistoryOptions): { edits: TextEdit[] } | Refused {
  const mockup = host.mockup(name);
  if (!mockup) return { error: `there is no mockup named ${JSON.stringify(name)}` };
  if (typeof code !== "string") return { error: "code must be a string" };
  const state = host.states.of(mockup);
  const edits = diff(mockup.code, code);
  if (edits.length === 0) return { edits };
  const pending = host.history.begin(mockup, "code", history);
  mockup.code = code;
  host.states.reparse(state, code);
  const step = host.history.record(pending, edits);
  host.notify({ kind: "change", detail: { kind: "code", mockup: name, edits, code } });
  host.afterCodeChange(name, state);
  host.history.settle(step);
  return { edits };
}

/** Replace a mockup's render options (null removes them): a `change` of kind `options` with no edits. */
export function setOptions(host: MockupHost, name: string, options: Record<string, unknown> | null, history: HistoryOptions): { mockup: string } | Refused {
  const mockup = host.mockup(name);
  if (!mockup) return { error: `there is no mockup named ${JSON.stringify(name)}` };
  if (options !== null && (typeof options !== "object" || Array.isArray(options))) return { error: "options must be an object or null" };
  const state = host.states.of(mockup);
  const pending = host.history.begin(mockup, "options", history);
  if (options === null) delete mockup.options;
  else mockup.options = { ...options };
  const step = host.history.record(pending, []);
  host.notify({ kind: "change", detail: { kind: "options", mockup: name, edits: [], code: mockup.code } });
  host.states.updateDiagnostics(name, state);
  host.history.settle(step);
  return { mockup: name };
}

/** Move a mockup's frame on the canvas: a `change` of kind `move` with no edits. */
export function moveMockup(host: MockupHost, name: string, x: number, y: number, history: HistoryOptions): { mockup: string } | Refused {
  const mockup = host.mockup(name);
  if (!mockup) return { error: `there is no mockup named ${JSON.stringify(name)}` };
  if (!Number.isFinite(x) || !Number.isFinite(y)) return { error: "x and y must be finite numbers" };
  if (mockup.x === x && mockup.y === y) return { mockup: name };
  host.states.of(mockup);
  const pending = host.history.begin(mockup, "move", history);
  mockup.x = x;
  mockup.y = y;
  const step = host.history.record(pending, []);
  host.notify({ kind: "change", detail: { kind: "move", mockup: name, edits: [], code: mockup.code } });
  host.history.settle(step);
  return { mockup: name };
}

/**
 * Rename a mockup (R-TOOL-012.C4 to C7): refused, changing and notifying nothing, for an empty name or
 * one another mockup holds (names are case-sensitive and kept as written); renaming to its own name
 * changes nothing. Otherwise one `rename` `{from, to}` and one undo step; the active mockup and the
 * document's `view.active` follow the name.
 */
export function renameMockup(host: MockupHost, from: string, to: string): { mockup: string } | Refused {
  const mockup = host.mockup(from);
  if (!mockup) return { error: `there is no mockup named ${JSON.stringify(from)}` };
  const refused = renameRefusal(host.document.mockups.map((m) => m.name), from, to);
  if (refused !== null) return { error: refused };
  if (to === from) return { mockup: from };
  const pending = host.history.begin(mockup, "rename", {});
  setName(host, mockup, to);
  const step = host.history.record(pending, []);
  host.notify({ kind: "rename", detail: { from, to } });
  host.history.settle(step);
  return { mockup: to };
}

/**
 * Add a mockup (R-TOOL-012.C8) with `code` (default {@link NEW_MOCKUP_CODE}) and `options`: named
 * `Mockup <n>` (the smallest free `n` from 1), placed at the active mockup's `y`, 80 units right of
 * the rightmost frame that overlaps the active one vertically (sizes from the session's `measure`), and
 * made the active mockup. One `change` of kind `mockups`, then `active` (and `select`, `hover` when they
 * are cleared); one undo step.
 */
export function newMockup(host: MockupHost, code: string = NEW_MOCKUP_CODE, options?: Record<string, unknown>): { mockup: string } | Refused {
  if (typeof code !== "string") return { error: "code must be a string" };
  if (options !== undefined && (options === null || typeof options !== "object" || Array.isArray(options))) return { error: "options must be an object" };
  const name = newMockupName(host.document.mockups.map((m) => m.name));
  const activeName = host.active();
  const current = activeName === null ? null : host.mockup(activeName);
  const at = newMockupPlace(current ? host.box(current) : null, host.document.mockups.map((m) => host.box(m)));
  return addMockup(host, { name, x: at.x, y: at.y, ...(options ? { options: { ...options } } : {}), code });
}

/**
 * Copy a mockup, the active one by default (R-TOOL-013.C5): its code, options and every other key,
 * named `<name>-copy` or `<name>-copy-<n>` ({@link duplicateMockupName}) and placed as a new mockup is
 * placed, beside the mockup it copies (R-TOOL-012.C8); the copy becomes the active mockup. One
 * `change` of kind `mockups`, then `active`; one undo step.
 */
export function duplicateMockup(host: MockupHost, name?: string): { mockup: string } | Refused {
  const target = name ?? host.active();
  if (target === null) return { error: "there is no active mockup" };
  const source = host.mockup(target);
  if (!source) return { error: `there is no mockup named ${JSON.stringify(target)}` };
  const copy = structuredClone(source);
  copy.name = duplicateMockupName(host.document.mockups.map((m) => m.name), source.name);
  const at = newMockupPlace(host.box(source), host.document.mockups.map((m) => host.box(m)));
  copy.x = at.x;
  copy.y = at.y;
  return addMockup(host, copy);
}

/**
 * Remove a mockup, the active one by default (R-TOOL-013.C4). Deleting the active mockup makes the
 * next one in document order active, else the one before it, else none (the selection and the hover
 * then cleared without an `active`). One `change` of kind `mockups`, then `active`, `select` and
 * `hover` as they changed; one undo step, whose undo puts the mockup back where it was, active again
 * when it was.
 */
export function deleteMockup(host: MockupHost, name?: string): { mockup: string } | Refused {
  const target = name ?? host.active();
  if (target === null) return { error: "there is no active mockup" };
  const mockup = host.mockup(target);
  if (!mockup) return { error: `there is no mockup named ${JSON.stringify(target)}` };
  const pending = host.history.begin(mockup, "mockups", {}, true);
  const list = host.document.mockups;
  const k = list.indexOf(mockup);
  list.splice(k, 1);
  const step = host.history.record(pending, []);
  // The active mockup moves on before the change is told, so that no listener reads a removed one.
  const switched = host.active() === target;
  if (switched) host.setActiveName((list[k] ?? list[k - 1])?.name ?? null);
  host.notify({ kind: "change", detail: { kind: "mockups", mockup: target, edits: [], code: mockup.code } });
  if (switched) {
    const next = host.active();
    const active = next ?? target;
    if (next !== null) host.notify({ kind: "active", detail: { mockup: active } });
    if (host.selection().length) host.selectNow(active, []);
    host.unhover(active);
  }
  host.history.settle(step);
  return { mockup: target };
}

/** Append a mockup to the document as one step of kind `mockups` and make it active. */
function addMockup(host: MockupHost, mockup: DesignMockup): { mockup: string } {
  const place = host.place();
  const list = [...host.document.mockups];
  host.document.mockups.push(mockup);
  const before: Snapshot = {
    name: mockup.name, list, code: mockup.code, tree: host.states.of(mockup).tree,
    options: mockup.options && structuredClone(mockup.options), x: mockup.x, y: mockup.y,
  };
  const pending: Pending = { mockup, kind: "mockups", before, place, key: undefined };
  const step = host.history.record(pending, []);
  host.notify({ kind: "change", detail: { kind: "mockups", mockup: mockup.name, edits: [], code: mockup.code } });
  host.activate(mockup.name);
  host.history.settle(step);
  return { mockup: mockup.name };
}

/** Give a mockup another name: the active mockup and the document's `view.active` follow it. */
export function setName(host: MockupHost, mockup: DesignMockup, name: string): void {
  const old = mockup.name;
  mockup.name = name;
  if (host.active() === old) host.setActiveName(name);
  if (host.document.view && host.document.view.active === old) host.document.view.active = name;
}

/** What a step keeps of a mockup (and, with `list`, of the document's list of mockups): the history's `HistoryHost.snapshot`. */
export function snapshot(host: MockupHost, mockup: DesignMockup, list: boolean): Snapshot {
  const state = host.states.of(mockup);
  return {
    name: mockup.name, ...(list ? { list: [...host.document.mockups] } : {}),
    code: mockup.code, tree: state.tree,
    options: mockup.options === undefined ? undefined : structuredClone(mockup.options),
    x: mockup.x, y: mockup.y,
  };
}

/**
 * Put a step's mockup back to a snapshot and the active mockup and selection back to a place (the
 * history's `HistoryHost.restore`): one `change` of the step's kind (a `rename` for a rename) with the
 * shown edits, then `active`, `select`, `hover` and `diagnostics` as they changed.
 */
export function restore(host: MockupHost, step: MockupStep, snap: Snapshot, place: Place, edits: TextEdit[]): Restored {
  const mockup = step.mockup;
  const doc = host.document;
  if (snap.list) doc.mockups.splice(0, doc.mockups.length, ...snap.list);
  const held = doc.mockups.includes(mockup);
  if (!held && !snap.list) return { error: `there is no mockup named ${JSON.stringify(mockup.name)}` };
  const from = mockup.name;
  if (snap.name !== from) setName(host, mockup, snap.name);
  const name = mockup.name;
  const state = host.states.of(mockup);
  const wanted = place.active !== null && doc.mockups.includes(place.active) ? place.active.name : host.active();
  const active = wanted !== null && host.mockup(wanted) ? wanted : doc.mockups[0]?.name ?? null;
  const switched = active !== host.active();
  if (switched) {
    host.setActiveName(active);
    if (active !== null) host.notify({ kind: "active", detail: { mockup: active } });
  }
  mockup.code = snap.code;
  state.code = snap.code;
  state.tree = snap.tree;
  if (snap.options === undefined) delete mockup.options;
  else mockup.options = structuredClone(snap.options);
  mockup.x = snap.x;
  mockup.y = snap.y;
  const shown = step.kind === "code" ? [...edits] : [];
  if (step.kind === "rename") host.notify({ kind: "rename", detail: { from, to: name } });
  else host.notify({ kind: "change", detail: { kind: step.kind, mockup: name, edits: shown, code: mockup.code } });
  if (active !== null) {
    const tree = host.tree(active);
    const nodes = place.nodes.filter((id) => tree?.byId(id));
    if (switched || !sameList(nodes, host.selection())) host.selectNow(active, nodes);
    const hovered = host.hovered();
    if (hovered !== null && (switched || !tree?.byId(hovered))) host.unhover(active);
  }
  if (held) host.states.updateDiagnostics(name, state);
  return { mockup: name, edits: shown };
}
