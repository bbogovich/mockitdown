---
id: TC-1
title: The wince pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
---

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_wince.py` (`WincePackTests`): `wince`'s `pack.json` has
   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (480 × 640
   for every form, chrome `none`), the light tokens of C3 (`bg` white, `fg` black, `nav-1`, `nav-2`, `nav-fg`,
   `cmd-bg`, `cmd-fg`, `sel`, `on-sel`, `accent`, the menu and field colours, `face`, `shadow`, `case`
   `#2e3138`), a font starting with `Tahoma` and ending in `sans-serif`, dark tokens equal to the light ones,
   and every element C8 names with its role; the `NavigationBar` draws the `windows-logo` glyph before its
   title, its sample holding the connectivity and speaker icons, the time and the `OkButton` after it;
   `OkButton()` is the `ok` variant reading "ok", and `kind: "close"` reaches the markup; the `StartMenu` sample
   is open, its `RecentPrograms` before Today, its last four items Programs, Settings, Find and Help after the
   divider, with the program glyphs; the `TodayScreen` sample holds the date row (`kind: "date"`) and the
   Windows flag, owner, calendar, inbox and tasks glyphs in that order; the `CommandBar` sample holds New
   (`kind: "new"`), Edit and Tools before the input-panel button (`kind: "sip"`), and the `CommandBarMenu`
   sample is open without a caret; the `TabControl` sample places three tabs at the bottom; the `MessageBox`
   sample is a `messagebox` titled "Pocket Word" with the `alert-question` glyph, the `Notification` sample a
   `notification` with Dismiss; `InputPanel()` draws 60 keys, rows starting at 123, Tab, CAP, Shift and Ctl;
   the scroll bar, document edit, combo box arrow and date picker render; the stylesheet holds the parts of C3
   to C8; the pack is placed after `palm` in the Retro Mobile group (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-wince.spec.mjs` (test "TC-1: wince shows the Today screen, the Start menu, the
   navigation and command bars …") renders the pack's gallery examples and its element samples and asserts,
   through computed styles and element geometry: the screen's client size is 480 × 640 inside an outline, its
   background white; the `NavigationBar` 52 points tall at the top, its background a gradient from
   `rgb(10, 36, 106)` to `rgb(58, 110, 165)`, its title white and bold, the flag at its left before the title
   and the actions at its right; the ok button a circle at the right of the bar; the `CommandBar` 52 points
   tall at the bottom, `rgb(214, 211, 206)`, New at its left with its arrow drawn and the input-panel button at
   its right; the Start menu white and framed, just below the bar at the left and above the command bar, the
   recent icons at its top, Programs, Settings, Find and Help last after the separator; the Today rows with
   their icons left of their text; a button grey with a two-point frame, a check box square, a radio button
   round, an edit box white with a black frame, a combo box's arrow at its right, a list's selection the dark
   blue with white text, a scroll bar upright; a tab control's tabs below its page, the selected one white, the
   others grey; a message box framed, its title bar the blue gradient across its width, its icon at the left;
   a command bar menu opening above its name; in dark the same white screen and blue bar (C2–C8).
4. The conformance case `wince-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["wince"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_wince.py` (`WincePackTests`): the pack's own examples are, in index order,
   `wince-desktop`, `wince-running` and `wince-calendar`, each with `packs: ["wince"]`, device `phone`, chrome
   `none` and a title starting "Pocket PC 2002: " (the mimics naming Pocket Word and Calendar), holding the
   parts C9 and C11 name and rendering light and dark without a diagnostic; each has one navigation bar before
   one command bar; the omitted shared examples of C12; the period of C12 (`truecolor`, the mapped icons, no
   magnifier, text fallback, `photo`); the `windows-logo` glyph drawn by the `NavigationBar` and the notice of
   C13; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `wince` in its built and
   running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `wince` pending; `TrademarkTests` finds
   `wince` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-wince.spec.mjs` (test "TC-1: wince shows applications running …"): Pocket
   Word's white document area lies between the navigation bar and the input panel, the panel 160 points tall
   directly above the command bar with 60 keys in five rows on `rgb(214, 211, 206)`; Calendar's day strip lies
   directly under the navigation bar with the selected day `rgb(10, 36, 106)`, at least sixteen table cells, a
   pressed view button, and the reminder between the navigation and command bars; in both command bars every item
   starts where the one before it ends and the input-panel button lies whole inside the bar; the buttons of the shared
   `sign-in` form lie inside their card's padding, their labels set to end in an ellipsis. The test runs a second time in a
   Linux reader's wider letters (R-WEB-005.C7), with the same result. `period.spec.mjs` checks
   `wince` light and dark like every pack with a period (R-PACK-031.TC-1) (C7, C8, C11, C12).
