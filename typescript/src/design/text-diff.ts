/**
 * The text diff the design session and the code view's sync share: the single edit between the common
 * prefix and suffix of two texts. It is what a code change typed as text becomes (R-TOOL-009.C1) and
 * what an undo step records between two versions of a mockup's code (R-EDIT-007).
 */

import type { TextEdit } from "../core/syntax/tree.js";

/** The single edit between the common prefix and suffix of two texts, null when they are equal. */
export function singleDiff(a: string, b: string): TextEdit | null {
  if (a === b) return null;
  let start = 0;
  const max = Math.min(a.length, b.length);
  while (start < max && a.charCodeAt(start) === b.charCodeAt(start)) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a.charCodeAt(endA - 1) === b.charCodeAt(endB - 1)) {
    endA--;
    endB--;
  }
  return { start, end: endA, text: b.slice(start, endB) };
}
