---
id: TC-1
title: The amiga pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
---

Built by #66 as `AmigaPackTests` (with the checks every retro pack shares in `RetroPackChecks`) and the browser
test "TC-1: amiga shows the Workbench 1.3 screen in its four colours":

1. `python/tests/test_retro_packs.py` (one test class per pack): `amiga`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3 (every window part in the palette, the dark tokens the same), the Topaz font, every
   element C8 names with its role, the screen title bar's default title, the requester's Retry and Cancel, the
   Guru Meditation's two lines and a menu shortcut (C1, C2, C3, C4, C6, C7, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: the Workbench screen's background is `rgb(0, 85, 170)`; the screen title bar is white with blue text; the active
   window's frame and title bar are white, an inactive one's title bar blue, window interiors blue; the proportional
   gadget's knob is white in a blue well; menu items are black on white and the highlighted one's background is
   `rgb(255, 136, 0)`; the `GuruMeditation` alert has a solid `rgb(255, 0, 0)` border and red text on black (C3, C4, C5, C6, C7).
4. The conformance case `amiga-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["amiga"]`
   and renders in the Examples tab without a diagnostic (C9).
