---
id: TC-1
title: The geos pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_packs.py` (one test class per pack, here `GeosPackTests`): `geos`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3 (black, white and `#7869c4` only, the dark screen inverted and the border kept),
   and every element C8 names with its role; `DriveIcon("GEOS V2.0", kind: "A")` renders its letter, its name and
   the glyph `geos:disk`, `PrinterIcon()` "Commodore" and `geos:printer`, `WasteBasket()` "waste basket" and
   `geos:wastebasket`; the `Notepad` sample its disk's name, "K bytes used", a `NotepadPage` numbered 1 and eight
   files; the `DialogBox` sample YES and NO; the stylesheet holds the parts of C2 to C7; the pack is placed after
   `win1` and before `win2` (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: geos shows the GEOS 64 deskTop …") renders the
   pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
   the screen's client size is 640 × 400 inside an outline of `rgb(120, 105, 196)` at least 16 points wide; the
   deskTop's background is a dither of black and white; the menu bar is a white, black-bordered box at the top
   left with geos, file, view, disk, select, page and options, ending before the clock at the top right; the
   notepad is centred under the menu bar, the drives down the right edge right of it, one below the other; the
   page holds eight files, its dog-eared corner at its lower left and its number 1; the border area runs along the
   bottom of the screen below the notepad, the printer right of its middle and the waste basket right of the
   printer at its right end; a `DialogBox` is white with a black border and an equal black shadow of at least 8
   points, its YES and NO buttons rounded with black borders; an open menu lies below its title, white with a
   black border, its items separated by dotted rules and the highlighted one black with white text; in dark the
   border stays light blue and the menu bar and page are black with white text (C2–C7).
4. The conformance case `geos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["geos"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_packs.py` (`GeosPackTests`): the pack's own examples are, in index order,
   `geos-desktop`, `geos-running` and `geos-paint`, each with `packs: ["geos"]`, device `desktop`, chrome `none`
   and a title starting "GEOS (C64): " (the mimics naming geoWrite and geoPaint), holding the parts C9 and C11
   name and rendering light and dark without a diagnostic; `geos-desktop` has eight files; they name no colour
   but black and white (`.ink` and `.paper` allowed); the period of C12 (both palettes, the mapped icons, text
   fallback, `dither-1bit`); the `commodore-logo` glyph, `GeosInfo` drawing it with "GEOS 64 Version 2.0" and
   "Berkeley Softworks", and the notice of C13; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `geos` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no
   longer counts `geos` pending; `TrademarkTests` finds `geos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: geos shows applications running …"): geoWrite's
   screen is white, its menu bar holds geos, file, edit, font and style, the document's title stands at the top
   right of the screen right of the menu bar, and the Calculator desk accessory lies under the menu bar inside
   the screen with a black drop shadow; geoPaint shows at least 14 tool buttons, 8 patterns and its title.
   `period.spec.mjs` checks `geos` light and dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
