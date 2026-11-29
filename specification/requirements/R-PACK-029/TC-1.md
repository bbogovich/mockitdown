---
id: TC-1
title: The blackberry pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_packs.py` (one test class per pack, here `BlackberryPackTests`): `blackberry`'s
   `pack.json` has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of
   C2 (480 × 360 for every form, chrome `none`), the light tokens of C3 (`bg` white, `fg` black, `dark-1`,
   `dark-2`, `on-dark`, `hl-1`, `hl-2`, `on-hl`, `sel`, `on-sel`, `accent`, `divider`, `title-1`, `title-2`,
   `title-fg`, `menu-bg`, `date-bg`, `field-bg`, `btn-1`, `btn-2`, `case` `#1c1c1c`), a font starting with
   `"BBAlpha Sans"` and ending in `sans-serif`, dark tokens equal to the light ones, and every element C8 names
   with its role; the `Banner` sample is the home banner with the time, the date and the carrier before the
   `Spacer` and the new-message indicator before the battery after it, and the `Indicator` sample the `signal`
   kind reading 3G; the `Dock` sample holds six `AppIcon`s and the `IconGrid` sample at least twelve, one
   selected in each; the `ListField` sample holds a `date` row, one selected row, the detail 10:31a and the
   `msg-unread` glyph; the `MenuPopup` sample is open without a caret, its items Open, Reply and Forward first,
   one selected, with the open, reply, forward and delete glyphs; the `Dialog` sample has no header, the
   `alert-question` glyph, its message and the buttons Save, Discard and Cancel; the `ObjectChoiceField` sample
   shows its label and the `arrow-down` glyph, the `CheckboxField` sample is checked, the `EditField` sample shows
   To:, `ActivityIndicator()` is circular and `SeparatorField()` a separator; the stylesheet holds the parts of
   C3 to C7; the pack is placed after `wince`, last in the Mobile group (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: blackberry shows the Home screen, the banner,
   lists, the menu and dialogs …") renders the pack's gallery examples and its element samples and asserts,
   through computed styles and element geometry: the pack's four examples first, in order; the screen's client
   size is 480 × 360 inside an outline; the banner at the top of every example, as wide as the screen, a
   gradient holding `rgb(58, 58, 58)` and `rgb(27, 27, 27)` with white text, the time first at its left and the
   battery within 14 points of its right; the Home screen's wallpaper dark, its grid of eighteen icons in three
   rows, one focused with the highlight `rgb(47, 123, 201)` to `rgb(26, 79, 139)` and only its name shown, white,
   above the icons; the dock's icons in one row and the focused name above the dock; the title bar's gradient
   from `rgb(244, 244, 244)`, its title bold; in Messages the title bar directly under the banner, one focused
   row in the highlight with white text, the other rows with a one-point rule and no highlight, the date row
   `rgb(230, 230, 230)`; the menu flush with the screen's right, top and bottom, narrower than half the screen,
   white, one item highlighted; the dialog sample's icon left of its message, its three buttons stacked, the first
   in the highlight and the second not, its corners rounded; the choice field's arrow right of its value with no
   box; a square check box with a one-point frame; an edit field with only an underline; a focused button
   rounded in the highlight; in dark the same white list and dark banner (C2–C7).
4. The conformance case `blackberry-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["blackberry"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_packs.py` (`BlackberryPackTests`): the pack's own examples are, in index order,
   `blackberry-desktop`, `blackberry-running`, `blackberry-messenger` and `blackberry-calendar`, each with
   `packs: ["blackberry"]`, device `phone`, chrome `none` and a title starting "BlackBerry OS 5: " (the mimics
   naming Messages, BlackBerry Messenger and Calendar), holding the parts C9 and C11 name and rendering light and
   dark without a diagnostic; each screen starts with its one banner; the omitted shared examples of C12; the
   period of C12 (`truecolor`, the mapped icons, each a glyph of the pack, no magnifier, text fallback,
   `photo`); the seven-path `blackberry-logo` glyph, its pebbles inside the `bbm` and `app-world` glyphs, and the
   notice of C13; the example-site page holds both desktops' bodies. `SystemExamplesTests` lists `blackberry` in
   its built and running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `blackberry` pending;
   `TrademarkTests` finds `blackberry` drawing a logo with its notice (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: blackberry shows applications running …"):
   BlackBerry Messenger's title bar lies directly under the banner, its five conversation lines below it, each
   sender's name bold, the contact's `rgb(26, 79, 139)`, and the edit field at the bottom of the screen;
   Calendar's table holds at least sixteen cells and its reminder dialog is centred in the screen with its three
   buttons stacked. `period.spec.mjs` checks `blackberry` light and dark like every pack with a period
   (R-PACK-031.TC-1) (C11, C12).
