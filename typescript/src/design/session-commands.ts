/**
 * The command layer of a design session (R-EDIT-008, R-EDIT-009, A-WEB-4): the list of commands for a
 * host's menus, what a command's prompt offers, running a command by its name, and applying a command's
 * plan (`command-plans.ts`) as one step. Each is a function of the {@link CommandHost} its
 * `DesignSession` provides, called only by the session, so that the session stays the single owner of
 * every editing rule (A-WEB-5.K2): the host holds the state, and every change is committed to the
 * session's history and notified through the session.
 *
 * Imports the session's types and helpers, never `session.ts`; not exported from `mockitdown/design`.
 */

import { edit, type EditRefusal, type EditResult } from "../core/syntax/edit.js";
import { reparse, type SyntaxTree, type TextEdit, type ViewNode } from "../core/syntax/tree.js";
import { planChoices, selectionCommands, type PlanContext } from "./command-plans.js";
import { mockupPack, type DesignDocument } from "./document.js";
import { mockupPlatform } from "./platforms.js";
import { diff, insertedNode } from "./session-helpers.js";
import {
  COMMANDS,
  type CommandArgs, type CommandChoices, type CommandName, type CommandPlan, type CutResult, type DesignCommand, type DesignNotification,
  type HistoryOptions, type MockupState, type OpOf, type Refused, type SelectAfter,
} from "./session-types.js";

/** What running a command by its name returns: what the command's method returns, `{text}` for copy. */
export type CommandResult =
  | EditResult | EditRefusal | CutResult | { text: string } | { mockup: string } | { mockup: string; edits: TextEdit[] } | { section: number } | Refused;

/** The public members of a session that the command layer reads and calls. */
export interface CommandSession extends PlanContext {
  readonly document: DesignDocument;
  readonly active: string | null;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
  readonly currentSection: number | null;
  tree(name: string): SyntaxTree | null;
  parses(name: string): boolean;
  delete(): EditResult | EditRefusal;
  duplicate(): EditResult | EditRefusal;
  cut(): CutResult | EditRefusal;
  copy(): string;
  paste(text: string): EditResult | EditRefusal;
  moveUp(): EditResult | EditRefusal;
  moveDown(): EditResult | EditRefusal;
  wrap(name: string): EditResult | EditRefusal;
  unwrap(): EditResult | EditRefusal;
  convert(name: string): EditResult | EditRefusal;
  extractComponent(name: string): EditResult | EditRefusal;
  newMockup(code?: string, options?: Record<string, unknown>): { mockup: string } | Refused;
  duplicateMockup(name?: string): { mockup: string } | Refused;
  deleteMockup(name?: string): { mockup: string } | Refused;
  newSection(name: string): { section: number } | Refused;
  deleteSection(index?: number): { section: number } | Refused;
  undo(): { mockup: string; edits: TextEdit[] } | Refused;
  redo(): { mockup: string; edits: TextEdit[] } | Refused;
}

/** What the command layer reads and calls of its session. */
export interface CommandHost {
  readonly session: CommandSession;
  /** A mockup's state when its code parses, else the refusal of an edit to it. */
  editable(name: string): MockupState | EditRefusal;
  /** Make a mockup's code `source` (tree `tree`) one step: `change`, what `after` notifies, then the selection `after` returns. */
  commit(name: string, state: MockupState, source: string, tree: SyntaxTree, edits: TextEdit[], history: HistoryOptions,
    after: () => readonly string[] | undefined): void;
  notify(n: DesignNotification): void;
}

/** What the commands are judged on: the active mockup's name, its tree (null while its code does not parse) and its pack. */
function commandContext(session: CommandSession): { name: string | null; tree: SyntaxTree | null; pack: string } {
  const name = session.active;
  if (name === null) return { name, tree: null, pack: "base" };
  return { name, tree: session.parses(name) ? session.tree(name) : null, pack: mockupPack(session.document, name) ?? "base" };
}

/** The session's commands in menu order, each with whether it is enabled now (R-EDIT-009.C8). */
export function listCommands({ session }: CommandHost): DesignCommand[] {
  const { name, tree, pack } = commandContext(session);
  const onSelection = tree ? selectionCommands(session, tree, pack) : () => false;
  const enabled = (c: CommandName): boolean => {
    if (c === "undo") return session.canUndo;
    if (c === "redo") return session.canRedo;
    if (c === "newMockup") return true;
    if (c === "duplicateMockup" || c === "deleteMockup" || c === "newSection") return name !== null;
    if (c === "deleteSection") return session.currentSection !== null;
    return onSelection(c);
  };
  return COMMANDS.map((c) => ({ ...c, enabled: enabled(c.name) }));
}

/** What a prompt for the `{name}` of `command` offers (R-EDIT-009.C13; {@link planChoices}). */
export function commandChoices({ session }: CommandHost, command: string): CommandChoices {
  const { tree, pack } = commandContext(session);
  const platform = session.active === null ? null : mockupPlatform(session, session.active, pack);
  return planChoices(session, tree, pack, command, platform?.id ?? null);
}

/** Run a command by its name with its arguments (R-EDIT-009.C8), each through the session's method; an unknown name is refused. */
export function runCommand({ session }: CommandHost, command: string, args: CommandArgs): CommandResult {
  const a = args ?? {};
  switch (command) {
    case "delete": return session.delete();
    case "duplicate": return session.duplicate();
    case "cut": return session.cut();
    case "copy": return { text: session.copy() };
    case "paste": return session.paste(a.text as string);
    case "moveUp": return session.moveUp();
    case "moveDown": return session.moveDown();
    case "wrap": return session.wrap(a.name as string);
    case "unwrap": return session.unwrap();
    case "convert": return session.convert(a.name as string);
    case "extractComponent": return session.extractComponent(a.name as string);
    case "newMockup": return session.newMockup(a.code, a.options);
    case "duplicateMockup": return session.duplicateMockup(a.mockup);
    case "deleteMockup": return session.deleteMockup(a.mockup);
    case "newSection": return session.newSection(a.name as string);
    case "deleteSection": return session.deleteSection(a.section);
    case "undo": return session.undo();
    case "redo": return session.redo();
  }
  return { error: `unknown command ${JSON.stringify(command)}: expected ${COMMANDS.map((c) => c.name).join(", ")}` };
}

/** Plan a command on the active mockup's tree with its pack, and apply the plan as one step. */
export function runPlan(
  host: CommandHost, plan: (tree: SyntaxTree, pack: string) => CommandPlan | EditRefusal | EditResult,
): EditResult | EditRefusal {
  const name = host.session.active;
  const tree = name === null ? null : host.session.tree(name);
  if (name === null || !tree) return { error: "there is no active mockup", diagnostics: [] };
  const p = plan(tree, mockupPack(host.session.document, name) ?? "base");
  if ("error" in p || "edits" in p) return p;
  return applyOps(host, name, p.ops, p.select);
}

/**
 * Apply a command's operations one after the other to the active mockup as one change and one step
 * (R-EDIT-008.C10): one `change` whose single edit turns the code before into the code after, an
 * `insert` per inserted view, then the selection (`inserted`: the inserted views in source order).
 * Nothing changes when any operation is refused.
 */
function applyOps(host: CommandHost, name: string, ops: readonly OpOf[], select: SelectAfter): EditResult | EditRefusal {
  const state = host.editable(name);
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
  host.commit(name, state, final.source, final, edits, {}, () => {
    const added = inserted.map((id) => final.byId(id)).filter((n): n is ViewNode => !!n).sort((a, b) => a.first - b.first);
    for (const n of added) host.notify({ kind: "insert", detail: { mockup: name, node: n.id, element: n.name } });
    return select === "inserted" ? added.map((n) => n.id) : typeof select === "function" ? select(final, inserted) : select;
  });
  return { edits, source: final.source, tree: final };
}
