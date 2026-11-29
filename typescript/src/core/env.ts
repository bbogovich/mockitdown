/**
 * The evaluator's scope and limits (A-EVAL-1): the {@link Env} chain of variables, the import context,
 * the evaluation limits and how values are written into text. Re-exported by `evaluate.ts`.
 */

import type { ImportMap } from "./imports.js";
import { EnumValue, ViewList, type Value } from "./model.js";
import type { ImportResolver } from "./options.js";
import { formatG, intStr, isList, pyBool, PyFloat, pyStr } from "./values.js";

export const MAX_DEPTH = 48;
export const MAX_ITERATIONS = 500;

/** Closure-valued labelled arguments discarded without evaluation (R-EVAL-004.C5). */
export const ONCE_MODIFIERS = new Set(["callout", "annotation", "pointer", "cursor", "marquee", "dragSelect", "highlight", "tap"]);

export class Env {
  readonly vars: Map<string, Value>;
  readonly parent: Env | null;
  /** In edit mode, the ordinal of the innermost ForEach, if or struct call evaluating here (R-EDIT-004.C5). */
  derived: string;
  /** The library of the struct whose body is evaluated here, null for the block (R-IMP-007.C5). */
  library: string | null;

  constructor(parent: Env | null = null, values?: Map<string, Value>) {
    this.vars = new Map(values ?? []);
    this.parent = parent;
    this.derived = parent !== null ? parent.derived : "";
    this.library = parent !== null ? parent.library : null;
  }

  lookup(name: string): [boolean, Value] {
    for (let e: Env | null = this; e !== null; e = e.parent) {
      if (e.vars.has(name)) return [true, e.vars.get(name)];
    }
    return [false, null];
  }

  child(values?: Map<string, Value>): Env {
    return new Env(this, values);
  }

  /** A child environment whose views are derived from `ordinal` (this one when it is ""). */
  deriving(ordinal: string): Env {
    if (!ordinal) return this;
    const env = new Env(this);
    env.derived = ordinal;
    return env;
  }
}

/** Where `import "path"` statements are resolved (R-IMP-002, `imports.ts`). */
export interface ImportContext {
  /** The import map. */
  imports: ImportMap;
  /** Directory of the file holding the block (for relative imports), if known. */
  base_dir: string | null;
  /** Supplies a candidate's text when no registered component holds it. */
  resolver: ImportResolver | null;
  /** The page's library blocks, name → source, for `import "#name"` (R-IMP-008.C3, C9). */
  libraries?: Readonly<Record<string, string>>;
}

/** How a value is written into text: `nil`, `true`, `3`, `0.5`, `[a, b]`. */
export function formatValue(v: Value): string {
  if (v === null || v === undefined) return "nil";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (v instanceof PyFloat) {
    return Number.isInteger(v.value) ? intStr(v.value) : formatG(v.value);
  }
  if (v instanceof EnumValue) return v.name;
  if (isList(v)) return "[" + v.map(formatValue).join(", ") + "]";
  if (v instanceof ViewList) return "";
  return pyStr(v);
}

/** Python truthiness: empty strings and collections are false. */
export const truthy = pyBool;
