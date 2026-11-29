---
id: R-PACK-020.CR-8
target: R-PACK-020
kind: revision
version: 0.18.1
date: 2026-11-29
issue: 109
summary: "as built (#109): C11 the win1-desktop and win1-running examples, C12 the shared examples in Windows 1.0 forms; TC-1 steps 6 and 7, TC-M1"
from: 5fff11f332c8
to: 0f0f61fadba2
---

## Clauses

@ C11 insert after C10
+ The gallery MUST show, after `win1-calendar-cardfile`, the pack's full desktop and its desktop with running applications (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["win1"]`, device `desktop` and chrome `none`: `win1-desktop`, the MS-DOS Executive (menus File, View and Special, the drive icons A, B and C with C selected, the path `C:\WINDOWS` and its files in four columns) alone in the tiled area above an empty icon area, and `win1-running`, Write (active, a letter) and Paint (inactive, drawing in black and white only, with its tool palette and a pattern row of black, the two greys and white) tiled side by side, the MS-DOS Executive and Notepad iconised in the icon area; the pack's example-site page MUST show both, and no logo is drawn, since Windows 1.0 showed none on its screen.
@ C12 insert after C11
+ The pack MUST show every shared example of `shared/patterns/` in Windows 1.0's own forms, with no variant or omission (R-PACK-031.C6): a menu bar too narrow for its titles wraps them onto a second line; a selected navigation item is inverted like a selected list item; a calendar event keeps its title whole above its time; a chart's area is filled solid in its series colour, without a tint; a statistic's figure is one bold step above the system font and stays inside its box; an icon drawn as its words (R-PACK-031.C9) is never cut to an icon's width.
@ V1 edit
~ The pack's elements all render without a diagnostic, its reference page and gallery [-entry-]{+entries+} are generated, and its key colours and parts are present.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The win1 pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
 ---
@@ -20 +20,17 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`Win1PackTests`): the pack's own examples are, in index order,
+   `win1-calendar-cardfile`, `win1-desktop` and `win1-running`, the two new ones with `packs: ["win1"]`,
+   device `desktop`, chrome `none` and a title starting "Windows 1.0: ", holding the parts C11 names and
+   rendering light and dark without a diagnostic; the running example names no colour but black, white
+   and the two greys; no shared pattern omits `win1` or gives it a variant; the stylesheet holds the
+   rules of C12; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `win1`
+   in its built and running packs (R-PACK-008.TC-2) (C11, C12).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: win1 shows the MS-DOS Executive desktop
+   …"): in the gallery, the desktop has the one active MS-DOS Executive window across the screen, the
+   selected drive black, at least 12 file names and no icon in the icon area below it; the running
+   example has Write (active) and Paint (inactive) side by side without overlap, tops level, the icons
+   "MS-DOS" and "Notepad" below them, a white canvas and swatches of black, white and the two greys;
+   in the shared examples a selected navigation item is white on black, each icon drawn as words is at
+   least as wide as its text, each calendar event's time is below its title, each chart area has
+   opacity 1 and each of the four statistics' figures fits its box (C11, C12).
+
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The win1 pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,3 +7,3 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside SRC-18#image1 (`definition/sources/assets/SRC-18-win1.png`); a conformance case and the gallery example reproduce its Calendar and Cardfile layout, and confirm each part C4, C5, C6, C7 describes is recognisable;
+Examples, light and dark) beside SRC-18#image1 (`definition/sources/assets/SRC-18-win1.png`); a conformance case and the gallery example reproduce its Calendar and Cardfile layout, and confirm each part C4, C5, C6, C7 describes is recognisable; compare `win1-desktop` and `win1-running` and the shared calendar, chat and dashboard (R-PACK-031.TC-M1) with the same screenshot and with the system as C11 describes it, and confirm nothing appears that Windows 1.0 could not show (C11, C12);
 record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
--- a/prose.md
+++ b/prose.md
@@ -14,2 +14,13 @@
 
+**As built (#109).** The pack's own examples, in the gallery and on the example site, now include
+the system as a whole (R-PACK-008.C10, F-3.C16): `win1-desktop`, the MS-DOS Executive as Windows 1.0
+starts, and `win1-running`, Write and Paint sharing the screen with the Executive and Notepad iconised
+(the Executive's icon is the pack glyph `executive`, a small window). Paint is in black and white, as it
+was. The shared examples needed no variant and no omission (F-3.C17): the period rules of R-PACK-031
+already reduce them to the EGA colours and the system's controls, and the pack's stylesheet adds the
+forms of C12 where the shared layout broke in the fixed-pitch font (a black-on-black selected navigation
+item, squeezed calendar events, figures wider than their boxes) or showed a tint EGA could not. The fix
+for icons drawn as words in a Kanban card's footer is in the base stylesheet, so it holds for every pack
+whose icons fall back to text. Windows 1.0 drew no logo, so the pack has no trademark notice.
+
 **Verification.** TC-1 (automated, including the colours of C3 and C4 as computed styles), TC-M1
```
