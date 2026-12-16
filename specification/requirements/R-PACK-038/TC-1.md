---
id: TC-1
title: The visi-on pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C10, C11, C12]
---

Built by #148, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): `visi-on`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C7
   names, the `period` keys of C11 with its glyphs, and the notice of C10 (C1, C2, C3, C7, C11, C10).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `lisa` (R-PACK-008.TC-1 step 6) (C1, C7).
3. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-1: visi-on …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 640 × 400 (R-DEV-001.TC-2); in `visi-on-desktop`,
   the desktop's
   vertical black and white stripes; the global command line along the bottom under its rule, its eight commands black on
   white at their places; the Services window, inactive, and Archives over it with its frame doubled, both at the picture's places, every command of Archives inside its window, each with a white
   title bar without the V, a black interior, and the prompt and command lines black on white below; the applications
   after the V, 16 points apart, then `Archives` after a blank line, without it; Archives' path and its one selected line
   inverted; nothing but black and white painted; in the element samples, two `ClosedWindow`s stacked in the upper right,
   sharing a rule; a chosen command inverted; Word's status fields, ruler and text between its margins; Calc's lettered and
   numbered grid with one cell and its headings inverted; Graph's hatched areas and legend; the V drawn through the
   `--mkd-visi-logo` mask at least 12 points tall, and nothing fetched (C2, C3, C4, C5, C6, C7, C8, C10).
4. `VisiOnPackTests` checks `visi-on-desktop`'s index entry (`packs: ["visi-on"]`, device `desktop`, chrome `none`, title
   starting as C8 says), the parts C8 names, and no colour written in the pattern; the V of C10 drawn from the pack's own SVG mask with no network request, on an application's title bar, Services item and closed window; a `trademarks` notice naming Visi On, VisiCorp and the V logo (C8, C10).
5. `period.spec.mjs` and `test_period.py` run for `visi-on`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.TC-1) (C11).
6. The conformance case `visi-on-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).
