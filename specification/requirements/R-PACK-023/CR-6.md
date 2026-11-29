---
id: R-PACK-023.CR-6
target: R-PACK-023
kind: revision
version: 0.19.5
date: 2026-11-29
issue: 68
summary: "as built (#68): the geos pack built — devices, the outlined C64 border, inverted dark tokens, the deskTop's places, the notepad page and border area, dialog box and menu forms, the elements AppScreen, DocumentTitle, DeskAccessory, GeosInfo, Ruler and PatternPalette, the examples geos-desktop (geos-screen), geos-running and geos-paint, the period, the Commodore logo and its notice; TC-1, TC-M1"
from: 0246ea2cc98a
to: d1653ae31159
---

## Clauses

@ C2 edit
~ Its default device MUST be `desktop` at 640 × 400 points showing the 320 × 200 screen (each C64 pixel two points [-square)-]{+square,+} [-inside-]{+every rule two points thick), chrome `none`, with+} the C64's [-border,-]{+border drawn as a 20-point outline outside the screen (R-DEV-001.C4); the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with+} chrome [-`none`.-]{+`window`, drawn as a striped GEOS title bar.+}
@ C3 edit
~ Its light tokens MUST be black `#000000` on white `#FFFFFF` for the screen, a 50 % dither {+of the two (the tokens `desktop` and `desktop-dither`, a checkerboard of one C64 pixel) +}for the [-desktop pattern,-]{+deskTop,+} and the C64 light blue `#7869C4`{+ (the token `c64-border`)+} for the border around the screen; its dark tokens MUST be the inverted screen (white on [-black).-]{+black), the border staying light blue; neither appearance's tokens name another colour.+}
@ C4 edit
~ The deskTop MUST show the horizontal menu bar in a box at the top [-left-]{+left, as wide as its titles and separated by dotted rules+} (geos, file, view, disk, select, page, options), the date and time{+ in a box+} at the top right, the disk notepad in the centre and the drive icons [-at-]{+down+} the right [-edge.-]{+edge, each with its drive letter (`kind`) and the disk's name below, the open disk's name inverted.+}
@ C5 edit
~ The disk notepad MUST be a page with a dog-eared lower-left corner for turning pages, the disk's name in {+a white box on +}its{+ striped+} title bar with the close box at its right, {+the number of files and the bytes used and free on the line below, +}up to eight file icons per page {+in two rows of four +}with names below, and the page [-number;-]{+number (the `NotepadPage`'s first argument), closed by a double rule;+} the border area MUST run along the bottom of the [-screen,-]{+screen below a rule,+} with the printer and the waste basket at its right.
@ C6 edit
~ A dialog box MUST be a white box with a black border and a solid {+black +}drop shadow{+ of 16 points+} at its bottom right,{+ 384 points wide, its message bold and+} its buttons (OK, CANCEL, YES, NO, OPEN, DISK) drawn as rounded [-labelled-]{+boxes+} [-boxes.-]{+with bold labels, 96 × 32 points.+}
@ C7 edit
~ Menus MUST open below their title as boxes with a black border and items separated by {+dotted +}rules,{+ the open title and+} the highlighted item {+(`.highlighted()`) +}inverted.
@ C8 replace
- The pack MUST define at least `DeskTop`, `MenuBar`, `MenuItem`, `Notepad`, `NotepadPage`, `FileIcon`, `DriveIcon`, `PrinterIcon`, `WasteBasket`, `BorderArea`, `DialogBox`, `IconButton`, `TextField`, `Clock` and `GeoPaintToolbox` (the geoPaint tool and pattern palettes).
+ The pack MUST define at least `DeskTop`, `MenuBar`, `MenuTitle`, `MenuItem`, `Clock`, `Notepad`, `NotepadPage`, `FileIcon`, `DriveIcon`, `PrinterIcon`, `WasteBasket`, `BorderArea`, `DialogBox`, `IconButton` (a picture as its first argument, as the base pack's, or a rounded box with `label:`), `TextField`, `GeosInfo`, `DeskAccessory`, `AppScreen` (a running application's white screen, its `MenuBar` at the top left and its `DocumentTitle` at the top right), `DocumentTitle`, `Ruler` (geoWrite's), `GeoPaintToolbox` (the geoPaint tool palette) and `PatternPalette` (the geoPaint pattern palette); its icons MUST be 24 × 21 bitmaps among the pack's glyphs, drawn 48 points wide.
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `geos-desktop`+} of `shared/patterns/` with `"packs": ["geos"]`, [-R-WEB-004.C14).-]{+device `desktop` and chrome `none` (R-WEB-004.C14), the menu bar, the clock, the notepad of the disk GEOS V2.0 on page 1 with eight files (the GEOS system file, the deskTop, geoWrite selected, geoPaint, the preference manager, the Calculator and Note Pad desk accessories and a letter), drives A (open) and B, and the border area with the printer and the waste basket.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `geos-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `geos-desktop`, the pack's desktop with an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["geos"]`, device `desktop` and chrome `none`: `geos-running`, geoWrite owning the screen (geos, file, edit, options, page, font, style) with the ruler and a letter in two fonts and the Calculator desk accessory open over it, and `geos-paint`, geoPaint with its tool palette (the pencil chosen), a drawing in black and white, the current pattern and the pattern palette; the pack's example-site page MUST show `geos-desktop` and `geos-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the palette of C3 for each appearance, the core icons `trash`, `doc`, `app`, `archivebox`, `printer`, `pencil`, `square`, `circle`, `number`, `checkmark` and the chevrons and arrows drawn as its own glyphs, other icons as their words (a picture button growing to hold the word), and pictures dithered to black and white; every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no variant or omission (R-PACK-031.C6).
@ C13 insert after C12
+ The pack MUST draw the Commodore logo as its glyph `commodore-logo` (ADR-16), shown by `GeosInfo` and on the GEOS system file's icon (`geos-boot`), and declare the notice "Commodore, the Commodore logo and Commodore 64 are trademarks of Commodore Corporation B.V.; GEOS is a trademark of Berkeley Softworks." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The geos pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,10 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `geos`'s `pack.json` has the
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `GeosPackTests`): `geos`'s `pack.json` has the
    `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+   light and dark tokens of C3 (black, white and `#7869c4` only, the dark screen inverted and the border kept),
+   and every element C8 names with its role; `DriveIcon("GEOS V2.0", kind: "A")` renders its letter, its name and
+   the glyph `geos:disk`, `PrinterIcon()` "Commodore" and `geos:printer`, `WasteBasket()` "waste basket" and
+   `geos:wastebasket`; the `Notepad` sample its disk's name, "K bytes used", a `NotepadPage` numbered 1 and eight
+   files; the `DialogBox` sample YES and NO; the stylesheet holds the parts of C2 to C7; the pack is placed after
+   `win1` and before `win2` (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +19,14 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the screen sits inside a border of `rgb(120, 105, 196)`; a `DialogBox` has a solid black drop shadow; a `NotepadPage` has its folded corner (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: geos shows the GEOS 64 deskTop …") renders the
+   pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
+   the screen's client size is 640 × 400 inside an outline of `rgb(120, 105, 196)` at least 16 points wide; the
+   deskTop's background is a dither of black and white; the menu bar is a white, black-bordered box at the top
+   left with geos, file, view, disk, select, page and options, ending before the clock at the top right; the
+   notepad is centred under the menu bar, the drives down the right edge right of it, one below the other; the
+   page holds eight files, its dog-eared corner at its lower left and its number 1; the border area runs along the
+   bottom of the screen below the notepad, the printer right of its middle and the waste basket right of the
+   printer at its right end; a `DialogBox` is white with a black border and an equal black shadow of at least 8
+   points, its YES and NO buttons rounded with black borders; an open menu lies below its title, white with a
+   black border, its items separated by dotted rules and the highlighted one black with white text; in dark the
+   border stays light blue and the menu bar and page are black with white text (C2–C7).
 4. The conformance case `geos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +35,15 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`GeosPackTests`): the pack's own examples are, in index order,
+   `geos-desktop`, `geos-running` and `geos-paint`, each with `packs: ["geos"]`, device `desktop`, chrome `none`
+   and a title starting "GEOS (C64): " (the mimics naming geoWrite and geoPaint), holding the parts C9 and C11
+   name and rendering light and dark without a diagnostic; `geos-desktop` has eight files; they name no colour
+   but black and white (`.ink` and `.paper` allowed); the period of C12 (both palettes, the mapped icons, text
+   fallback, `dither-1bit`); the `commodore-logo` glyph, `GeosInfo` drawing it with "GEOS 64 Version 2.0" and
+   "Berkeley Softworks", and the notice of C13; the example-site page holds both desktops' bodies.
+   `SystemExamplesTests` lists `geos` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no
+   longer counts `geos` pending; `TrademarkTests` finds `geos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: geos shows applications running …"): geoWrite's
+   screen is white, its menu bar holds geos, file, edit, font and style, the document's title stands at the top
+   right of the screen right of the menu bar, and the Calculator desk accessory lies under the menu bar inside
+   the screen with a black drop shadow; geoPaint shows at least 14 tool buttons, 8 patterns and its title.
+   `period.spec.mjs` checks `geos` light and dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The geos pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,3 +7,3 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside GEOS 64 screenshots, for example the GEOS pages of the GUI Gallery (toastytech.com/guis), and confirm each part C4, C5, C6, C7 describes is recognisable;
+Examples, light and dark) beside GEOS 64 screenshots, for example the GEOS pages of the GUI Gallery (toastytech.com/guis, its "GEOS For the Commodore 64" pages: the deskTop and its menus, the notepad's pages, the info and preference boxes, geoPaint and geoWrite), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `geos-desktop`, `geos-running`, `geos-paint` and the shared calendar, chat, dashboard and admin console with the same screenshots, and confirm nothing appears that the C64's high-resolution screen could not show (C11, C12);
 record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
--- a/prose.md
+++ b/prose.md
@@ -12 +12,19 @@
 **Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
+
+
+**As built (#68).** The pack draws the C64's 320 × 200 high-resolution screen with each pixel two points
+square, so every rule is two points thick and the icons — 24 × 21 bitmaps written as the pack's glyphs
+(`disk`, `printer`, `wastebasket`, `geowrite`, `geopaint`, `desktop`, `geos-boot`, `document`, `picture`,
+`preferences`, `calculator`, `notepad`, the geoPaint tools and patterns, the arrows, `check` and
+`commodore-logo`; their white parts the class `geos-w`) — stand 48 points wide. The screen is black on white,
+the deskTop a checkerboard of one C64 pixel, and the C64's light blue border is a 20-point outline outside the
+screen, kept light blue in dark, where the screen is inverted. An unpositioned `MenuBar`, `Clock`, `Notepad`,
+`DriveIcon` (up to three) and `BorderArea` fall into their places on the `DeskTop`; a running application is an
+`AppScreen`, white, with its `MenuBar` at the top left and its `DocumentTitle` at the top right. `IconButton`
+keeps the base pack's first argument, the icon, so shared examples' picture buttons find the pack's glyphs (or
+their words); GEOS's labelled icons take `label:`. The pack's examples are the deskTop (`geos-desktop`, also
+the conformance case `geos-screen`), geoWrite with the Calculator desk accessory over it (`geos-running`: GEOS
+ran one application at a time, with desk accessories over it) and geoPaint (`geos-paint`). The GEOS info box
+(`GeosInfo`) and the GEOS system file's icon show the Commodore logo, drawn in the pack's own glyph, so the pack
+carries a trademark notice. The shared examples needed no variant and no omission: the period rules reduce them
+to black and white, the pack's icons and its controls, and pictures are dithered to black and white.
```
