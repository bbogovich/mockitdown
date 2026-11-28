---
id: R-PACK-021.CR-8
target: R-PACK-021
kind: correction
version: 0.15.3
date: 2026-11-28
issue: 103
summary: "as built (#103): C13 the mimic parts Ruler, TabStop, Palette and ToolButton; C14 the screen bezel drawn outside the 640 x 400 screen; TC-1 steps 6 and 7 name the tests"
from: 7e9c8a1ac3df
to: 6c21b50d9f55
---

## Clauses

@ C13 insert after C12
+ For the mimics of C12 the pack MUST add `Ruler` (a canvas drawing inch marks every 72 points with halves and eighths, on which the inch numbers and `TabStop` markers are placed with `.position(x:y:)`), `TabStop` (variants `left`, `center`, `right`, `decimal` and `margin`), `Palette` (a tear-off palette window with a narrow lined title bar, the close box and a small title) and `ToolButton` (a square tool cell holding an icon or a one-character glyph, inverted when selected), each with a declared sample.
@ C14 insert after C13
+ On the `screen` device the frame's bezel MUST be drawn outside the screen, so that the screen keeps all 640 × 400 points of C2.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The gsos pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14]
 ---
@@ -23,2 +23,14 @@
    tab; the browser test finds two Finder windows in `gsos-finder-desktop`, the front one with a list
-   header of three columns; R-PACK-008.TC-2 passes for `gsos` (C12).
+   header of three columns; R-PACK-008.TC-2 passes for `gsos` (C12). In `test_retro_packs.py`
+   (`GsosPackTests.test_application_mimics`, `test_desktop_has_a_list_window_over_the_first`,
+   `test_paint_palette_bar`) each mimic holds its parts and renders without a diagnostic in both
+   appearances, and the paint program's palette bar holds the sixteen colours of C3 in the Color menu's
+   order; in `retro-packs.spec.mjs` ("TC-1: gsos shows the Finder with a list window and three application
+   mimics") the front Finder window is the topmost element where the two overlap, the ruler's tab stops lie
+   on the ruler above the letter, the letter shows bold, italic and underlined text, the Tools and
+   Navigation palettes lie on the screen, the tool column is right of the canvas and the sixteen swatches
+   below it have the colours of C3 (C12).
+7. `test_mimic_parts` checks the roles, variants and defaults of `Ruler`, `TabStop`, `Palette` and
+   `ToolButton` and their rules in the stylesheet, and `test_samples_declared` their samples (C13); the
+   browser test's screen boxes are 640 × 400 points, so the mimics' parts placed at the screen's edges lie
+   inside it (C14).
--- a/prose.md
+++ b/prose.md
@@ -15,2 +15,10 @@
 
+**As built (#103).** The Finder desktop shows the startup disk in icon view behind an open folder in list
+view, both inactive except the front one. The three application mimics are drawn from the core vocabulary
+and four new parts: a word processor's `Ruler` with `TabStop` markers, the HyperCard-style tear-off
+`Palette` and the square `ToolButton` cells of its palettes and of the paint program's tool column. The
+tools are neutral glyphs (icons of the shared set or single characters), never a product's artwork
+(ADR-16.D1). The `screen` frame used to draw its bezel inside the 640 × 400 points, leaving the screen 628
+× 388; the bezel is now an outline outside it (C14).
+
 **Verification.** TC-1 (automated), TC-M1 (side by side with the GUI Gallery's screenshots).
```
