---
id: R-PACK-019.CR-7
target: R-PACK-019
kind: correction
version: 0.19.18
date: 2026-11-29
issue: 104
summary: "as built (#104): C9 the gallery example is amiga-desktop (the Workbench and Utilities windows, the disks, the RAM disk and the Trashcan); C11 (new) amiga-running, amiga-paint (in the style of Deluxe Paint) and amiga-basic (in the style of AmigaBASIC) in the four pens, both desktops on the example-site page; TC-1 steps 6 and 7"
from: 26a960ffb1de
to: df0b5ad190e6
---

## Clauses

@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern [-`amiga-workbench-screen`-]{+`amiga-desktop`+} of `shared/patterns/` with `"packs": ["amiga"]`, device `desktop` and chrome `none` (R-WEB-004.C14), the Workbench screen with its {+title bar, the Workbench and Extras +}disks{+ and the RAM disk+} down the right edge, [-an-]{+the+} [-inactive-]{+Workbench+} [-drawer-]{+disk's+} [-window,-]{+window (its drawers,+} the [-AmigaShell-]{+Shell+} and the [-Clock.-]{+Trashcan) inactive, and the Utilities drawer open and active with the Workbench tools.+}
@ C11 insert after C10
+ The gallery MUST show, after `amiga-desktop`, the pack's desktop with applications running and two application mimics (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["amiga"]`, device `desktop` and chrome `none`, painted in the four pens of C3 only: `amiga-running`, the Notepad with a letter in the one active window and the Calculator, the AmigaShell and the Clock beside it over the inactive Workbench disk's window; `amiga-paint`, a paint program in the style of Deluxe Paint on its own screen (the picture, the screen title bar with its name and the pointer's position, the toolbox of brush sizes and tools in two columns with one chosen, the current colour and the palette down the right edge); and `amiga-basic`, a BASIC interpreter in the style of AmigaBASIC (the List window with a program, active, over the output window titled BASIC with what it drew); the pack's example-site page MUST show `amiga-desktop` and `amiga-running`.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The amiga pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11]
 ---
@@ -26 +26,21 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`AmigaPackTests`): the pack's own examples are, in index order,
+   `amiga-desktop`, `amiga-running`, `amiga-paint` and `amiga-basic`, each with `packs: ["amiga"]`, device
+   `desktop`, chrome `none` and a title starting "Amiga Workbench 1.3: " (the mimics naming Notepad, Deluxe Paint
+   and AmigaBASIC), holding the parts C9 and C11 name and rendering light and dark without a diagnostic; they
+   name no hex colour and paint only with the tokens `wbBlue`, `wbWhite`, `wbBlack` and `wbOrange`; the desktop
+   and the running screen leave their two disks and the RAM disk unpositioned; the example-site page holds both
+   desktops' bodies. `SystemExamplesTests` lists `amiga` in its built and running packs (R-PACK-008.TC-2)
+   (C4, C9, C11).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: amiga shows the desktop, applications running, a
+   paint program and a BASIC interpreter …"): each of the four examples fills the 640 × 512 screen, blue under
+   the white screen title bar at its top, every window inside it, and every background, text and border colour
+   painted on it is `rgb(0, 85, 170)`, white, black or `rgb(255, 136, 0)`; on the desktop the three disk icons
+   stand one below the other at the right edge, the Workbench disk's window inactive (blue title bar) and the
+   Utilities drawer active (white title bar, black title) holding Clock and Notepad; on the running screen the
+   Notepad is the one active window, the Workbench, Calculator and AmigaShell windows inactive, the Clock shown
+   and the Calculator's sixteen keys inside its window; the paint program's picture is at least 560 points wide
+   under the title bar, its eighteen tools in two columns right of it with only the rectangle chosen, orange, and
+   its shapes in white, black and orange; the BASIC interpreter's List window is active over the inactive BASIC
+   window, which holds "Box 3 of 3" and six shapes stroked white, black, orange, white, black, orange (C2–C5, C9,
+   C11).
--- a/prose.md
+++ b/prose.md
@@ -6,2 +6,4 @@
 **As built (#66).** The pack is drawn without a stylesheet partial: no rule of it repeats another pack's. The menu strip is the top band of its box, so `.padding(.bottom, …)` under a `MenuStrip` leaves room for an open menu. The Amiga-key glyph is a neutral outlined "A" drawn in CSS, not a logo (ADR-16.D1). The blue of the screen title bar's text is the one place text is neither white nor black, as on the real screen.
+
+**As built (#104).** The gallery example of C9 is now `amiga-desktop` (it was `amiga-workbench-screen`, which held the AmigaShell and the Clock); those run in `amiga-running`, beside the two mimics of C11. The conformance case `amiga-screen` follows the renamed pattern. The paint mimic keeps the four Workbench pens rather than a picture palette of its own, and its tools are drawn as characters in boolean gadgets; the real Amiga key, the period rules and the full faithfulness pass are #115's.
 
```
