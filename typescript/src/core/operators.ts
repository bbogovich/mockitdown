/**
 * The evaluator's pure value helpers (A-EVAL-1): binary operators with Python's semantics, subscripts,
 * ranges, dotted view names and the `Text` call a literal used as a view becomes. None reports a
 * diagnostic; the evaluator turns a {@link PyError} into one.
 */

import { Location } from "./diagnostics.js";
import { type Env, formatValue } from "./env.js";
import type { Value } from "./model.js";
import type * as A from "./syntax/ast.js";
import {
  codePoints, isIntLike, isSeq, num, pyAdd, pyCompare, PyDict, pyDiv, pyEq, PyError, pyMul, pySub, pyTypeName,
} from "./values.js";

/**
 * A binary operator other than `&&` and `||` applied to two values; null for an unknown operator.
 * Throws a {@link PyError} (`TypeError`, `ZeroDivisionError`) for operands it cannot combine.
 */
export function binaryOp(op: string, a: Value, b: Value): Value {
  switch (op) {
    case "==": return pyEq(a, b);
    case "!=": return !pyEq(a, b);
    case "+":
      if (typeof a === "string" || typeof b === "string") return formatValue(a) + formatValue(b);
      return pyAdd(a, b);
    case "-": return pySub(a, b);
    case "*": return pyMul(a, b);
    case "/": return pyDiv(a, b);
    case "<": return pyCompare(a, b, "<") < 0;
    case ">": return pyCompare(a, b, ">") > 0;
    case "<=": return pyCompare(a, b, "<=") <= 0;
    case ">=": return pyCompare(a, b, ">=") >= 0;
    default: return null;
  }
}

/**
 * R-EVAL-003.C9: the dotted name a callee writes (`Badge.Ribbon`), when every part begins with an
 * uppercase letter and the first is neither a variable in scope nor `Color`; else null.
 */
export function dottedName(callee: A.Node, env: Env): string | null {
  const parts: string[] = [];
  while (callee.kind === "Member") {
    parts.push(callee.name);
    callee = callee.base;
  }
  if (!parts.length || callee.kind !== "Ident" || callee.binding) return null;
  parts.push(callee.name);
  parts.reverse();
  if (!parts.every((p) => /^\p{Lu}/u.test(p)) || parts[0] === "Color" || env.lookup(parts[0])[0]) return null;
  return parts.join(".");
}

/** The `Text(text)` call a literal or a text value used as a view stands for. */
export function textCall(text: Value, loc: Location): A.Call {
  return {
    kind: "Call", callee: { kind: "Ident", name: "Text", loc },
    args: [{ label: null, value: { kind: "Literal", value: text as A.LiteralValue, loc: new Location() } }],
    trailing: [], loc,
  };
}

/** Python's `list(range(lo, hi))`. */
export function range(lo: number, hi: number): number[] {
  const out: number[] = [];
  for (let i = lo; i < hi; i++) out.push(i);
  return out;
}

/** Python's `base[idx]` for lists, tuples, strings and dicts. */
export function subscript(base: Value, idx: Value): Value {
  if (base instanceof PyDict) return base.item(idx);
  if (isSeq(base) || typeof base === "string") {
    if (!isIntLike(idx)) throw new PyError("TypeError", "indices must be integers");
    const items: readonly Value[] = typeof base === "string" ? codePoints(base) : base;
    let i = num(idx);
    if (i < 0) i += items.length;
    if (i < 0 || i >= items.length) throw new PyError("IndexError", "index out of range");
    return items[i];
  }
  throw new PyError("TypeError", `'${pyTypeName(base)}' object is not subscriptable`);
}
