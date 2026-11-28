---
id: R-REND-013.CR-3
target: R-REND-013
kind: correction
version: 0.15.0
date: 2026-11-28
summary: "SRC-22: C6, C7 and TC-3: row text keeps its longest word, a crowded row wraps (gsos calendar title stacked one character per line)"
from: d9da48236a57
to: b3d8916b04a1
---

## Clauses

@ meta.source
- [SRC-9]
+ [SRC-9, SRC-22]
@ C6 insert after C5
+ Text in a row MUST NOT be laid out narrower than its longest word: it wraps only between words, and breaks inside a word only when that word alone is wider than the row's frame.
@ C7 insert after C6
+ When a row's children cannot all fit at their minimum widths (C1, C6), the row MUST wrap the children that do not fit onto further lines, in order, inside its container, instead of shrinking text below its longest word or painting a child outside the frame; a row whose children fit MUST lay out on one line as before (a `Spacer` still takes the free room).

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,18 @@
+---
+id: TC-3
+title: Row text keeps its words, crowded rows wrap
+verifies: [C6, C7]
+---
+
+Automated, new tests written by the fixing issue, expected values by hand:
+
+1. Browser test (`typescript/tests/browser/rows.spec.mjs` or the existing row-overlap spec): render the
+   shared `calendar` pattern at its index entry's device in `gsos`, `win1`, `win2`, `win95`, `macos9`,
+   `nextstep`, `win31`, `mac-classic`, `lisa` and `base`. The title text "November 24 – 28, 2026" is at
+   least as wide as its widest word ("November") and no line of it holds a single character; every child
+   of the toolbar row lies inside the frame's content box horizontally; in `base` (the row fits) all the
+   row's children share one line and the `Spacer` is wider than 0 (C6, C7).
+2. The same test with a 320-point phone frame and an `HStack` of `Button("Today")`, `Text("Quarterly
+   planning review")` and `Button("Done")`: the text's width is at least that of "Quarterly" and no child
+   leaves the frame (C6, C7).
+3. R-REND-013.TC-1 (no overlapping boxes among a row's children) still passes in every pack (C7).
```
