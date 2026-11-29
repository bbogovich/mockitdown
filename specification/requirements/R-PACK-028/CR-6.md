---
id: R-PACK-028.CR-6
target: R-PACK-028
kind: revision
version: 0.19.10
date: 2026-11-29
issue: 73
summary: "as built (#73): the wince pack built: the 480 x 640 screen with the case outside on every form, the Pocket PC 2002 theme repeated in dark, the navigation bar with the Windows flag and ok, the Start menu with its recent programs, the Today screen, the command bar with New, its menus and the input-panel button, the input panel, bottom tabs, message boxes and notifications, the added elements, the examples wince-desktop (wince-screen), wince-running and wince-calendar, the period with nine shared examples omitted, the Windows logo and its notice; TC-1, TC-M1"
from: 20628a6ccd95
to: 53e559fc5a26
---

## Clauses

@ C1 edit
~ The pack `wince` MUST imitate Pocket PC 2002 on Windows CE 3.0 [-(2001),-]{+(2001, 240 × 320 colour),+} with `framework` naming it, `version` "Pocket PC 2002", and the import modules `WindowsCE`, `PocketPC`, `WinCE` and `WindowsMobile`, listed in the Mobile group after `palm` (R-PACK-008.C9).
@ C2 edit
~ Its default device MUST be `phone` at 480 × 640 points [-(the-]{+showing the whole screen: the+} 240 × 320 screen at two points per [-pixel),-]{+pixel,+} chrome [-`none`.-]{+`none`, with the device's case (`case` `#2E3138`) drawn as an outline outside the screen (R-DEV-001.C4); the devices `tablet`, `desktop` and `wide` MUST be the same screen.+}
@ C3 edit
~ Its light tokens MUST use the Pocket PC 2002 default theme: {+the +}navigation bar a dark blue gradient from {+`nav-1` +}`#0A246A` to{+ `nav-2`+} `#3A6EA5` with white [-text,-]{+text (`nav-fg`), the+} command bar light grey [-`#D6D3CE`,-]{+(`cmd-bg` `#D6D3CE`),+} content [-white,-]{+white (`bg`), the+} selection{+ `sel`+} `#0A246A` with white [-text,-]{+text (`on-sel`), button faces `face` `#D6D3CE` with the `shadow` `#808080`,+} and [-Tahoma-like -]text [-(`Tahoma`-]{+set in `Tahoma`+} with sans-serif [-fallbacks);-]{+fallbacks, 22 points on a 28-point line;+} its dark tokens [-MAY-]{+MUST+} repeat the light [-ones.-]{+ones, as Pocket PC 2002 had no dark theme.+}
@ C4 edit
~ The navigation bar{+ (`NavigationBar`, 52 points tall)+} MUST run across the top: the [-Start-]{+Windows+} flag{+ (the glyph `windows-logo`)+} and the title{+ in white bold+} at its left, then {+its children at its right: +}the connectivity and speaker [-icons-]{+icons, the time and, for dialogs+} and {+settings, +}the [-time,-]{+`OkButton`,+} [-and-]{+"ok"+} [-an-]{+in+} [-`ok` or close (X) button-]{+white+} in a circle [-at-]{+(with `kind: "close"`+} the [-right for dialogs and settings.-]{+X).+}
@ C5 edit
~ The Start menu{+ (`StartMenu`)+} MUST drop from the Start [-flag-]{+flag, below the navigation bar at the left,+} as a white [-list-]{+framed+} [-with-]{+list:+} [-a-]{+the `RecentPrograms`+} row of recently used [-icons,-]{+program icons first,+} the program names with their icons, and Programs, Settings, Find and Help below a separator.
@ C6 edit
~ The Today screen {+(`TodayScreen`) +}MUST [-show-]{+show, on white,+} the date {+row (`TodayItem` +}with{+ `kind: "date"`, the Windows flag as its icon) and+} the owner's [-name,-]{+row,+} then the Calendar, Inbox and Tasks summary rows, each {+a `TodayItem` +}with its [-icon,-]{+icon+} [-over-]{+at the left of its text and+} a [-background-]{+rule+} [-picture-]{+below+} [-or white.-]{+it.+}
@ C7 edit
~ The command bar{+ (`CommandBar`, 52 points tall)+} MUST run along the bottom with [-New,-]{+New and its up arrow (`NewMenu`) at its left,+} the menu names {+(`CommandBarMenu`, opening upwards with its name inverted), the program's buttons (`CommandBarButton`, sunken when selected) +}and the input-panel [-(keyboard)-]{+button+} [-button-]{+(`InputPanelButton`, the keyboard and its up arrow)+} at its right; {+the input panel (`InputPanel`) MUST stand above the command bar, 160 points tall, its 60 keys in five rows; +}tabbed forms{+ (`TabControl`)+} MUST show their tabs at the bottom of the form, above the command [-bar.-]{+bar, the selected tab white and joined to its page, the others grey.+}
@ C8 replace
- The pack MUST define at least `NavigationBar`, `StartMenu`, `TodayScreen`, `TodayItem`, `CommandBar`, `CommandBarMenu`, `InputPanel`, `OkButton`, `TabControl`, `ListView`, `TreeView`, `MessageBox`, `Notification`, `Button`, `CheckBox`, `RadioButton`, `Edit`, `ComboBox`, `DateTimePicker` and `ScrollBar`.
+ The pack MUST define at least `PocketPC` (the screen: the navigation bar, the program or the Today screen, the input panel and the command bar), `NavigationBar`, `OkButton`, `StartMenu`, `RecentPrograms`, `TodayScreen`, `TodayItem`, `CommandBar`, `CommandBarMenu`, `NewMenu`, `CommandBarButton`, `InputPanelButton`, `InputPanel`, `TabControl`, `ListView`, `TreeView`, `MessageBox` (a framed box, its title in a blue bar, the icon at the left of the message), `Notification` (a white bubble below the navigation bar pointing up at it), `Button` (a word on grey in a one-pixel black frame), `CheckBox`, `RadioButton`, `Edit` (white in a one-pixel black frame; `.variant("document")` a program's borderless document area), `ComboBox` and `DateTimePicker` (the arrow button at the right), `ScrollBar` (upright, the arrow buttons at its ends) and `DayStrip` (Calendar's date and week letters); its icons MUST be the pack's own full-colour glyphs.
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `wince-desktop`+} of `shared/patterns/` with `"packs": ["wince"]`, [-R-WEB-004.C14).-]{+device `phone` and chrome `none` (R-WEB-004.C14): the Today screen with the date, the owner, the next appointment, the unread messages and the tasks, the Start menu dropped from the flag with six recent program icons, nine programs and Programs, Settings, Find and Help, and the command bar with New and the input-panel button.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `wince-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `wince-desktop`, an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["wince"]`, device `phone` and chrome `none`: `wince-running`, Pocket Word full screen under the navigation bar with a letter in its borderless document area, the input panel up and the command bar with the Edit, Format and Tools menus, its buttons and the input-panel button pressed, and `wince-calendar`, Calendar's day view with the day strip under the navigation bar, the hours in a table, a reminder `Notification` below the bar and the Agenda, Day, Week and Month buttons in the command bar; the pack's example-site page (`packs/wince.md`, in the Mobile section) MUST show `wince-desktop` and `wince-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the palette `truecolor` (the 16-bit colour screen), the core icons for documents and notes, people, the calendar, clocks and alarms, checklists, mail, settings, the web, folders, programs, media, messaging, pictures, the calculator, synchronising, text formatting, the keyboard, the alert icons, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain edit box), other icons as their words, and photographs shown (`photo`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` MUST omit the pack (R-PACK-031.C6), as a 240-pixel-wide handheld screen had no faithful form of them, and the others MUST be shown in the pack's own controls.
@ C13 insert after C12
+ The pack MUST draw the Windows flag as its glyph `windows-logo` (ADR-16), shown by the `NavigationBar` as its Start flag, and declare the notice "Microsoft, Windows, Windows CE, Pocket PC, ActiveSync, Outlook and the Windows logo are trademarks of the Microsoft group of companies." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The wince pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,19 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `wince`'s `pack.json` has the
-   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `WincePackTests`): `wince`'s `pack.json` has
+   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (480 × 640
+   for every form, chrome `none`), the light tokens of C3 (`bg` white, `fg` black, `nav-1`, `nav-2`, `nav-fg`,
+   `cmd-bg`, `cmd-fg`, `sel`, `on-sel`, `accent`, the menu and field colours, `face`, `shadow`, `case`
+   `#2e3138`), a font starting with `Tahoma` and ending in `sans-serif`, dark tokens equal to the light ones,
+   and every element C8 names with its role; the `NavigationBar` draws the `windows-logo` glyph before its
+   title, its sample holding the connectivity and speaker icons, the time and the `OkButton` after it;
+   `OkButton()` is the `ok` variant reading "ok", and `kind: "close"` reaches the markup; the `StartMenu` sample
+   is open, its `RecentPrograms` before Today, its last four items Programs, Settings, Find and Help after the
+   divider, with the program glyphs; the `TodayScreen` sample holds the date row (`kind: "date"`) and the
+   Windows flag, owner, calendar, inbox and tasks glyphs in that order; the `CommandBar` sample holds New
+   (`kind: "new"`), Edit and Tools before the input-panel button (`kind: "sip"`), and the `CommandBarMenu`
+   sample is open without a caret; the `TabControl` sample places three tabs at the bottom; the `MessageBox`
+   sample is a `messagebox` titled "Pocket Word" with the `alert-question` glyph, the `Notification` sample a
+   `notification` with Dismiss; `InputPanel()` draws 60 keys, rows starting at 123, Tab, CAP, Shift and Ctl;
+   the scroll bar, document edit, combo box arrow and date picker render; the stylesheet holds the parts of C3
+   to C8; the pack is placed after `palm` in the Mobile group (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +28,16 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the `NavigationBar` background is a gradient starting at `rgb(10, 36, 106)`; the `CommandBar` is at the bottom with its keyboard button at the right; a `TabControl`'s tabs are below its pages (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: wince shows the Today screen, the Start menu, the
+   navigation and command bars …") renders the pack's gallery examples and its element samples and asserts,
+   through computed styles and element geometry: the screen's client size is 480 × 640 inside an outline, its
+   background white; the `NavigationBar` 52 points tall at the top, its background a gradient from
+   `rgb(10, 36, 106)` to `rgb(58, 110, 165)`, its title white and bold, the flag at its left before the title
+   and the actions at its right; the ok button a circle at the right of the bar; the `CommandBar` 52 points
+   tall at the bottom, `rgb(214, 211, 206)`, New at its left with its arrow drawn and the input-panel button at
+   its right; the Start menu white and framed, just below the bar at the left and above the command bar, the
+   recent icons at its top, Programs, Settings, Find and Help last after the separator; the Today rows with
+   their icons left of their text; a button grey with a two-point frame, a check box square, a radio button
+   round, an edit box white with a black frame, a combo box's arrow at its right, a list's selection the dark
+   blue with white text, a scroll bar upright; a tab control's tabs below its page, the selected one white, the
+   others grey; a message box framed, its title bar the blue gradient across its width, its icon at the left;
+   a command bar menu opening above its name; in dark the same white screen and blue bar (C2–C8).
 4. The conformance case `wince-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +46,16 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`WincePackTests`): the pack's own examples are, in index order,
+   `wince-desktop`, `wince-running` and `wince-calendar`, each with `packs: ["wince"]`, device `phone`, chrome
+   `none` and a title starting "Pocket PC 2002: " (the mimics naming Pocket Word and Calendar), holding the
+   parts C9 and C11 name and rendering light and dark without a diagnostic; each has one navigation bar before
+   one command bar; the omitted shared examples of C12; the period of C12 (`truecolor`, the mapped icons, no
+   magnifier, text fallback, `photo`); the `windows-logo` glyph drawn by the `NavigationBar` and the notice of
+   C13; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `wince` in its built and
+   running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `wince` pending; `TrademarkTests` finds
+   `wince` drawing a logo (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: wince shows applications running …"): Pocket
+   Word's white document area lies between the navigation bar and the input panel, the panel 160 points tall
+   directly above the command bar with 60 keys in five rows on `rgb(214, 211, 206)`; Calendar's day strip lies
+   directly under the navigation bar with the selected day `rgb(10, 36, 106)`, at least sixteen table cells, a
+   pressed view button, and the reminder between the navigation and command bars. `period.spec.mjs` checks
+   `wince` light and dark like every pack with a period (R-PACK-031.TC-1) (C7, C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The wince pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,4 +7,7 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside Pocket PC 2002 screenshots and the Pocket PC 2002 emulator of eMbedded Visual Tools, and confirm each part C4, C5, C6, C7 describes is recognisable;
-record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
-clause).
+Examples, light and dark) beside Pocket PC 2002 screenshots and the Pocket PC 2002 emulator of eMbedded Visual
+Tools (the Today screen, the Start menu, Pocket Word with the input panel, Calendar's day view, a reminder, a
+message box and a tabbed settings page), and confirm each part C4, C5, C6, C7 describes is recognisable; compare
+`wince-desktop`, `wince-running`, `wince-calendar` and the shared sign-in, settings and wizard with the same
+screenshots (C11, C12); record any difference in the issue as a finding (fixed in the same issue, or a
+follow-up bug citing the clause).
```
