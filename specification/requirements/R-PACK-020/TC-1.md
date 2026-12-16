---
id: TC-1
title: The win1 pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_win1.py` (`Win1PackTests`): `win1`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-win1.spec.mjs` (test "TC-1: win1 …") renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: a `MenuBar` background is `rgb(255, 255, 85)`; a window caption background colour is `rgb(85, 85, 255)`; the `VScrollBar` track is `rgb(255, 85, 85)`; the `Desktop` background image alternates `rgb(85, 85, 255)` and `rgb(85, 255, 255)`; the `IconArea` background image alternates `rgb(85, 255, 255)` and `rgb(85, 255, 85)` (C4, C5, C6, C7).
4. The conformance case `win1-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["win1"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_win1.py` (`Win1PackTests`): the pack's own examples are, in index order,
   `win1-calendar-cardfile`, `win1-desktop` and `win1-running`, the two new ones with `packs: ["win1"]`,
   device `desktop`, chrome `none` and a title starting "Windows 1.0: ", holding the parts C11 names and
   rendering light and dark without a diagnostic; the running example names no colour but black, white
   and the two greys; no shared pattern omits `win1` or gives it a variant but a compact one (R-PACK-008.C47); the stylesheet holds the
   rules of C12; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `win1`
   in its built and running packs (R-PACK-008.TC-2) (C11, C12).
7. `typescript/tests/browser/retro-win1.spec.mjs` (test "TC-1: win1 shows the MS-DOS Executive desktop
   …"): in the gallery, the desktop has the one active MS-DOS Executive window across the screen, the
   selected drive black, at least 12 file names and no icon in the icon area below it; the running
   example has Write (active) and Paint (inactive) side by side without overlap, tops level, the icons
   "MS-DOS" and "Notepad" below them, a white canvas and swatches of black, white and the two greys;
   in the shared examples a selected navigation item is white on black, each icon drawn as words is at
   least as wide as its text, each calendar event's time is below its title, each chart area has
   opacity 1 and each of the four statistics' figures fits its box (C11, C12).

