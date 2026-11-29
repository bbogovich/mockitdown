---
id: TC-1
title: The amiga pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11]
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
   gadget's knob is white in a blue well; the active window's title is blue; menu items are blue on white and the highlighted one
   complemented, its background `rgb(0, 0, 0)` and its text `rgb(255, 136, 0)` (#115); the `GuruMeditation` alert has a solid `rgb(255, 0, 0)` border and red text on black (C3, C4, C5, C6, C7).
4. The conformance case `amiga-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["amiga"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_packs.py` (`AmigaPackTests`): the pack's own examples are, in index order,
   `amiga-desktop`, `amiga-running`, `amiga-paint` and `amiga-basic`, each with `packs: ["amiga"]`, device
   `desktop`, chrome `none` and a title starting "Amiga Workbench 1.3: " (the mimics naming Notepad, Deluxe Paint
   and AmigaBASIC), holding the parts C9 and C11 name and rendering light and dark without a diagnostic; they
   name no hex colour and paint only with the tokens `wbBlue`, `wbWhite`, `wbBlack` and `wbOrange`; the desktop
   and the running screen leave their two disks and the RAM disk unpositioned; the example-site page holds both
   desktops' bodies. `SystemExamplesTests` lists `amiga` in its built and running packs (R-PACK-008.TC-2)
   (C4, C9, C11).
7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: amiga shows the desktop, applications running, a
   paint program and a BASIC interpreter …"): each of the four examples fills the 640 × 512 screen, blue under
   the white screen title bar at its top, every window inside it, and every background, text and border colour
   painted on it is `rgb(0, 85, 170)`, white, black or `rgb(255, 136, 0)`; on the desktop the three disk icons
   stand one below the other at the right edge, the Workbench disk's window inactive (blue title bar) and the
   Utilities drawer active (white title bar, blue title) holding Clock and Notepad; on the running screen the
   Notepad is the one active window, the Workbench, Calculator, AmigaShell and Clock windows inactive, the Clock
   shown and the Calculator's sixteen digit, point, operator and CA keys inside its window; the paint program's picture is at least 560 points wide
   under the title bar, its eighteen tools in two columns right of it with only the rectangle chosen, orange, and
   its shapes in white, black and orange; the BASIC interpreter's List window is active over the inactive BASIC
   window, which holds "Box 3 of 3" and six shapes stroked white, black, orange, white, black, orange (C2–C5, C9,
   C11).
