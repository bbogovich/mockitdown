/**
 * The undo history of a design session (R-EDIT-007): its steps, the cursor between the done and the
 * undone ones, the open step a coalescing change may still merge into, and the limit. It changes no
 * document and notifies nobody: it reads the session through {@link HistoryHost} and puts a step back
 * through the host's `restore` and `restoreSections`, which make the change and its notifications, so
 * that the session stays the single owner of every editing rule (A-WEB-5.K2).
 *
 * Imports the session's types and helpers, never `session.ts`; not exported from `mockitdown/design`.
 */

import type { TextEdit } from "../core/syntax/tree.js";
import type { DesignMockup } from "./document.js";
import { diff, sameSnapshot } from "./session-helpers.js";
import {
  COALESCE_MS, HISTORY_LIMIT,
  type HistoryOptions, type MockupStep, type Pending, type Place, type Refused, type SectionsSnapshot, type SectionStep, type Snapshot,
  type Step, type StepKind,
} from "./session-types.js";

/** What an undo or a redo returns: the mockup it changed and the edits it showed, or a refusal. */
export type Restored = { mockup: string; edits: TextEdit[] } | Refused;

/** What the history reads and calls of its session. */
export interface HistoryHost {
  /** The clock coalescing measures (C4). */
  now(): number;
  /** The active mockup and the selection, as they are now. */
  place(): Place;
  /** What a step keeps of a mockup (and, with `list`, of the document's list of mockups). */
  snapshot(mockup: DesignMockup, list: boolean): Snapshot;
  /** Put a step's mockup back to a snapshot and the active mockup and the selection back to a place. */
  restore(step: MockupStep, snap: Snapshot, place: Place, edits: TextEdit[]): Restored;
  /** Put the sections and the frames back to a snapshot. */
  restoreSections(snap: SectionsSnapshot): Restored;
}

/** The steps of a session's undo history and the cursor among them. */
export class History {
  private readonly host: HistoryHost;
  private readonly limit: number;
  private readonly steps: Step[] = [];
  /** How many steps of {@link steps} are done: the ones before it can be undone, the rest redone. */
  private cursor = 0;
  /** The step a coalescing change may still merge into: the latest, until an undo or a redo. */
  private open: Step | null = null;

  /** A history of at least {@link HISTORY_LIMIT} steps (C9). */
  constructor(host: HistoryHost, limit: number = HISTORY_LIMIT) {
    this.host = host;
    this.limit = Math.max(HISTORY_LIMIT, Math.floor(limit));
  }

  /** Whether a step can be undone (C8). */
  get canUndo(): boolean {
    return this.cursor > 0;
  }

  /** Whether a step can be redone (C8). */
  get canRedo(): boolean {
    return this.cursor < this.steps.length;
  }

  /**
   * Revert the latest step (C3) through the host; the cursor moves and the open step closes before
   * the host restores, so that a listener reads `canUndo` and `canRedo` right.
   */
  undo(): Restored {
    if (!this.canUndo) return { error: "there is nothing to undo" };
    const step = this.steps[--this.cursor]!;
    this.open = null;
    if (step.kind === "sections") return this.host.restoreSections(step.before);
    return this.host.restore(step, step.before, step.placeBefore, step.inverse);
  }

  /** Reapply the step undone last (C3) through the host. */
  redo(): Restored {
    if (!this.canRedo) return { error: "there is nothing to redo" };
    const step = this.steps[this.cursor++]!;
    this.open = null;
    if (step.kind === "sections") return this.host.restoreSections(step.after);
    return this.host.restore(step, step.after, step.placeAfter, step.edits);
  }

  /** A change of a mockup begins: what its step keeps of the state before it. */
  begin(mockup: DesignMockup, kind: StepKind, history: HistoryOptions, list = false): Pending {
    const key = typeof history?.coalesce === "string" ? history.coalesce : undefined;
    return { mockup, kind, before: this.host.snapshot(mockup, list), place: this.host.place(), key };
  }

  /**
   * The change is made (before its `change` is notified, so that a listener reads `canUndo` right):
   * merged into the open step when it coalesces with it (C4), else a new step that drops the steps that
   * could have been redone (C6) and, past the limit, the oldest (C9). Returns the step to settle.
   */
  record(p: Pending, edits: TextEdit[]): Step | null {
    const after = this.host.snapshot(p.mockup, p.before.list !== undefined);
    const time = this.host.now();
    const last = this.cursor > 0 ? this.steps[this.cursor - 1]! : null;
    if (p.key !== undefined && last && last.kind !== "sections" && last === this.open && this.cursor === this.steps.length
      && last.key === p.key && last.mockup === p.mockup && last.kind === p.kind && time - last.time <= COALESCE_MS) {
      last.after = after;
      last.time = time;
      last.edits = diff(last.before.code, after.code);
      last.inverse = diff(after.code, last.before.code);
      if (sameSnapshot(last.before, after)) {
        // The burst came back to where it started: no step is left.
        this.steps.pop();
        this.cursor--;
        this.open = null;
        return null;
      }
      return last;
    }
    const step: MockupStep = {
      mockup: p.mockup, kind: p.kind, before: p.before, after, edits: [...edits], inverse: diff(after.code, p.before.code),
      placeBefore: p.place, placeAfter: p.place, key: p.key, time,
    };
    this.push(step);
    return step;
  }

  /**
   * A change of the sections is made: a new step from the snapshots before and after it and the place
   * before it, which never coalesces. Returns the step to settle.
   */
  recordSections(before: SectionsSnapshot, after: SectionsSnapshot, place: Place): SectionStep {
    const step: SectionStep = {
      mockup: null, kind: "sections", before, after, placeBefore: place, placeAfter: place, key: undefined, time: this.host.now(),
    };
    this.push(step);
    return step;
  }

  /** The change and its follow-up notifications are done: the step's selection after it. */
  settle(step: Step | null): void {
    if (step) step.placeAfter = this.host.place();
  }

  /** Add a step after the done ones, dropping the undone ones (C6) and, past the limit, the oldest (C9). */
  private push(step: Step): void {
    this.steps.length = this.cursor;
    this.steps.push(step);
    if (this.steps.length > this.limit) this.steps.splice(0, this.steps.length - this.limit);
    this.cursor = this.steps.length;
    this.open = step;
  }
}
