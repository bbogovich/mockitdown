/**
 * The design session (R-EDIT-006): one plain object that the design-tool components share. It holds a
 * design document, the active mockup, the selection (sibling view nodes of the active mockup), the
 * hovered node and, per mockup, its last valid syntax tree and its current diagnostics, and it tells
 * its listeners about every state change (C4, C5). It touches no DOM (A-WEB-4.K1): the components turn
 * its notifications into DOM events (C7, {@link DESIGN_EVENTS}).
 *
 * A mockup's code changes only through the session (A-WEB-4.K2): {@link DesignSession.apply} for an
 * edit operation, {@link DesignSession.setCode} for code typed as text. The document is the live
 * object the session was given; write it with `writeDesign(session.document)`.
 *
 * Every change is a step of the session's undo history (R-EDIT-007): {@link DesignSession.undo} and
 * {@link DesignSession.redo} revert and reapply one step with the selection from before and after it,
 * and changes made with one coalescing key in quick succession form one step.
 *
 * The session's parts, none of which imports this module: `session-types.ts` (types, constants),
 * `session-helpers.ts` (pure helpers), `command-plans.ts` (the commands' planners, reading the session
 * through `PlanContext`), `drop-checks.ts` (drag and drop), `history.ts` (the undo history, restoring
 * through `HistoryHost`), `mockup-ops.ts` (each mockup's state and the mockup operations, through
 * `MockupHost`) and `section-ops.ts` (the sections, through `SectionHost`). Only the session calls them,
 * so it stays the single owner of every editing rule (A-WEB-5.K2); this module re-exports the public names.
 */

import type { Diagnostic } from "../core/diagnostics.js";
import { edit, nodeCode, stringLiteral, type EditIndex, type EditOp, type EditRefusal, type EditResult } from "../core/syntax/edit.js";
import { firstText } from "../core/syntax/sample.js";
import { reparse, type SyntaxTree, type TextEdit, type ViewNode } from "../core/syntax/tree.js";
import {
  planChoices, planConvert, planDuplicate, planExtract, planMove, planPaste, planUnwrap, planWrap, selectedNodes, selectionCommands,
} from "./command-plans.js";
import { checkDropIn, childrenIn, containerIn, dropPositionIn } from "./drop-checks.js";
import { History } from "./history.js";
import { findMockup, mockupOptions, mockupPack, type DesignDocument, type DesignMockup, type DesignSection, type DesignView } from "./document.js";
import { NEW_MOCKUP_CODE } from "./frames.js";
import type { CanvasBox, CanvasView } from "./canvas.js";
import * as mockupOps from "./mockup-ops.js";
import { MockupStates, type MockupHost } from "./mockup-ops.js";
import { saveView, Sections } from "./section-ops.js";
import {
  afterDelete, diff, insertedNode, rangeSelection, sameList, siblingGroup, toggledSelection,
} from "./session-helpers.js";
import {
  COMMANDS, HISTORY_LIMIT, WRAP_DEFAULT,
  type CommandArgs, type CommandChoices, type CommandName, type CommandPlan, type CutResult, type DesignCommand, type DesignListener, type DesignNotification,
  type DesignSessionOptions, type DragSource, type DropCheck, type DropPosition, type DropZone, type FrameMeasure, type HistoryOptions,
  type MockupState, type OpOf, type Place, type Refused, type SelectAfter,
} from "./session-types.js";

export {
  COALESCE_MS, DESIGN_EVENTS, HISTORY_LIMIT, WRAP_DEFAULT,
  type ChangeKind, type CommandArgs, type CommandChoices, type CommandName, type CutResult, type DesignCommand, type DesignListener, type DesignNotification,
  type DesignNotificationKind, type DesignSessionOptions, type DragSource, type DropCheck, type DropPosition, type DropZone, type FrameMeasure,
  type HistoryOptions, type Refused,
} from "./session-types.js";

/** The shared state of the design tools (C1). */
export class DesignSession {
  /**
   * How big each mockup's frame is (R-TOOL-012.C8): set by a canvas showing the session, null when
   * none does; a mockup it does not measure is as wide and high as its options' `width` and `height`,
   * else 0.
   */
  measure: FrameMeasure | null;
  /** The design document: the live object, changed in place by the session. */
  readonly document: DesignDocument;
  /** Each mockup's last valid tree and diagnostics (C2; `mockup-ops.ts`). */
  private readonly states: MockupStates;
  private readonly listeners = new Set<DesignListener>();
  private activeName: string | null;
  private selected: string[] = [];
  private hoveredId: string | null = null;
  /** The undo history (R-EDIT-007), which restores a step through this session. */
  private readonly history: History;
  /** What the mockup operations (`mockup-ops.ts`) read and call of this session. */
  private readonly host: MockupHost;
  /** The sections and the current section (R-TOOL-014.C11; `section-ops.ts`). */
  private readonly sectionOps: Sections;

  /**
   * A session over `document`. The active mockup is the one the document's `view.active` names, else
   * the first mockup, else none. Mockups are parsed when first needed (C2).
   */
  constructor(document: DesignDocument, options: DesignSessionOptions = {}) {
    this.document = document;
    this.states = new MockupStates(document, options.renderOptions ?? {}, (n) => this.notify(n));
    this.measure = options.measure ?? null;
    const now = options.now ?? Date.now;
    this.history = new History({
      now: () => now(),
      place: () => this.place(),
      snapshot: (mockup, list) => mockupOps.snapshot(this.host, mockup, list),
      restore: (step, snap, place, edits) => mockupOps.restore(this.host, step, snap, place, edits),
      restoreSections: (snap) => this.sectionOps.restore(snap),
    }, options.historyLimit ?? HISTORY_LIMIT);
    const box = (m: DesignMockup): CanvasBox => mockupOps.frameBox(m, this.measure);
    const notify = (n: DesignNotification): void => this.notify(n);
    const place = (): Place => this.place();
    this.host = {
      document, history: this.history, box, notify, place,
      active: () => this.activeName,
      setActiveName: (name) => void (this.activeName = name),
      activate: (name) => void this.setActive(name),
      selection: () => this.selected,
      hovered: () => this.hoveredId,
      selectNow: (mockup, nodes) => this.selectNow(mockup, nodes),
      afterCodeChange: (name, state) => this.afterCodeChange(name, state),
      unhover: (mockup) => this.unhover(mockup),
      mockup: (name) => this.mockup(name),
      tree: (name) => this.tree(name),
      states: this.states,
    };
    this.sectionOps = new Sections({
      document, history: this.history, box, notify, place,
      activeMockup: () => (this.activeName === null ? null : this.mockup(this.activeName)),
    });
    const viewActive = document.view?.active;
    this.activeName = typeof viewActive === "string" && findMockup(document, viewActive)
      ? viewActive
      : document.mockups[0]?.name ?? null;
  }

  // --- reading ------------------------------------------------------------------------------------

  /** The name of the active mockup, or null when the document has none. */
  get active(): string | null {
    return this.activeName;
  }

  /** The selected node ids of the active mockup, siblings in source order of selection (C1, C10). */
  get selection(): readonly string[] {
    return this.selected;
  }

  /** Whether a step can be undone (R-EDIT-007.C8). */
  get canUndo(): boolean {
    return this.history.canUndo;
  }

  /** Whether a step can be redone (R-EDIT-007.C8). */
  get canRedo(): boolean {
    return this.history.canRedo;
  }

  /** The hovered node id of the active mockup, or null. */
  get hovered(): string | null {
    return this.hoveredId;
  }

  /** The mockup of this name, or null. */
  mockup(name: string): DesignMockup | null {
    return findMockup(this.document, name);
  }

  /** A mockup's code, or null when there is no such mockup. */
  code(name: string): string | null {
    return this.mockup(name)?.code ?? null;
  }

  /** A mockup's render options (R-EDIT-005.C9), or null. */
  options(name: string): Record<string, unknown> | null {
    return mockupOptions(this.document, name);
  }

  /** A mockup's last valid tree (C2): null when there is no such mockup or its code never parsed. */
  tree(name: string): SyntaxTree | null {
    return this.state(name)?.tree ?? null;
  }

  /** A mockup's current diagnostics (empty when there is no such mockup). */
  diagnostics(name: string): Diagnostic[] {
    return this.state(name)?.diagnostics ?? [];
  }

  /**
   * Whether a mockup's current code parses (R-TOOL-009.C3): its last valid tree is the tree of its code.
   * While it does not, the visual tools show {@link validCode} read-only and every edit is refused.
   */
  parses(name: string): boolean {
    const state = this.state(name);
    return !!state?.tree && state.tree.source === state.code;
  }

  /**
   * The code of a mockup's last valid tree (R-TOOL-009.C3): its code while it parses, else the code it
   * last parsed from, else (it never parsed) its code; null when there is no such mockup.
   */
  validCode(name: string): string | null {
    const state = this.state(name);
    if (!state) return null;
    return state.tree?.source ?? state.code;
  }

  /**
   * The innermost view node of a mockup whose span holds `offset` (R-TOOL-009.C4, R-EDIT-001.C8), or
   * null: none holds it, or the mockup's code does not parse (its tree's offsets are not the code's).
   */
  nodeAt(name: string, offset: number): string | null {
    if (!this.parses(name)) return null;
    return this.tree(name)?.atOffset(offset)?.id ?? null;
  }

  /**
   * The span the selected nodes of the active mockup cover in its code (R-TOOL-009.C6): from the first
   * one's start to the last one's end, or null when nothing is selected or the code does not parse.
   */
  selectionSpan(): { start: number; end: number } | null {
    const name = this.activeName;
    if (name === null || !this.selected.length || !this.parses(name)) return null;
    const tree = this.tree(name)!;
    const nodes = this.selected.map((id) => tree.byId(id)).filter((n): n is ViewNode => !!n);
    if (!nodes.length) return null;
    return { start: Math.min(...nodes.map((n) => n.span.start)), end: Math.max(...nodes.map((n) => n.span.end)) };
  }

  /**
   * The diagnostics a mockup would have with `code` instead of its own (C17), without changing
   * anything: what the inspector compares before it applies a value (R-TOOL-007.C9).
   */
  diagnosticsOf(name: string, code: string): Diagnostic[] {
    return this.mockup(name) ? this.states.check(name, code) : [];
  }

  /**
   * The id of the view node with this ordinal (`n3` or 3) in the mockup's current tree, or null (C9):
   * the node an element of an edit-mode rendering (`data-mkd-node`, R-EDIT-004.C4) stands for.
   */
  nodeFor(mockup: string, ordinal: string | number): string | null {
    return this.tree(mockup)?.byOrdinal(ordinal)?.id ?? null;
  }

  // --- listening ----------------------------------------------------------------------------------

  /** Register a listener for every notification (C4); the returned function removes it. */
  subscribe(listener: DesignListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  // --- changing -----------------------------------------------------------------------------------

  /** Make a mockup the active one; the selection and the hover are cleared. */
  setActive(name: string): { mockup: string } | Refused {
    if (!this.mockup(name)) return { error: `there is no mockup named ${JSON.stringify(name)}` };
    if (name === this.activeName) return { mockup: name };
    this.activeName = name;
    this.notify({ kind: "active", detail: { mockup: name } });
    if (this.selected.length) this.selectNow(name, []);
    this.unhover(name);
    return { mockup: name };
  }

  /**
   * Replace the selection with nodes of the active mockup (C10): ids of its current tree, all siblings
   * (children of one node, or statements of the top level or of one struct body). An empty list clears
   * it; a node named twice counts once.
   */
  select(ids: readonly string[]): { selection: string[] } | Refused {
    const name = this.activeName;
    if (name === null) return { error: "there is no active mockup" };
    const tree = this.tree(name);
    const nodes: ViewNode[] = [];
    for (const id of new Set(ids)) {
      const node = tree?.byId(id);
      if (!node) return { error: `${JSON.stringify(id)} is not a node of mockup ${JSON.stringify(name)}` };
      nodes.push(node);
    }
    const group = nodes.length ? siblingGroup(tree!, nodes[0]) : null;
    for (const n of nodes.slice(1)) {
      if (siblingGroup(tree!, n) !== group) return { error: `${nodes[0].ordinal} and ${n.ordinal} are not siblings` };
    }
    const selection = nodes.map((n) => n.id);
    if (!sameList(selection, this.selected)) this.selectNow(name, selection);
    return { selection: [...selection] };
  }

  /** Set the hovered node of the active mockup (an id of its current tree), or clear it with null. */
  hover(id: string | null): { node: string | null } | Refused {
    const name = this.activeName;
    if (name === null) return { error: "there is no active mockup" };
    if (id !== null && !this.tree(name)?.byId(id)) return { error: `${JSON.stringify(id)} is not a node of mockup ${JSON.stringify(name)}` };
    if (id !== this.hoveredId) {
      this.hoveredId = id;
      this.notify({ kind: "hover", detail: { mockup: name, node: id } });
    }
    return { node: id };
  }

  /**
   * Apply an edit operation (R-EDIT-002, R-EDIT-003) to the active mockup (C3): its code becomes the
   * edited source and its tree the edited tree, whose untouched nodes keep their ids; the selection
   * keeps the nodes that still exist. One `change` notification follows (C6), then `insert` for an
   * insert, `select` and `hover` when they lost a node, and `diagnostics` when those changed. A refused
   * operation changes nothing; an operation on code that does not parse is refused.
   */
  apply(op: EditOp, history: HistoryOptions = {}): EditResult | EditRefusal {
    return this.applyOp(op, undefined, history);
  }

  /**
   * Delete the selected nodes as one change (R-EDIT-002.C6; Delete and Backspace, R-TOOL-003.C11) and
   * select the statement after them ({@link afterDelete}): one `change`, then one `select`. Refused,
   * changing nothing, when nothing is selected or the remove operation is refused.
   */
  delete(): EditResult | EditRefusal {
    const name = this.activeName;
    if (name === null) return { error: "there is no active mockup", diagnostics: [] };
    if (!this.selected.length) return { error: "nothing is selected", diagnostics: [] };
    return this.applyOp({ op: "remove", nodes: [...this.selected] }, afterDelete(this.tree(name), this.selected));
  }

  /**
   * Insert one view's code as the last child of `parent` (a node id of the active mockup), by default of
   * the first selected node, else at the end of the mockup's top level (`parent` null), the command
   * behind the gallery's Add (R-TOOL-004.C8). The new node becomes the selection: one `change`, then
   * `insert`, then `select`. Refused, changing nothing, as {@link apply} refuses an insert.
   */
  insert(code: string, parent?: string | null, index: EditIndex = "end"): EditResult | EditRefusal {
    const at = parent === undefined ? this.selected[0] ?? null : parent;
    return this.applyOp({ op: "insert", parent: at, index, code }, "inserted");
  }

  /**
   * Move sibling nodes of the active mockup before statement child `index` of `parent` (null: the top
   * level) as one change (R-EDIT-002.C8); the moved nodes keep their ids and become the selection.
   */
  move(nodes: readonly string[], parent: string | null, index: EditIndex): EditResult | EditRefusal {
    return this.applyOp({ op: "move", nodes: [...nodes], parent, index }, [...nodes]);
  }

  /**
   * The text a node of the active mockup opens for inline editing after its insertion (R-TOOL-006.C2):
   * its first positional argument when that is a string literal without interpolation, else null.
   */
  firstText(node: string): string | null {
    const tree = this.activeName === null ? null : this.tree(this.activeName);
    const n = tree?.byId(node);
    return n ? firstText(n) : null;
  }

  /**
   * Set a node's first text (R-TOOL-006.C3): its first positional argument becomes the string literal
   * of `text` through `setArgument` (R-EDIT-003.C1), as one change of its own. The same text changes
   * nothing (no edits, no notification); a node without a first text is refused.
   */
  setText(node: string, text: string, history: HistoryOptions = {}): EditResult | EditRefusal {
    const name = this.activeName;
    const tree = name === null ? null : this.tree(name);
    const n = tree?.byId(node);
    if (!tree || !n) return { error: `${JSON.stringify(node)} is not a node of the active mockup`, diagnostics: [] };
    const current = firstText(n);
    if (current === null) return { error: `${n.ordinal} has no text as its first argument`, diagnostics: [] };
    if (typeof text !== "string") return { error: "text must be a string", diagnostics: [] };
    if (text === current) return { edits: [], source: tree.source, tree };
    return this.applyOp({ op: "setArgument", node, label: null, position: 0, value: stringLiteral(text) }, undefined, history);
  }

  // --- commands on the selection (R-EDIT-008) -----------------------------------------------------

  /** Shift-click (C8): select the siblings from the selection's first node to `node` ({@link rangeSelection}). */
  selectRange(node: string): { selection: string[] } | Refused {
    const found = this.clicked(node);
    if ("error" in found) return found;
    return this.select(rangeSelection(found.tree, this.selected, found.target));
  }

  /** Cmd/Ctrl-click (C8): add `node` to the selection or remove it from it ({@link toggledSelection}). */
  toggleSelected(node: string): { selection: string[] } | Refused {
    const found = this.clicked(node);
    if ("error" in found) return found;
    return this.select(toggledSelection(found.tree, this.selected, found.target));
  }

  /**
   * The selected nodes' code (C3): each node's source text from its leading comment lines to its end,
   * re-indented to column 0 by its first line, in source order, joined by line feeds; empty when
   * nothing is selected. Changes nothing.
   */
  copy(): string {
    const name = this.activeName;
    const tree = name === null ? null : this.tree(name);
    if (!tree) return "";
    return selectedNodes(this, tree).map((n) => nodeCode(tree, n)).join("\n");
  }

  /**
   * Copy the selected nodes and remove them as one step (C4), selecting as {@link delete} does; the
   * result carries the copied text. Refused, changing nothing, as `delete` is.
   */
  cut(): CutResult | EditRefusal {
    const text = this.copy();
    const r = this.delete();
    if ("error" in r) return r;
    return { ...r, text };
  }

  /** Insert a copy of each selected node directly after it (C1, C2: `.id("x")` becoming `x-copy`), as one step, and select the copies. */
  duplicate(): EditResult | EditRefusal {
    return this.runPlan((tree) => planDuplicate(this, tree));
  }

  /**
   * Insert the views `text` holds (C5, C11), in order, as one step, and select them: inside the one
   * selected container that accepts them, else after the last selected node, else at the end of the top
   * level. Text that does not parse or holds anything but views is refused, recording no step (C6).
   */
  paste(text: string): EditResult | EditRefusal {
    return this.runPlan((tree, pack) => planPaste(this, tree, pack, text));
  }

  /** Move the selected nodes one position up among their siblings (C7); at the first position nothing, and no step. */
  moveUp(): EditResult | EditRefusal {
    return this.runPlan((tree) => planMove(this, tree, -1));
  }

  /** Move the selected nodes one position down among their siblings (C7); at the last position nothing, and no step. */
  moveDown(): EditResult | EditRefusal {
    return this.runPlan((tree) => planMove(this, tree, 1));
  }

  // --- restructuring commands (R-EDIT-009) --------------------------------------------------------

  /** Wrap the selected siblings in one new call `<name> { … }` (C1, C2; {@link planWrap}) as one step, and select it. */
  wrap(name: string): EditResult | EditRefusal {
    return this.runPlan((tree, pack) => planWrap(this, tree, pack, name));
  }

  /** Replace the one selected node by its statement children (C3, C11; {@link planUnwrap}) as one step, and select them. */
  unwrap(): EditResult | EditRefusal {
    return this.runPlan((tree, pack) => planUnwrap(this, tree, pack));
  }

  /** Replace the one selected node's element name by `name` (C4, C5; {@link planConvert}) as one step, and select it. */
  convert(name: string): EditResult | EditRefusal {
    return this.runPlan((tree, pack) => planConvert(this, tree, pack, name));
  }

  /** Declare `struct <name>: View` holding the selected nodes and call it in their place (C6, C7; {@link planExtract}), as one step. */
  extractComponent(name: string): EditResult | EditRefusal {
    return this.runPlan((tree, pack) => planExtract(this, tree, pack, name));
  }

  /**
   * The session's commands for a host's menus (C8): every command in menu order with its label, its
   * shortcut in the composite designer and whether it is enabled for the current selection — wrap for
   * {@link WRAP_DEFAULT}, convert for one selected element of the pack, extract for a selection it could
   * extract under a free name, paste whenever the active mockup's code parses; newMockup always,
   * duplicateMockup and deleteMockup whenever there is an active mockup (R-TOOL-013.C4), newSection
   * whenever there is an active mockup and deleteSection whenever a section is current (R-TOOL-014.C13).
   */
  get commands(): DesignCommand[] {
    const name = this.activeName;
    const state = name === null ? null : this.state(name);
    const tree = state && state.tree && state.tree.source === state.code ? state.tree : null;
    const pack = name === null ? "base" : mockupPack(this.document, name) ?? "base";
    const onSelection = tree ? selectionCommands(this, tree, pack) : () => false;
    const enabled = (c: CommandName): boolean => {
      if (c === "undo") return this.canUndo;
      if (c === "redo") return this.canRedo;
      if (c === "newMockup") return true;
      if (c === "duplicateMockup" || c === "deleteMockup" || c === "newSection") return name !== null;
      if (c === "deleteSection") return this.currentSection !== null;
      return onSelection(c);
    };
    return COMMANDS.map((c) => ({ ...c, enabled: enabled(c.name) }));
  }

  /**
   * What a prompt for the `{name}` of `command` offers (C13): for wrap, `VStack` and the containers the
   * pack accepts at the selection that accept it; for convert, the pack's other elements of the one
   * selected element's role; for extractComponent, a free `Component<n>`; `{value: "", choices: []}`
   * for any other command. The designer's commands menu fills its inline prompt from it.
   */
  commandChoices(command: string): CommandChoices {
    const name = this.activeName;
    const state = name === null ? null : this.state(name);
    const tree = state && state.tree && state.tree.source === state.code ? state.tree : null;
    const pack = name === null ? "base" : mockupPack(this.document, name) ?? "base";
    return planChoices(this, tree, pack, command);
  }

  /**
   * Run a command by its name (C8) with its arguments: `{name}` for wrap (default {@link WRAP_DEFAULT}),
   * convert and extractComponent, `{text}` for paste, `{mockup}` for duplicateMockup and deleteMockup
   * (newMockup: `{code, options}`, else a `VStack`), `{name}` for newSection and `{section}` for deleteSection
   * (R-TOOL-014.C13). Returns what the command's method returns; copy returns
   * `{text}`. An unknown name is refused.
   */
  run(command: string, args: CommandArgs = {}): EditResult | EditRefusal | CutResult | { text: string } | { mockup: string } | { mockup: string; edits: TextEdit[] } | { section: number } | Refused {
    const a = args ?? {};
    switch (command) {
      case "delete": return this.delete();
      case "duplicate": return this.duplicate();
      case "cut": return this.cut();
      case "copy": return { text: this.copy() };
      case "paste": return this.paste(a.text as string);
      case "moveUp": return this.moveUp();
      case "moveDown": return this.moveDown();
      case "wrap": return this.wrap(a.name as string);
      case "unwrap": return this.unwrap();
      case "convert": return this.convert(a.name as string);
      case "extractComponent": return this.extractComponent(a.name as string);
      case "newMockup": return this.newMockup(a.code, a.options);
      case "duplicateMockup": return this.duplicateMockup(a.mockup);
      case "deleteMockup": return this.deleteMockup(a.mockup);
      case "newSection": return this.newSection(a.name as string);
      case "deleteSection": return this.deleteSection(a.section);
      case "undo": return this.undo();
      case "redo": return this.redo();
    }
    return { error: `unknown command ${JSON.stringify(command)}: expected ${COMMANDS.map((c) => c.name).join(", ")}` };
  }

  /** Plan a command on the active mockup's tree with its pack, and apply the plan as one step. */
  private runPlan(plan: (tree: SyntaxTree, pack: string) => CommandPlan | EditRefusal | EditResult): EditResult | EditRefusal {
    const name = this.activeName;
    const tree = name === null ? null : this.tree(name);
    if (name === null || !tree) return { error: "there is no active mockup", diagnostics: [] };
    const p = plan(tree, mockupPack(this.document, name) ?? "base");
    if ("error" in p || "edits" in p) return p;
    return this.applyOps(name, p.ops, p.select);
  }

  /** The node of the active mockup a click names, and its tree. */
  private clicked(node: string): { tree: SyntaxTree; target: ViewNode } | Refused {
    const name = this.activeName;
    if (name === null) return { error: "there is no active mockup" };
    const tree = this.tree(name);
    const target = tree?.byId(node);
    if (!tree || !target) return { error: `${JSON.stringify(node)} is not a node of mockup ${JSON.stringify(name)}` };
    return { tree, target };
  }

  /**
   * Apply a command's operations one after the other to the active mockup as one change and one step
   * (C10): one `change` whose single edit turns the code before into the code after, an `insert` per
   * inserted view, then the selection (`inserted`: the inserted views in source order). Nothing
   * changes when any operation is refused.
   */
  private applyOps(name: string, ops: readonly OpOf[], select: SelectAfter): EditResult | EditRefusal {
    const state = this.editable(name);
    if ("error" in state) return state;
    const start = state.tree!;
    let tree = start;
    const inserted: string[] = [];
    for (const make of ops) {
      const op = make(tree, inserted);
      if ("error" in op) return op;
      if (op.op === "text") {
        const t = reparse(tree, op.edits);
        if (!t.tree) return { error: "the edited source does not parse", diagnostics: t.diagnostics };
        tree = t.tree;
        continue;
      }
      const r = edit(tree, op);
      if ("error" in r) return r;
      if (op.op === "insert") {
        const n = insertedNode(tree, r.tree);
        if (n) inserted.push(n.id);
      }
      tree = r.tree;
    }
    if (tree.source === start.source) return { edits: [], source: start.source, tree: start };
    const edits = diff(start.source, tree.source);
    const final = tree;
    this.commit(name, state, final.source, final, edits, {}, () => {
      const added = inserted.map((id) => final.byId(id)).filter((n): n is ViewNode => !!n).sort((a, b) => a.first - b.first);
      for (const n of added) this.notify({ kind: "insert", detail: { mockup: name, node: n.id, element: n.name } });
      return select === "inserted" ? added.map((n) => n.id) : typeof select === "function" ? select(final, inserted) : select;
    });
    return { edits, source: final.source, tree: final };
  }

  /** A mockup's state when its code parses, else the refusal of an edit to it. */
  private editable(name: string): MockupState | EditRefusal {
    const state = this.state(name)!;
    if (state.tree && state.tree.source === state.code) return state;
    return { error: `the code of mockup ${JSON.stringify(name)} does not parse`, diagnostics: state.diagnostics.filter((d) => d.severity === "error") };
  }

  /** Make a mockup's code `source` (tree `tree`) one step: `change`, what `after` notifies, then the selection `after` returns. */
  private commit(name: string, state: MockupState, source: string, tree: SyntaxTree, edits: TextEdit[], history: HistoryOptions,
    after: () => readonly string[] | undefined): void {
    const mockup = this.mockup(name)!;
    const pending = this.history.begin(mockup, "code", history);
    mockup.code = source;
    state.code = source;
    state.tree = tree;
    const step = this.history.record(pending, edits);
    this.notify({ kind: "change", detail: { kind: "code", mockup: name, edits, code: source } });
    this.afterCodeChange(name, state, after());
    this.history.settle(step);
  }

  // --- drag and drop (R-TOOL-005): drop-checks.ts ------------------------------------------------

  /** The statement children of a node of the active mockup (null: of its top level) that a drop position's `index` counts, as ids. */
  childrenOf(parent: string | null): string[] {
    const tree = this.activeName === null ? null : this.tree(this.activeName);
    return tree ? childrenIn(tree, parent) : [];
  }

  /** Whether a node of the active mockup is a container that a drop in the view goes into (C3). */
  isContainer(node: string, pack: string): boolean {
    const tree = this.activeName === null ? null : this.tree(this.activeName);
    return !!tree && containerIn(tree, node, pack);
  }

  /** The drop position before, after or inside a node of the active mockup (C2), or a refusal. */
  dropPosition(node: string, zone: DropZone): DropPosition | Refused {
    const tree = this.activeName === null ? null : this.tree(this.activeName);
    if (!tree) return { error: `${JSON.stringify(node)} is not a node of the active mockup` };
    return dropPositionIn(tree, node, zone);
  }

  /** Whether a drag may drop at a position of the active mockup by the role rules of `pack` (C4); each refusal a sentence. */
  checkDrop(source: DragSource, position: DropPosition, pack: string): DropCheck {
    const name = this.activeName;
    const tree = name === null ? null : this.tree(name);
    return checkDropIn(name, tree, !!tree && this.parses(name!), source, position, pack);
  }


  /**
   * Drop a drag at a position of the active mockup (R-TOOL-005.C5, C6), checked as {@link checkDrop}
   * says with the role rules of `pack`: an element is inserted there and selected, nodes are moved
   * there and stay selected. One edit operation, so one `change`; nothing when refused.
   */
  drop(source: DragSource, position: DropPosition, pack: string): EditResult | EditRefusal {
    const check = this.checkDrop(source, position, pack);
    if (!check.ok) return { error: check.reason, diagnostics: [] };
    return source.kind === "element"
      ? this.insert(source.code, position.parent, position.index)
      : this.move(source.nodes, position.parent, position.index);
  }

  /**
   * Apply an operation; `select`, when given, is the selection after it (else the nodes kept), or
   * `inserted` for the node an insert added.
   */
  private applyOp(op: EditOp, select?: readonly string[] | "inserted", history: HistoryOptions = {}): EditResult | EditRefusal {
    const name = this.activeName;
    if (name === null) return { error: "there is no active mockup", diagnostics: [] };
    const state = this.editable(name);
    if ("error" in state) return state;
    const before = state.tree!;
    const result = edit(before, op);
    if ("error" in result) return result;
    if (result.edits.length === 0) return result;
    this.commit(name, state, result.source, result.tree, result.edits, history, () => {
      const node = op.op === "insert" ? insertedNode(before, result.tree) : null;
      if (node) this.notify({ kind: "insert", detail: { mockup: name, node: node.id, element: node.name } });
      return select === "inserted" ? (node ? [node.id] : undefined) : select;
    });
    return result;
  }

  /**
   * Replace a mockup's code with text (C2), as a code editor does: one `change` of kind `code` whose
   * single edit replaces the part that differs, the tree re-parsed from the last valid one.
   */
  setCode(name: string, code: string, history: HistoryOptions = {}): { edits: TextEdit[] } | Refused {
    return mockupOps.setCode(this.host, name, code, history);
  }

  /** Replace a mockup's render options (null removes them): a `change` of kind `options` with no edits. */
  setOptions(name: string, options: Record<string, unknown> | null, history: HistoryOptions = {}): { mockup: string } | Refused {
    return mockupOps.setOptions(this.host, name, options, history);
  }

  /** Move a mockup's frame on the canvas: a `change` of kind `move` with no edits. */
  moveMockup(name: string, x: number, y: number, history: HistoryOptions = {}): { mockup: string } | Refused {
    return mockupOps.moveMockup(this.host, name, x, y, history);
  }

  /**
   * Rename a mockup (R-TOOL-012.C4 to C7): refused for an empty name or one another mockup holds; one
   * `rename` `{from, to}` and one undo step, the active mockup and `view.active` following the name.
   */
  renameMockup(from: string, to: string): { mockup: string } | Refused {
    return mockupOps.renameMockup(this.host, from, to);
  }

  /**
   * Add a mockup `Mockup <n>` with `code` (default {@link NEW_MOCKUP_CODE}) and `options` beside the
   * active one (R-TOOL-012.C8, sizes from {@link measure}) and make it active; one undo step.
   */
  newMockup(code: string = NEW_MOCKUP_CODE, options?: Record<string, unknown>): { mockup: string } | Refused {
    return mockupOps.newMockup(this.host, code, options);
  }

  /** Copy a mockup, the active one by default, as `<name>-copy` beside it (R-TOOL-013.C5), and make the copy active; one undo step. */
  duplicateMockup(name?: string): { mockup: string } | Refused {
    return mockupOps.duplicateMockup(this.host, name);
  }

  /** Remove a mockup, the active one by default (R-TOOL-013.C4), the next one becoming active; one undo step. */
  deleteMockup(name?: string): { mockup: string } | Refused {
    return mockupOps.deleteMockup(this.host, name);
  }

  // --- sections and the view (R-TOOL-014): section-ops.ts ----------------------------------------

  /** The document's sections, in document order (none when it has no `sections`). */
  get sections(): readonly DesignSection[] {
    return this.sectionOps.list;
  }

  /** Add a section named `name` around the active mockup's frame (C2) and make it current; one undo step. */
  newSection(name: string): { section: number } | Refused {
    return this.sectionOps.add(name);
  }

  /** The current section's index (C11), which deleteSection removes by default; null when none is. */
  get currentSection(): number | null {
    return this.sectionOps.currentIndex;
  }

  /** Make section `index` (or none, with null) the current section (C11), notifying `section`; no undo step. */
  setCurrentSection(index: number | null): { section: number | null } | Refused {
    return this.sectionOps.setCurrent(index);
  }

  /** Delete section `index`, the current one by default (C12, C15), its frames left where they are; one undo step. */
  deleteSection(index?: number): { section: number } | Refused {
    return this.sectionOps.remove(index);
  }

  /** Move section `index` to `(x, y)` (C3) with the frames lying wholly inside it; one undo step. */
  moveSection(index: number, x: number, y: number): { section: number } | Refused {
    return this.sectionOps.move(index, x, y);
  }

  /** Give section `index` the box `box` (C3), its frames left where they are; one undo step. */
  resizeSection(index: number, box: CanvasBox): { section: number } | Refused {
    return this.sectionOps.resize(index, box);
  }

  /** Rename section `index` (C3); an empty name is refused. One undo step. */
  renameSection(index: number, name: string): { section: number } | Refused {
    return this.sectionOps.rename(index, name);
  }

  /**
   * Write a canvas's view and the active mockup to the document's `view` (C4) when either differs from
   * the one the document opens with (C5); no undo step, no notification. Returns the document's view.
   */
  saveView(view?: CanvasView): DesignView | undefined {
    return saveView(this.document, this.activeName, view);
  }

  // --- history (R-EDIT-007) -----------------------------------------------------------------------

  /**
   * Revert the latest step (C3): its mockup gets back its code, tree, options and position from before
   * it, and the active mockup and the selection are those from before it. One `change` of the step's
   * kind with the inverse edits (C7), then `active`, `select`, `hover` and `diagnostics` as they changed.
   */
  undo(): { mockup: string; edits: TextEdit[] } | Refused {
    return this.history.undo();
  }

  /** Reapply the step undone last (C3): the state and the selection from after it; one `change` (C7). */
  redo(): { mockup: string; edits: TextEdit[] } | Refused {
    return this.history.redo();
  }

  // --- internals ----------------------------------------------------------------------------------

  /** The active mockup and the selection as they are now: the history's {@link HistoryHost.place}. */
  private place(): Place {
    return { active: this.activeName === null ? null : this.mockup(this.activeName), nodes: [...this.selected] };
  }

  /** The state of a mockup, parsed when first needed or when its code changed outside the session. */
  private state(name: string): MockupState | null {
    const mockup = this.mockup(name);
    return mockup ? this.states.of(mockup) : null;
  }

  /** After a code change: drop the selected and hovered nodes that no longer exist, then the diagnostics. */
  private afterCodeChange(name: string, state: MockupState, select?: readonly string[]): void {
    if (name === this.activeName && state.tree) {
      const tree = state.tree;
      const kept = (select ?? this.selected).filter((id) => tree.byId(id));
      if (!sameList(kept, this.selected)) this.selectNow(name, kept);
      if (this.hoveredId !== null && !tree.byId(this.hoveredId)) this.unhover(name);
    }
    this.states.updateDiagnostics(name, state);
  }

  /** Set the selection, notifying `select` for mockup `mockup`. */
  private selectNow(mockup: string, nodes: string[]): void {
    this.selected = nodes;
    this.notify({ kind: "select", detail: { mockup, nodes: [...nodes] } });
  }

  /** Clear the hover, notifying `hover` for mockup `mockup`, when a node is hovered. */
  private unhover(mockup: string): void {
    if (this.hoveredId === null) return;
    this.hoveredId = null;
    this.notify({ kind: "hover", detail: { mockup, node: null } });
  }

  private notify(n: DesignNotification): void {
    for (const l of [...this.listeners]) l(n);
  }
}
