---
id: R-TOOL-011.CR-6
target: R-TOOL-011
kind: revision
version: 0.19.3
date: 2026-11-29
issue: 135
summary: "as built (#135): with the appearance both a frame keeps one rendering's width, the light and dark cells side by side in it (C14 new; TC-3 new; prose)"
from: 5d2f8af6f837
to: 6f33cd8bb9fd
---

## Clauses

@ C14 insert after C13
+ When the canvas's `appearance` is `both`, the canvas MUST give each frame the width of one rendering (C1), the light and dark cells sharing it side by side as R-APP-003.C2 lays them out, so that a frame covers no more of the canvas than with one appearance; a fit rendering's width MUST be its frame's own width, unaffected by the frame's narrowing.

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,13 @@
+---
+id: TC-3
+title: Both appearances in a frame's width
+verifies: [C1, C14]
+---
+
+Browser test (`canvas.spec.mjs`, IT-69) on `pages/designer.html` at 1280 × 800 with a document of two
+phone mockups 480 units apart ("Sign in" at 40, 160 and "Trails" at 520, 160 in the section "Phones",
+0, 0, 960 × 1120) and a fit mockup ("Note" at 40, 1240 in "Notes", 0, 1200, 960 × 600), in Preview
+mode: with Light every rendering has one cell and the phone frames are 393 wide; with Both every
+rendering has two cells, every frame keeps its x, y and Light width (393, 393 and Note's own), no two
+frames intersect, each lies inside its section, and a phone frame is no taller than in Light; Light
+again gives back the Light widths, and Both after Dark the same Both widths.
--- a/prose.md
+++ b/prose.md
@@ -16,3 +16,10 @@
 rendering fills the width it is given, its device frames shrinking to fit, so a frame is given the
-rendering's natural width: the device's width, or a fit rendering's own. Above 200 % the frames are
+rendering's natural width: the device's width, or a fit rendering's own.
+
+As built (#135): with the appearance `both` a rendering has two cells, and the frame still takes the
+width of one of them (the widest device or fit width), not their sum: the frame's position and the
+sections are the document's, which Preview does not change, so a frame twice as wide covered its
+neighbour and ran out of its section. The page stylesheet lays the light and dark cells side by side in
+that width, each at about half size; two fit cells, which keep their own size, wrap one below the
+other. Above 200 % the frames are
 laid out again with the CSS `zoom` property, which lays text out and draws it at the zoomed size. The
```
