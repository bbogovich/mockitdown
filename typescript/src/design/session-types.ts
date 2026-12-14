/**
 * The design session's types and constants (A-WEB-4): the notifications and their DOM events, the drag
 * and drop shapes, the commands and their arguments, the history's options and limits, and the
 * internal shapes of the history's steps, the command plans and the per-mockup state. `session.ts`
 * re-exports the public ones, so `mockitdown/design` is unchanged; nothing here holds an editing rule.
 */

import type { Diagnostic } from "../core/diagnostics.js";
import type { RenderOptions } from "../core/options.js";
import type { EditIndex, EditOp, EditRefusal, EditResult } from "../core/syntax/edit.js";
import type { SyntaxTree, TextEdit } from "../core/syntax/tree.js";
import type { DesignMockup, DesignSection } from "./document.js";

/**
 * What a `change` notification changed (C5): the code, the options, the position, the list of mockups,
 * or the document's sections (R-TOOL-014), whose `change` names no mockup (`mockup` and `code` empty).
 */
export type ChangeKind = "code" | "options" | "move" | "mockups" | "sections";

/** A notification of the session (C4, C5): its kind and its detail. */
export type DesignNotification =
  | { kind: "select"; detail: { mockup: string; nodes: string[] } }
  | { kind: "hover"; detail: { mockup: string; node: string | null } }
  | { kind: "change"; detail: { kind: ChangeKind; mockup: string; edits: TextEdit[]; code: string } }
  | { kind: "insert"; detail: { mockup: string; node: string; element: string } }
  | { kind: "rename"; detail: { from: string; to: string } }
  | { kind: "active"; detail: { mockup: string } }
  | { kind: "section"; detail: { section: number | null } }
  | { kind: "diagnostics"; detail: { mockup: string; diagnostics: Diagnostic[] } };

export type DesignNotificationKind = DesignNotification["kind"];

/** A listener of {@link DesignSession.subscribe}. */
export type DesignListener = (notification: DesignNotification) => void;

/**
 * The DOM event each notification kind a component dispatches to its host becomes (C7): bubbling and
 * composed, with the notification's detail as the event's `detail`. `hover`, `active` and `section`
 * (the current section, R-TOOL-014.C11) stay inside the design tools.
 */
export const DESIGN_EVENTS = {
  select: "mockitdown-select",
  change: "mockitdown-change",
  insert: "mockitdown-insert",
  rename: "mockitdown-rename",
  diagnostics: "mockitdown-diagnostics",
} as const satisfies Partial<Record<DesignNotificationKind, string>>;

/**
 * What a drag carries (R-TOOL-005.C1): an element or struct of the gallery, inserted as `code`, or
 * sibling view nodes of a mockup, moved.
 */
export type DragSource =
  | { kind: "element"; name: string; code: string }
  | { kind: "nodes"; mockup: string; nodes: string[] };

/** Where a drop goes: before statement child `index` of `parent` (a node id), or of the top level with null. */
export interface DropPosition {
  parent: string | null;
  index: EditIndex;
}

/** Where a drop over an outline row goes relative to the row's node (R-TOOL-005.C2). */
export type DropZone = "before" | "inside" | "after";

/** Whether a drop may go to a position: `{ok: true}`, or the sentence saying why not (R-TOOL-005.C4). */
export type DropCheck = { ok: true } | { ok: false; reason: string };

/** Calls that place their content in their parent's: the role rules of the element above them apply. */
export const TRANSPARENT = new Set(["ForEach"]);

/** What `cut` returns: the applied removal and the text it copied (R-EDIT-008.C4). */
export type CutResult = EditResult & { text: string };

/** Text edits a command makes beside its edit operations (the struct `extractComponent` declares). */
export interface TextStep {
  op: "text";
  edits: TextEdit[];
}

/**
 * One operation of a command, made from the tree as the command's earlier operations left it and the
 * views they inserted so far.
 */
export type OpOf = (tree: SyntaxTree, inserted: readonly string[]) => EditOp | TextStep | EditRefusal;

/** The selection after a command: ids, the inserted views, or ids read from the tree it made. */
export type SelectAfter = readonly string[] | "inserted" | ((tree: SyntaxTree, inserted: readonly string[]) => string[]);

/** A planned command: its operations and the selection after it. */
export interface CommandPlan {
  ops: OpOf[];
  select: SelectAfter;
}

/** The names of the session's commands (R-EDIT-009.C8), in menu order. */
export type CommandName =
  | "delete" | "duplicate" | "cut" | "copy" | "paste" | "moveUp" | "moveDown"
  | "wrap" | "unwrap" | "convert" | "extractComponent" | "newMockup" | "duplicateMockup" | "deleteMockup"
  | "newSection" | "deleteSection" | "undo" | "redo";

/**
 * A command as a host's menu shows it (R-EDIT-009.C8): its name for {@link DesignSession.run}, its label,
 * the composite designer's shortcut (`Mod` is Cmd on macOS, Ctrl elsewhere; null for none) and whether
 * it is enabled for the current selection.
 */
export interface DesignCommand {
  name: CommandName;
  label: string;
  shortcut: string | null;
  enabled: boolean;
}

/**
 * The arguments of {@link DesignSession.run}: `name` for wrap, convert, extract and newSection, `text`
 * for paste, `mockup` for duplicateMockup and deleteMockup (default: the active mockup), `section` for
 * deleteSection (default: the current section).
 */
export interface CommandArgs {
  name?: string;
  text?: string;
  mockup?: string;
  section?: number;
  code?: string;
  options?: Record<string, unknown>;
}

/**
 * What a host's prompt for a command's `{name}` offers (R-EDIT-009.C13): the value to prefill and the
 * names to suggest.
 */
export interface CommandChoices {
  value: string;
  choices: string[];
}

/** The element wrap's menu entry and shortcut wrap in (R-EDIT-009.C9). */
export const WRAP_DEFAULT = "VStack";

export const COMMANDS: readonly { name: CommandName; label: string; shortcut: string | null }[] = [
  { name: "delete", label: "Delete", shortcut: "Delete" },
  { name: "duplicate", label: "Duplicate", shortcut: "Mod+D" },
  { name: "cut", label: "Cut", shortcut: "Mod+X" },
  { name: "copy", label: "Copy", shortcut: "Mod+C" },
  { name: "paste", label: "Paste", shortcut: "Mod+V" },
  { name: "moveUp", label: "Move Up", shortcut: "Alt+ArrowUp" },
  { name: "moveDown", label: "Move Down", shortcut: "Alt+ArrowDown" },
  { name: "wrap", label: "Wrap in Stack", shortcut: "Mod+G" },
  { name: "unwrap", label: "Unwrap", shortcut: "Mod+Shift+G" },
  { name: "convert", label: "Convert To…", shortcut: null },
  { name: "extractComponent", label: "Extract Component…", shortcut: null },
  { name: "newMockup", label: "New Mockup", shortcut: null },
  { name: "duplicateMockup", label: "Duplicate Mockup", shortcut: null },
  { name: "deleteMockup", label: "Delete Mockup", shortcut: null },
  { name: "newSection", label: "New Section", shortcut: null },
  { name: "deleteSection", label: "Delete Section", shortcut: null },
  { name: "undo", label: "Undo", shortcut: "Mod+Z" },
  { name: "redo", label: "Redo", shortcut: "Mod+Shift+Z" },
];

/** An element name as `setName` takes it (R-EDIT-003.C12). */
export const ELEMENT_NAME = /^\p{Lu}[\p{L}\p{N}_]*(?:\.\p{Lu}[\p{L}\p{N}_]*)*$/u;
/** A component name: an identifier beginning with an uppercase letter (R-EDIT-009.C7). */
export const COMPONENT_NAME = /^\p{Lu}[\p{L}\p{N}_]*$/u;

/** A refused session request: why. */
export interface Refused {
  error: string;
}

/**
 * How a change enters the undo history (R-EDIT-007.C4): a change with the same `coalesce` key as the
 * latest step, for the same mockup and of the same kind, made within {@link COALESCE_MS} of that step's
 * last change and with no undo or redo in between, is merged into it. Without a key a change is a step
 * of its own.
 */
export interface HistoryOptions {
  coalesce?: string;
}

/** How long after a step's last change a change with its coalescing key still merges into it (R-EDIT-007.C4). */
export const COALESCE_MS = 1000;
/** How many steps the undo history keeps by default, the oldest dropped first (R-EDIT-007.C9). */
export const HISTORY_LIMIT = 200;

/** Options of a session. */
export interface DesignSessionOptions {
  /**
   * Render options under every mockup's own (`import_resolver`, `asset_base`, …), used when the session
   * checks a mockup for its diagnostics.
   */
  renderOptions?: Partial<RenderOptions>;
  /**
   * The size of a mockup's frame in canvas units, for placing a new mockup (R-TOOL-012.C8); the
   * canvas sets it as {@link DesignSession.measure}.
   */
  measure?: FrameMeasure;
  /** The clock coalescing reads, in milliseconds (default `Date.now`); tests give a fake one. */
  now?: () => number;
  /** How many steps the undo history keeps (default and minimum {@link HISTORY_LIMIT}). */
  historyLimit?: number;
}

/**
 * What a step changed: a change kind (R-EDIT-006.C5), or `rename` for a step that renamed its mockup
 * (R-TOOL-012.C7), which notifies `rename` rather than `change` when it is undone and redone.
 */
export type StepKind = Exclude<ChangeKind, "sections"> | "rename";

/**
 * A mockup as one step of the history sees it: its name, code and last valid tree, its options and
 * position, and for a step of kind `mockups` the document's list of mockups.
 */
export interface Snapshot {
  name: string;
  list?: DesignMockup[];
  code: string;
  tree: SyntaxTree | null;
  options: Record<string, unknown> | undefined;
  x: number;
  y: number;
}

/**
 * The active mockup and its selection on one side of a step. Steps hold mockups as objects, not names,
 * so that a rename leaves the steps before it pointing at the right mockup.
 */
export interface Place {
  active: DesignMockup | null;
  nodes: string[];
}

/** One step of the undo history (R-EDIT-007.C1): a mockup's, or the sections'. */
export type Step = MockupStep | SectionStep;

/** A step that changed one mockup, or the list of mockups. */
export interface MockupStep {
  mockup: DesignMockup;
  kind: StepKind;
  before: Snapshot;
  after: Snapshot;
  /** The text edits from `before.code` to `after.code` (redo notifies them) … */
  edits: TextEdit[];
  /** … and their inverse, from `after.code` back to `before.code` (undo notifies it). */
  inverse: TextEdit[];
  placeBefore: Place;
  placeAfter: Place;
  key: string | undefined;
  /** When the step's last change was made. */
  time: number;
}

/**
 * The sections and the frames' positions on one side of a section step (R-TOOL-014.C3): the document's
 * list of sections (undefined when it had none) with each section's own values, and every mockup's
 * position. Sections are held as objects, so that a key order read with them is kept.
 */
export interface SectionsSnapshot {
  list: DesignSection[] | undefined;
  values: [DesignSection, { name: string; x: number; y: number; w: number; h: number }][];
  frames: [DesignMockup, number, number][];
}

/** A step that changed the sections, and the frames a moved section carried. */
export interface SectionStep {
  mockup: null;
  kind: "sections";
  before: SectionsSnapshot;
  after: SectionsSnapshot;
  placeBefore: Place;
  placeAfter: Place;
  key: undefined;
  time: number;
}

/** A change being made: what the step will hold of the state before it. */
export interface Pending {
  mockup: DesignMockup;
  kind: StepKind;
  before: Snapshot;
  place: Place;
  key: string | undefined;
}

/** What the session keeps of one mockup. */
export interface MockupState {
  /** The code the tree and the diagnostics were made from. */
  code: string;
  /** The last valid tree (C2): from this code, or from earlier code when this does not parse. */
  tree: SyntaxTree | null;
  diagnostics: Diagnostic[];
}

/** The size of a mockup's frame on the canvas in canvas units, or null when it is not drawn. */
export type FrameMeasure = (name: string) => { w: number; h: number } | null;
