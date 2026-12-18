---
id: R-PACK-009.CR-6
target: R-PACK-009
kind: correction
version: 0.30.4
date: 2026-12-18
issue: "#235"
summary: "as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label"
from: 1dd0e393609c
to: b3a3287fd422
---

## Clauses

@ C6 insert after C5
+ The badge of a button whose icon stands for it (an `IconButton`, or a `Button` with an icon) MUST hang over the button's top right corner, set off from the button by a ring of the background, and a one-figure badge MUST cover no more than a corner of the icon; a pack MAY place it as its framework does, and a pack that stands it inside the button MUST keep it clear of the icon.
@ C7 insert after C6
+ On a screen too narrow for its columns, a split view of three columns without widths of the author's MUST let its first two columns give way, in proportion to their widths, so that the last column keeps 200 points, or 40 % of the split when that is less.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The core vocabulary of base
-verifies: [C1, C2, C3, C4, C5]
+verifies: [C1, C2, C3, C4, C5, C7]
 ---
@@ -22 +22,4 @@
 own `.datePickerStyle(.compact)` wins, and android's `DatePicker`, of another role, keeps the style written on it (C2).
+
+`typescript/tests/browser/shared-examples.spec.mjs`, "TC-2: list-detail and wizard fit a phone": `list-detail` drawn on every pack's
+own device, in its letters and in wider ones, keeps each of its three columns inside the screen (C7).
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,10 @@
+---
+id: TC-2
+title: A button's badge
+verifies: [C6]
+---
+
+Browser test (`typescript/tests/browser/gallery-render.spec.mjs`, "R-PACK-009 TC-2"): `IconButton("bell").badge(3)` and
+`IconButton("bell").badge(12)` in every shipped pack, light and dark. In `base` the badge reaches past the button's top
+and right edges, carries a 2-point ring, and the one-figure badge covers at most 16 square points of the icon's box; in
+every pack that stands the badge inside the button, it lies inside the button and off the icon.
```
