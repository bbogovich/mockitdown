---
id: TC-1
title: The newton pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_packs.py` (one test class per pack, here `NewtonPackTests`): `newton`'s `pack.json`
   has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 480
   for `phone`, 480 × 320 for `tablet`, `desktop` and `wide`, chrome `none`), the light tokens of C3 (`paper`
   and `bg` `#c8ccbe`, `ink` and `fg` `#1a1a1a`, `lcd-1` to `lcd-4`, `case` `#1a1a1a`), the font `Espy Sans`
   ending in `sans-serif`, the dark tokens of C3, and every element C8 names with its role; the `ButtonBar`
   sample holds the six named items with their glyphs, then the keyboard button, then the clock; the `Notepad`
   sample holds the folder tab "Unfiled Notes", then notes under `NoteRule` "11/23" with `Ink`, then the status
   bar; the `Slip` sample is a dialog with its title, `CloseBox()` renders `data-variant="close"`; the `Picker`
   sample is open with the chosen item selected; `Keyboard()` draws at least 40 keys among them q, p, a, l, z,
   m, return, shift, space and del; the stylesheet holds the parts of C3 to C7; the pack is placed after
   `android` in the Mobile group (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: newton shows the MessagePad's screen, the button
   bar, the Extras drawer and its slips …") renders the pack's gallery examples and its element samples and
   asserts, through computed styles and element geometry: the screen's client size is 320 × 480 inside an
   outline; the `MessagePad` background is `rgb(200, 204, 190)` with ink `rgb(26, 26, 26)`; the button bar is
   at the bottom across the screen with the six items in order, each icon above its name, the keyboard and the
   clock at its right; the Extras drawer fills the screen above it, the folder tab at the top right, at least
   twelve icons three in a row, each above its name, the status bar at its bottom with the close box at the
   right; a slip has a border of at least 3 points and rounded corners, its close box square and absolutely
   placed at its bottom right; the close box is round; the picker's diamond is drawn, its list framed, the
   chosen item's check drawn and the others' not; a button is rounded with a one-point border, a check box
   square, a radio button round, an input line transparent; in dark the screen is `rgb(31, 58, 51)` with ink
   `rgb(216, 238, 228)` (C2–C7).
4. The conformance case `newton-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["newton"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_packs.py` (`NewtonPackTests`): the pack's own examples are, in index order,
   `newton-desktop`, `newton-running` and `newton-dates`, each with `packs: ["newton"]`, device `phone`, chrome
   `none` and a title starting "Newton OS 2.1: " (the mimics naming the Notepad and Dates), holding the parts C9
   and C11 name and rendering light and dark without a diagnostic; each ends in the button bar's six items; the
   omitted shared examples of C12; the period of C12 (the palettes, the mapped icons, no magnifier, text
   fallback, `dither-1bit`); the `newton-logo` glyph, `NewtonInfo` drawing it, and the notice of C13; the
   example-site page holds both examples' bodies. `SystemExamplesTests` lists `newton` in its built and running
   packs (R-PACK-008.TC-2); `test_period.py` no longer counts `newton` pending; `TrademarkTests` finds `newton`
   drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: newton shows applications running …"): the
   Notepad fills the 320 × 480 screen above the button bar with the folder tab at the top right, at least two
   note rules the first "11/23", ink in another font than the typed text, the keyboard slip's at least 40
   framed keys above the button bar; Dates' header at the top and its slip's border at least 3 points.
   `period.spec.mjs` checks `newton` light and dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
