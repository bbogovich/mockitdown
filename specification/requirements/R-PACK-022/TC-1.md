---
id: TC-1
title: The gem pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_gem.py` (`GemPackTests`): `gem`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3 (light colours only the four, dark only black and white), and every element C8
   names with its role; `DriveIcon("A")` renders its letter, "FLOPPY DISK" and the glyph `gem:drive`,
   `TrashIcon()` "TRASH" and `gem:trash`, `InfoLine()` its default text, an `Alert` each of the three icons and
   a primary button, `Alert("Weather", message: …)` both its title and its message, the `ItemSelector` sample its title, both fields, a list, OK and Cancel; the stylesheet
   holds the parts of C4 to C7; the pack is placed after `mac-classic` and before `win1` (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-gem.spec.mjs` (test "TC-1: gem shows the GEM Desktop …") renders the
   pack's gallery examples and its element samples and asserts, through computed styles and element
   geometry: the `Desktop` background is `rgb(0, 224, 0)`, the drives A and B labelled FLOPPY DISK lie down
   the left under the menu bar and the trash can at the bottom left; the menu bar is white with Desk, File,
   View and Options; an open menu is white with a black border and a `1px 2px` black shadow, a disabled item
   under a `repeating-conic-gradient`; the active window's mover is dithered black and white, an inactive one
   plain white, the info line counts bytes and items; an `Alert` shows `gem:exclamation` and its default
   button border is thicker than its other buttons'; the `ItemSelector` shows ITEM SELECTOR, a Directory
   field, a Selection field, a list and OK and Cancel; in dark the desktop is a black and white dither and
   windows stay white (C3–C7). Its test "TC-1: a gem alert shows its title and its message" draws
   `Alert("Weather", message: …)` alone: the title and the message both show, the message under the title and
   aligned with it, both right of the icon (C7).
4. The conformance case `gem-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["gem"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_gem.py` (`GemPackTests`): the pack's own examples are, in index order,
   `gem-desktop`, `gem-running` and `gem-basic`, each with `packs: ["gem"]`, device `desktop`, chrome `none`
   and a title starting "GEM (Atari ST): " (the mimics naming 1st Word Plus and GFA BASIC), holding the
   parts C9 and C11 name and rendering light and dark without a diagnostic; they name no colour but the four;
   the period of C12 (both palettes, the mapped icons, text fallback, `dither-1bit`); the `atari-logo` glyph,
   `DesktopInfo` drawing it and the notice of C13; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `gem` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no
   longer counts `gem` pending; `TrademarkTests` finds `gem` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-gem.spec.mjs` (test "TC-1: gem shows applications running …"): the
   running example's desktop is green, its menu bar holds Desk, File, Block and Style, no drive is shown, the
   letter's window `A:\LETTER.DOC` is inactive and the Control Panel active, every window inside the screen
   under the menu bar; the BASIC editor has at least ten buttons. `period.spec.mjs` checks `gem` light and
   dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
