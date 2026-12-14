---
id: TC-1
title: The irix pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
---

With the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_irix.py` (`IrixPackTests`): `irix`'s `pack.json` has the `framework`, `version` and import modules
   of C1, the default device, sizes and chrome of C2, the light tokens C3 names (the dark ones the same) and
   the Helvetica font, every element and modifier C8 names with its role, the Toolchest's menu titles (C5),
   the `period` keys of C10 and the `trademarks` notice naming Silicon Graphics, SGI, IRIX and the cube logo
   (C11) (C1, C2, C3, C5, C8, C10, C11).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `win31` (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-irix.spec.mjs` (test "TC-1: irix …") renders the pack's examples and element samples and asserts,
   through computed styles and element geometry: the `desktop` frame's content is 1280 × 1024 (R-DEV-001.TC-2);
   the active 4Dwm title bar has `title-bg` and an inactive one `title-inactive-bg`, with the window-menu button
   at its left and the minimise and maximise buttons at its right; the Toolchest sits at the desktop's top left;
   unpositioned desktop icons line up down its right edge; a desktop icon is an SVG whose size follows
   `.iconSize(_:)`; the `Thumbwheel` and the Directory View's roller are present; the cube logo is drawn on
   `AboutIrix` from the pack's own files with no network request (C2, C3, C4, C5, C6, C7, C11).
4. The gallery's `irix` Examples tab lists `irix-desktop`, `irix-running`, `irix-winterm`, `irix-jot` and
   `irix-system-manager` before the shared examples, each rendering without a diagnostic, and the example site's
   IRIX page shows `irix-desktop` and `irix-running` (R-PACK-008.TC-2) (C9). `IrixPackTests` checks each example's
   index entry (title starting "IRIX 6.5: " and naming the application it mimics), the parts it must show, no
   colour written in the pattern, exactly one active window per desktop, winterm drawn over jot with a minimised
   application and two desks in `irix-running`, and the System Manager's chosen category and colours (C7, C8, C9).
   `retro-irix.spec.mjs` (test "TC-1: irix shows winterm in front of jot …"), light and dark: each example's frame
   is 1280 × 1024 on the blue desktop with the Toolchest at its top left; every window lies inside the screen; exactly
   one is active, khaki and on top, the others grey; the Desks Overview's menu bar and two desks, the current one
   outlined in yellow; the minimised icon down the right edge; winterm white on black in the fixed-width font with the
   session's commands; jot's menu bar over at least ten lines on white; System Manager's menu bar, the categories on
   teal with only the chosen one's bullet green, the page on pale yellow at the right, and the status line along the
   bottom (C4, C5, C7, C8, C9).
5. `period.spec.mjs` runs for `irix`: a shared example shown in the pack paints only period colours and shows only
   the pack's own icons or the fallback (R-PACK-031.TC-1) (C10).
6. The conformance case `irix-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).
