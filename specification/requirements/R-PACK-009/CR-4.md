---
id: R-PACK-009.CR-4
target: R-PACK-009
kind: correction
version: 0.26.22
date: 2026-12-16
issue: "#200"
summary: "as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs"
from: e104bcc2cd72
to: c67ddddf656f
---

## Clauses

@ C4 insert after C3
+ `TableColumn`, and a pack's element of the same role, MUST accept `minDevice` (`tablet` or `desktop`), the smallest device that shows the column: one with `tablet` MUST be hidden, head and cells, on an upright `phone` and on a `watch`, one with `desktop` also on an upright `tablet`, by the device of the figure whatever idiom it is drawn in, and both MUST be shown on every other device and in a `fit` figure; the markup holds every cell.
@ C5 insert after C4
+ A column of an adaptive grid (`GridItem(.adaptive(minimum:))`) MUST NOT be wider than the grid: in a narrower one it takes the grid's width.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The core vocabulary of base
-verifies: [C1, C2, C3]
+verifies: [C1, C2, C3, C4, C5]
 ---
@@ -12 +12,7 @@
 `none` on every form, and `import Wireframe` renders a desktop figure without chrome (C3).
+
+The conformance cases `table-min-device` and `grid-adaptive` render the same in both variants: `data-min-device` on the
+head and the cells of a column with `minDevice`, and an adaptive column of at most the grid's width (C4, C5).
+`typescript/tests/browser/shared-examples.spec.mjs`, "a table drops the columns named with a larger smallest device":
+the texts shown at `phone` (also in Mac Catalyst's Mac idiom), `phone-landscape`, `tablet`, `desktop` and `fit` (C4);
+`dashboard` at `phone` in every pack (R-PACK-008.TC-2) has a grid narrower than its column's minimum in `win2` (C5).
```
