---
id: R-TOOL-011.CR-7
target: R-TOOL-011
kind: revision
version: 0.25.9
date: 2026-12-14
issue: 167
summary: "as built (#167): a frame's width is measured as laid out at 100 %, whatever the zoom, so a fitted view stays fitted (C15 new; TC-1: a third test and settled fit checks; prose)"
from: 6f33cd8bb9fd
to: da0a91d396fd
---

## Clauses

@ C15 insert after C14
+ The canvas MUST measure a frame's width (C1) as the frame lays out at 100 %, whatever the zoom when it measures, so that a frame's box, and a view fitted to it (C4, C5), do not change with the zoom at which the frames were last measured.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Zoom and pan
-verifies: [C1, C2, C3, C4, C5, C6, C7, C9, C10, C11, C12, C13]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C9, C10, C11, C12, C13, C15]
 ---
@@ -22,2 +22,9 @@
 
+Every fit check reads the canvas once it has settled: `rendered` awaited, two animation frames (so a
+resize it caused is observed), `rendered` again (#167). A third test (C15, #167): the frames measured
+again at 300 % and at 400 % (a change of the canvas's `appearance` redraws and measures them) have the
+boxes they have when measured at 100 % (Inbox's fit frame lays out 97.5 px wide at 100 % and 97 px at
+300 %); a view fitted to Inbox at 278 % keeps its zoom and position when the frames are measured there,
+and Inbox stays fitted and centred.
+
 `node:test` (`canvas.test.ts`, IT-69): `clampZoom`, `stepZoom` up and down through every step,
--- a/prose.md
+++ b/prose.md
@@ -27 +27,8 @@
 canvas documents.
+
+As built (#167): a frame's width is measured as it lays out at 100 %. Above 200 % the frames are laid
+out again at the zoom, where text measures slightly differently (Inbox's fit frame of the canvas test is
+97.5 px wide at 100 % and 97 px at 300 %), so a width taken at the zoom of the moment made a frame a unit
+narrower or wider depending on when it was measured; a view fitted just before a measuring at that zoom
+was left off centre (2.7 px at 278 %). The canvas lifts the frames' CSS `zoom` while it reads their
+widths and puts it back before the next rendering step.
```
