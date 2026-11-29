---
id: TC-1
title: The gsos pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_packs.py` (one test class per pack, here `GsosPackTests`): `gsos`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3, and every element C9 names (C1, C2, C3, C9).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C10).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: gsos …") renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: the `Desktop` sample's volume icons are in its right-hand column; an `AliasIcon` label has `font-style: italic`; an icon with `.iconColor(.red)` is drawn red (`rgb(221, 0, 51)`); the Apple menu's logo stripes are the six `logo-` colours, light green to blue (C3, C4, C5, C6, C7, C8).
4. The conformance case `gsos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C11).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["gsos"]`
   and renders in the Examples tab without a diagnostic (C10).
6. `shared/patterns/index.json` lists `gsos-word-processor`, `gsos-card-stack` and `gsos-paint` with
   `packs: ["gsos"]`, device `screen` and chrome `none`, each rendering without a diagnostic in the Examples
   tab; the browser test finds two Finder windows in `gsos-desktop` (formerly `gsos-finder-desktop`), the front one with a list
   header of three columns (its hidden sort mark not read); R-PACK-008.TC-2 passes for `gsos` (C12). In `test_retro_packs.py`
   (`GsosPackTests.test_application_mimics`, `test_desktop_has_a_list_window_over_the_first`,
   `test_paint_palette_bar`) each mimic holds its parts and renders without a diagnostic in both
   appearances, and the paint program's palette bar holds the sixteen colours of C3 in the Color menu's
   order; in `retro-packs.spec.mjs` ("TC-1: gsos shows the Finder with a list window and three application
   mimics") the front Finder window is the topmost element where the two overlap, the ruler's tab stops lie
   on the ruler above the letter, the letter shows bold, italic and underlined text, the Tools and
   Navigation palettes lie on the screen, the tool column is right of the canvas and the sixteen swatches
   below it have the colours of C3 (C12).
7. `test_mimic_parts` checks the roles, variants and defaults of `Ruler`, `TabStop`, `Palette` and
   `ToolButton` and their rules in the stylesheet, and `test_samples_declared` their samples (C13); the
   browser test's screen boxes are 640 × 400 points, so the mimics' parts placed at the screen's edges lie
   inside it (C14).
