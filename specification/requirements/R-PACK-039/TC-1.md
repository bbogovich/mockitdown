---
id: TC-1
title: The news pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14]
---

Built by #150, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_news.py` (`NewsPackTests`): `news`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token base sets
   set, the dark ones the same) and the fonts, every element and modifier C8 names, the `period` keys of C11 with
   its glyphs and exactly the 225 colours, and the notice of C13 (C1, C2, C3, C8, C11, C13).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `geos` (R-PACK-008.TC-1 step 6) (C1, C8).
3. `typescript/tests/browser/retro-news.spec.mjs` (test "TC-1: news …"), light and dark, through computed styles and
   element geometry: the `desktop` frame's content is 1152 × 900 (R-DEV-001.TC-2) on `#3f9fbf`; a LiteWindow's
   14-point white border inside and outside 1-point black outlines, its italic title centred at the top, the close
   control at the top left and the stretch control at the bottom right, with no shadow; the Console's two 16-point
   scroll bars with arrows and a trough; the root menu's seven centred items ending in `=>`, its 2-point outline and
   8-point `#7f7f7f` shadow, the chosen item white on black, its open submenus overlapping it and the pointer on the
   innermost chosen item; the round clock with no window, its hands at the time given
   and the mark at twelve; the Backgammon board's 24 points; the toolkit's items; the icon 64 points square; unpositioned icons along the
   bottom edge (C2, C3, C4, C5, C6, C7, C8).
4. `NewsPackTests` checks `news-desktop`'s index entry (`packs: ["news"]`, device `desktop`, chrome `none`, title
   starting as C9 says), the parts C9 names, and no colour written in the pattern; no Sun logo glyph or mask exists in
   the pack; its `trademarks` notice names Sun, NeWS and SunView (C9, C13).
5. `period.spec.mjs` and `test_period.py` run for `news`: a shared example shown in the pack paints only the palette's
   colours, shows only the pack's own icons or the fallback words, and draws the controls C12 names in their Lite
   forms, with no variant or omission (R-PACK-031.TC-1) (C11, C12).
6. The conformance case `news-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C14).
