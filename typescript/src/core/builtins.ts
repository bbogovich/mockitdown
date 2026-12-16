/**
 * The evaluator's built-in value methods and members (A-EVAL-1): the string and sequence methods
 * (`uppercased`, `contains`, `joined`, …) and the members of strings, sequences, dictionaries, tuples
 * and enum cases (`count`, `isEmpty`, `first`, `last`, a tuple's position, `self`). They take values
 * already evaluated and report no diagnostic; a value they do not apply to gives {@link NO_BUILTIN}, and
 * the evaluator goes on with its view and library dispatch.
 */

import { formatValue } from "./env.js";
import { EnumValue, type Value } from "./model.js";
import { isDigits, isSeq, isTuple, parseDigits, PyDict, pyEq, pyLen, pyStr, strTitle } from "./values.js";

/** The result of a built-in that does not apply to the value it was given. */
export const NO_BUILTIN = Symbol("no-builtin");

const CASE_METHODS: ReadonlySet<string> = new Set(["uppercased", "lowercased", "capitalized"]);
const TEST_METHODS: ReadonlySet<string> = new Set(["contains", "hasPrefix", "hasSuffix"]);

/** Whether a call of `name` with `argCount` unlabelled arguments may be a built-in method of its base value. */
export function isBuiltinMethod(name: string, argCount: number): boolean {
  return CASE_METHODS.has(name) || name === "joined" || (TEST_METHODS.has(name) && argCount === 1);
}

/**
 * `base.name(args)` for a string or sequence base: the case methods of a string, `contains` of a
 * string, sequence or dictionary, `hasPrefix` / `hasSuffix` of a string and `joined(separator:)` of a
 * sequence. {@link NO_BUILTIN} when the base is not one of those.
 */
export function builtinMethod(name: string, base: Value, args: Value[], kwargs: ReadonlyArray<readonly [string, Value]>): Value | typeof NO_BUILTIN {
  if (CASE_METHODS.has(name)) {
    if (typeof base !== "string") return NO_BUILTIN;
    return name === "uppercased" ? base.toUpperCase() : name === "lowercased" ? base.toLowerCase() : strTitle(base);
  }
  if (TEST_METHODS.has(name)) {
    if (name === "contains" && (typeof base === "string" || isSeq(base) || base instanceof PyDict)) {
      if (typeof base === "string") return base.includes(pyStr(args[0]));
      if (base instanceof PyDict) return base.has(args[0]);
      return base.some((x) => pyEq(x, args[0]));
    }
    if (typeof base === "string") return name === "hasPrefix" ? base.startsWith(pyStr(args[0])) : base.endsWith(pyStr(args[0]));
    return NO_BUILTIN;
  }
  if (name === "joined" && isSeq(base)) {
    let sep: Value = "";
    for (const [k, v] of kwargs) if (k === "separator") sep = v;
    return base.map(formatValue).join(pyStr(sep));
  }
  return NO_BUILTIN;
}

/**
 * `val.name` for an evaluated base: a dictionary's key, `count`, `isEmpty`, `first` and `last` of a
 * string, sequence or dictionary, a tuple's position, an enum case's next name and a string's `self`.
 * {@link NO_BUILTIN} when the value has no such member.
 */
export function builtinMember(val: Value, name: string): Value | typeof NO_BUILTIN {
  if (val instanceof PyDict && val.has(name)) return val.get(name);
  if (typeof val === "string" || isSeq(val) || val instanceof PyDict) {
    if (name === "count") return pyLen(val);
    if (name === "isEmpty") return pyLen(val) === 0;
    if (isSeq(val) && (name === "first" || name === "last")) {
      return val.length ? (name === "first" ? val[0] : val[val.length - 1]) : null;
    }
  }
  if (isTuple(val) && isDigits(name) && parseDigits(name) < val.length) return val[parseDigits(name)];
  if (val instanceof EnumValue) return new EnumValue(name, val.name);
  if (typeof val === "string" && name === "self") return val;
  return NO_BUILTIN;
}
