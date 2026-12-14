---
id: TC-1
title: The perq pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C10, C11, C12]
---

Built by #146, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_perq.py` (`PerqPackTests`): `perq`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C7
   names, the `period` keys of C10 with its glyphs, and the notice of C11 (C1, C2, C3, C7, C10, C11).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `xerox-alto` (R-PACK-008.TC-1 step 6) (C1, C7).
3. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-1: perq …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 768 × 1024 (R-DEV-001.TC-2); in `perq-desktop`,
   the title line a black band across the top with the path, `POS F.1` and the time in white; the log's lines below it; the `Pick a command:` menu framed in black with its title band, twelve commands centred, one inverted, and its scroll bar along the bottom; nothing but black and white painted; in the element samples, a `PerqWindow` framed 2 points black with the resize box at its upper right; the `ButtonLegend` at the bottom left; the `ConfirmBox` with framed Yes and No (C4, C5, C6, C8).
4. `PerqPackTests` checks `perq-desktop`'s index entry (`packs: ["perq"]`, device `desktop`, chrome `none`, title
   starting as C8 says), the parts C8 names, and no colour written in the pattern; no logo glyph or mask in the pack; a `trademarks` notice naming PERQ (C8, C11).
5. `period.spec.mjs` and `test_period.py` run for `perq`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C10).
6. The conformance case `perq-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).
