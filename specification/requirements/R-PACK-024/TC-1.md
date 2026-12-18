---
id: TC-1
title: The riscos pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_riscos.py` (`RiscosPackTests`): `riscos`'s `pack.json` has
   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (640 × 512 for
   `desktop`, `wide`, `tablet` and `phone`, 480 × 300 with chrome `window` for `window`), the light tokens of C3
   (`desktop` `#777777`, `workarea` and `iconbar` `#dddddd`, `title-focus` `#eeeebb`, `title-bg` and `furniture`
   `#bbbbbb`, `well` `#999999`, `slider` `#dddddd`, `caret` `#dd0000` and the others C7 uses), no colour outside the
   sixteen Wimp colours and dark tokens equal to the light ones, and every element C8 names with its role;
   `DiscIcon(":0")` and `DiscIcon("HardDisc4", icon: "harddisc")` render `data-kind="device"`, their names and the
   glyphs `riscos:floppy` and `riscos:harddisc`, `IconBarIcon(icon: "edit")` no `kind`; the `SaveBox` sample
   "Save as:", the glyph `riscos:file-text` and OK; the `Menu` sample is open with a divider, the glyphs
   `riscos:arrow-right` and `riscos:tick` and `data-kind="submenu"`; the stylesheet holds the parts of C2 to C7;
   the pack is placed after `nextstep` and before `win31` (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-riscos.spec.mjs` (test "TC-1: riscos shows the RISC OS 3.11 desktop …") renders
   the pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
   the screen's client size is 640 × 512 inside an outline; the desktop is `rgb(119, 119, 119)`; the icon bar lies
   along the bottom of the screen across its width, `rgb(221, 221, 221)` under a black rule, with at least two
   device icons from its left and the applications right of its middle, the `TaskManagerIcon` last at its right
   end; the `Window` sample's title bar is `rgb(238, 238, 187)` and every other window's `rgb(187, 187, 187)`; every
   window has a black border, the back and close icons 42 points wide at the left of its title bar, the
   toggle-size icon 21 points wide at the right, the title centred between them, a vertical scroll bar 21 points
   wide at the right and a horizontal one 21 points tall, both on `rgb(153, 153, 153)`, and the adjust-size icon
   21 × 21 at the bottom right; the hard disc's Filer window has a light grey work area and a selected icon's
   name is white on black; an open menu's title is black on `rgb(187, 187, 187)` above white items with a black
   border, a divider, at least two items with arrows, the highlighted item black with white text; the save box's
   name field is white with a black border below the file icon and left of OK; an action button is light grey
   with a black border, the default one outlined; a chosen option icon shows `rgb(0, 204, 0)`, a check icon that
   is on `rgb(0, 68, 153)`; a writable icon is white with a `rgb(221, 0, 0)` caret; a bump icon is
   `rgb(0, 187, 255)`; in dark the desktop and the icon bar keep their colours (C2–C7).
4. The conformance case `riscos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["riscos"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_riscos.py` (`RiscosPackTests`): the pack's own examples are, in index order,
   `riscos-desktop`, `riscos-running` and `riscos-draw`, each with `packs: ["riscos"]`, device `desktop`, chrome
   `none` and a title starting "RISC OS 3: " (the mimics naming Edit and Draw), holding the parts C9 and C11 name and
   rendering light and dark without a diagnostic; each icon bar lists its discs before the applications and the
   `TaskManagerIcon` last; they name no colour outside the sixteen Wimp colours (named colours only those whose
   tokens are Wimp colours); the period of C12 (the sixteen colours, the mapped icons, text fallback,
   `dither-palette`); the `acorn-logo` glyph, `TaskManagerIcon` drawing it, and the notice of C13; the example-site
   page holds both desktops' bodies. `SystemExamplesTests` lists `riscos` in its built and running packs
   (R-PACK-008.TC-2); `test_period.py` no longer counts `riscos` pending; `TrademarkTests` finds `riscos` drawing a
   logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-riscos.spec.mjs` (test "TC-1: riscos shows applications running …"): Edit's
   document window has the input focus, its title bar `rgb(238, 238, 187)` over a white work area; its menu's title
   is light grey and its highlighted item black; the Task Manager's window shows at least three bars, each
   `rgb(221, 0, 0)`; at least three applications stand on the icon bar, the `TaskManagerIcon` last; Draw shows at
   least eight tools, the save box and a focused window. `period.spec.mjs` checks `riscos` light and dark like
   every pack with a period (R-PACK-031.TC-1) (C11, C12).

8. `typescript/tests/browser/swiftui-details.spec.mjs`, in both letters: the badge of an `IconButton` and of a `Button` with a
   picture alone stands right of the picture and within the button (C14).

9. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, in both letters: the badges of `Button("Alerts")` and `Button("Inbox messages")` stand after their word,
   inside the button, and the word is whole (C14).
10. `python/tests/test_swiftui_small_faults.py` `PackRules.test_riscos_bell_has_no_red_marks`: the period's `bell` is the glyph `bell`,
   without the red `#dd0000` of the glyph `alarm`, which keeps it (C12).
