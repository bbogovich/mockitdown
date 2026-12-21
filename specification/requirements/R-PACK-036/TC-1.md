---
id: TC-1
title: The xerox-alto pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C11, C12, C13]
---

Built by #144, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_xerox_alto.py` (`XeroxAltoPackTests`): `xerox-alto`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C8
   names, the `period` keys of C11 with its glyphs, and the notice of C12 (C1, C2, C3, C8, C11, C12).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `nls` (R-PACK-008.TC-1 step 6) (C1, C8).
3. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-1: xerox-alto …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 606 × 808 (R-DEV-001.TC-2); in `xerox-alto-desktop`,
   Neptune's Start, Quit, Clear and Type buttons framed in black, two panels with their header lines, the selected files inverted (white on black), nothing but black and white painted; in the element samples, the Executive sample's lines in the top 16 lines of the screen; a `BravoWindow`'s name bar black the full width with white text; a Smalltalk window's name in bold black in a white, black-framed tab above its top-left corner on the 50 % grey screen; the browser's four panes side by side over the code pane, a wavy rule at both ends of each list, one item inverted in each, the method's name in bold; the pop-up menu's highlighted item inverted (C4, C5, C6, C7, C9).
4. `XeroxAltoPackTests` checks `xerox-alto-desktop`'s index entry (`packs: ["xerox-alto"]`, device `desktop`, chrome `none`, title
   starting as C9 says), the parts C9 names, and no colour written in the pattern; no logo glyph or mask in the pack; the notice "Xerox is a trademark of XRX Brandco LLC. The Alto was a computer of Xerox Corporation; Xerox's current trademark list does not include Alto.", and the pack page citing Xerox's website terms (C9, C12).
5. `period.spec.mjs` and `test_period.py` run for `xerox-alto`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.TC-1) (C11).
6. The conformance case `xerox-alto-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C13).
