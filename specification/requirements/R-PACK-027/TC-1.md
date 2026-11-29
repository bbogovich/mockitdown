---
id: TC-1
title: The palm pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_packs.py` (one test class per pack, here `PalmPackTests`): `palm`'s `pack.json` has
   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 440
   for every form, chrome `none`), the light tokens of C3 (`paper` and `bg` `#b8c4a8`, `ink` and `fg` `#101010`,
   `lcd-1`, `lcd-2`, `case` `#a4a6a4`, `silk`, `silk-ink`), a font ending in `sans-serif`, the dark tokens of C3,
   and every element C8 names with its role; the `FormTitle` sample holds its title and a pop-up
   `CategoryTrigger`; `PopupTrigger`, `SelectorTrigger` and `PushButton` render their variants `popup`,
   `selector` and `push`, the `PushButtonGroup` sample three push buttons one selected; the `MenuBar` sample has
   one open menu and the shortcut "N"; the `Alert` sample is an alert titled "Delete Memo" with the
   `alert-confirm` glyph; the `PalmScreen` sample holds the Launcher before the silkscreen, the battery gauge
   and the application glyphs; `Keyboard()` draws at least 40 keys among them q, p, a, l, z, m, tab, cap, shift
   and space; the stylesheet holds the parts of C3 to C7; the pack is placed after `newton` in the Mobile group
   (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: palm shows the Palm V's screen, the form title
   tab, the Launcher and the silkscreen …") renders the pack's gallery examples and its element samples and
   asserts, through computed styles and element geometry: the face's client size is 320 × 440 inside an
   outline; the `PalmScreen` background is `rgb(184, 196, 168)` with ink `rgb(16, 16, 16)`; the Launcher is
   320 points tall at the top and the silkscreen 120 points below it, its print `rgb(72, 76, 67)` through a
   mask; the title tab is black with white bold text, its top right corner rounded, at the left of a rule
   drawn across the title; the category trigger at the right, its triangle drawn, the battery gauge between
   the tab and the trigger; at least ten icons four to a row, each above its name; a button rounded with a
   two-point (one-pixel) frame; push buttons adjacent, only the selected one inverted; a pop-up trigger
   unframed with its triangle; a selector trigger dotted; a field dotted underneath; a check box square; an
   alert framed, its title bar black across its width, its icon at the left; a scroll bar upright; in dark the
   screen is `rgb(16, 16, 16)` with ink `rgb(184, 196, 168)` and the silkscreen unchanged (C2–C7).
4. The conformance case `palm-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["palm"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_packs.py` (`PalmPackTests`): the pack's own examples are, in index order,
   `palm-desktop`, `palm-running` and `palm-datebook`, each with `packs: ["palm"]`, device `phone`, chrome
   `none` and a title starting "Palm OS 3.5: " (the mimics naming Memo Pad and Date Book), holding the parts C9
   and C11 name and rendering light and dark without a diagnostic; each has one silkscreen after its form's
   title; the omitted shared examples of C12; the period of C12 (the palette, the mapped icons, no magnifier,
   text fallback, `dither-1bit`); the `palm-logo` and `hotsync` glyphs, `PalmInfo` drawing the logo, and the
   notice of C13; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `palm` in its
   built and running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `palm` pending;
   `TrademarkTests` finds `palm` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: palm shows applications running …"): Memo Pad
   fills the 320 × 320 screen; the menu bar sits at the top left of the screen, the open title inverted, the
   menu below the bar with the shortcut at its right; the memo's lines drawn by a gradient, the scroll bar
   upright, the buttons at the bottom of the form; Date Book holds at least sixteen table cells, a selected
   push button inverted and its buttons at the bottom. `period.spec.mjs` checks `palm` light and dark like
   every pack with a period (R-PACK-031.TC-1) (C11, C12).
