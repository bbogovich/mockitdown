---
id: TC-1
title: The win1 pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_packs.py` (one test class per pack, here `Win1PackTests`): `win1`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: win1 …") renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: a `MenuBar` background is `rgb(252, 252, 84)`; a window caption background colour is `rgb(84, 84, 252)`; the `VScrollBar` track is `rgb(252, 84, 84)`; the `Desktop` background image alternates `rgb(84, 84, 252)` and `rgb(84, 252, 252)`; the `IconArea` background image alternates `rgb(84, 252, 252)` and `rgb(84, 252, 84)` (C4, C5, C6, C7).
4. The conformance case `win1-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["win1"]`
   and renders in the Examples tab without a diagnostic (C9).
