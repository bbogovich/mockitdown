---
id: TC-1
title: The beos pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_beos.py` (`BeosPackTests`): `beos`'s `pack.json` has
   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (1024 × 768 for
   `desktop`, `wide`, `tablet` and `phone` with chrome `none`, 480 × 300 with chrome `window` for `window`), the
   light tokens of C3 (`desktop` `#336698`, `tab-focus` `#ffcb00`, `tab-bg` `#e8e8e8`, `panel` `#d8d8d8`,
   `selection` `#b8b8b8`, `mark` `#1b528c`, `navigation` `#0000e5`, `status-bar` `#3296ff`, `menu-bg` `#dbdbdb`,
   `menu-sel` `#989898`, the logo's `be-blue` `#0000b5` and `be-red` `#e70000`), the font `Swis721 BT` ending in
   `sans-serif`, dark tokens equal to the light ones, and every element C8 names with its role; the `Window` sample
   is focused; the `Deskbar` sample holds the Be menu, then the tray with the clock, then the items; the `BeMenu`
   sample is open with a divider, `data-kind="submenu"` and the folder glyph; the `TrackerWindow` sample has the
   headers Name, Size and Modified and a count; `BAlert` draws each of the four alert glyphs with its severity;
   `BButton(…).defaultButton()` renders `data-variant="default"`; the stylesheet holds the parts of C3 to C7; the
   pack is placed after `win95`, followed by `cde` and `macos9` in year order (R-PACK-012.C9) (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-beos.spec.mjs` (test "TC-1: beos shows the BeOS R5 desktop, the Deskbar and
   the yellow tab …", in a viewport 1600 wide) renders the pack's gallery examples and its element samples and
   asserts, through computed styles and element geometry: the screen's client size is 1024 × 768 inside an
   outline; the `Desktop` background is `rgb(51, 102, 152)`; the `Deskbar` is at the top right, at most 160 wide,
   the BeOS logo on top, the tray below it with the clock at its right, the Tracker's item below the tray; the
   desktop icons' names are white; every window's tab is narrower than the window at its top left above the
   frame, the close box at the tab's left and the zoom box (square) at its right, the focused tab
   `rgb(255, 203, 0)` and the others `rgb(232, 232, 232)`, a window's frame `rgb(216, 216, 216)` and a Tracker
   window's view white; the home window's headers are Name, Size and Modified with its count at the bottom left;
   a button is rounded on the panel grey, the default one outlined; a check box that is on shows
   `rgb(27, 82, 140)`, a chosen radio button's centre is that colour; a text control is white, a menu field grey
   with its down arrow; the scroll bar's knob carries three grip lines; the status bar is `rgb(50, 150, 255)`; the
   alert's strip differs from its panel with the icon at its left and the buttons at its bottom right; a list is
   white with its selection `rgb(184, 184, 184)`; the Be menu is `rgb(219, 219, 219)` with at least three items
   leading on, their arrows drawn, and the highlighted item `rgb(152, 152, 152)`; in dark the desktop and the
   focused tab keep their colours (C2–C7).
4. The conformance case `beos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["beos"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_beos.py` (`BeosPackTests`): the pack's own examples are, in index order,
   `beos-desktop`, `beos-running` and `beos-mediaplayer`, each with `packs: ["beos"]`, device `desktop`, chrome
   `none` and a title starting "BeOS R5: " (the mimics naming NetPositive and MediaPlayer), holding the parts C9 and
   C11 name and rendering light and dark without a diagnostic; each Deskbar lists the Be menu, the tray and then the
   Tracker; the period of C12 (`truecolor`, the mapped icons, no magnifier, text fallback, `photo`); the
   `beos-logo` glyph, `BeMenu` drawing it, and the notice of C13; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `beos` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no longer
   counts `beos` pending; `TrademarkTests` finds `beos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-beos.spec.mjs` (test "TC-1: beos shows applications running …"): NetPositive's
   window has the focus and the yellow tab, StyledEdit's tab is grey; the open Be menu lies left of the Deskbar on
   the menu grey; the Deskbar lists Tracker, NetPositive and StyledEdit; MediaPlayer's window is focused beside
   Pulse with at least two status bars, and the Deskbar lists MediaPlayer. `period.spec.mjs` checks `beos` light and
   dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
