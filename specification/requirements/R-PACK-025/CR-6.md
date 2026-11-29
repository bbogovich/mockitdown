---
id: R-PACK-025.CR-6
target: R-PACK-025
kind: revision
version: 0.19.7
date: 2026-11-29
issue: 70
summary: "as built (#70): the beos pack built: the 1024 x 768 screen with the bezel outside, the BeOS R5 colours repeated in dark, the tab and document window, the Deskbar with the real BeOS logo and the tray below it, the controls and Tracker views, the added elements, the examples beos-desktop (beos-screen), beos-running and beos-mediaplayer, the period, the logo and its notice; TC-1, TC-M1"
from: db87bca191a1
to: 3d28d7abeb01
---

## Clauses

@ C2 replace
- Its default device MUST be `desktop` at 1024 × 768 points, chrome `window` (the yellow tab) for `window` and `desktop` forms.
+ Its default device MUST be `desktop` at 1024 × 768 points showing the whole screen, chrome `none`, with the monitor's bezel drawn as an outline outside the screen (R-DEV-001.C4); the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with chrome `window`, drawn as the yellow tab over the desktop.
@ C3 edit
~ Its light tokens MUST use the BeOS defaults: the focused window's tab yellow [-`#FFCB00`,-]{+`#FFCB00` (`tab-focus`),+} unfocused tabs light grey [-`#E8E8E8`,-]{+`#E8E8E8` (`tab-bg`),+} window panels and controls grey `#D8D8D8` {+(`panel`) +}with white{+ (`bevel-light`)+} and dark grey{+ (`bevel-dark` `#989898`)+} bevels, the desktop blue [-`#336698`,-]{+`#336698` (`desktop`),+} list selection a darker grey [-`#B8B8B8`,-]{+`#B8B8B8` (`selection`), menus light grey `#DBDBDB` (`menu-bg`) with the highlighted item `#989898` (`menu-sel`), the controls' blue-grey mark `#1B528C` (`mark`), the keyboard navigation blue `#0000E5` (`navigation`), status bars blue `#3296FF` (`status-bar`),+} and text black in a Swiss-style sans font (`Swis721 BT` with sans-serif fallbacks); its dark tokens [-MAY-]{+MUST+} repeat the light [-ones.-]{+ones, as BeOS R5 had one look.+}
@ C4 edit
~ A window's title MUST sit in a tab only as wide as the title plus its boxes, at the top left of the [-window:-]{+window above its grey frame:+} the close box at the tab's left, the zoom box at its right, the tab yellow when the window has the [-focus.-]{+focus (`.focused()`) and light grey otherwise; `.variant("document")` MUST give the window a white text area with a vertical scroll bar, and a window's `MenuBar` of `MenuTitle`s MUST span the top of its frame.+}
@ C5 edit
~ The Deskbar MUST sit at the top right of the [-screen:-]{+screen when left unpositioned, above the windows:+} the Be menu [-(the-]{+(`BeMenu`,+} [-leaf-]{+the+} [-logo)-]{+BeOS logo, "Be" on blue and "OS" on red)+} on top, the [-list-]{+replicant+} [-of-]{+tray+} [-running-]{+(`DeskbarTray`)+} [-applications-]{+with+} [-below,-]{+its icons+} and the clock [-and-]{+(`DeskbarClock`)+} [-replicant-]{+below+} [-tray-]{+it,+} [-beside-]{+then one `DeskbarItem` per running application; the Be menu, open, MUST drop its items to the left of the Deskbar, level with+} the logo.
@ C6 edit
~ Controls MUST be drawn with the BeOS 3-D bevels: buttons rounded at their corners with the default button {+(`.defaultButton()`) +}outlined in a darker frame, check boxes {+crossed +}and radio buttons {+centred +}with [-a-]{+the+} blue-grey mark, scroll bars with{+ arrows at both ends and+} a knob carrying three grip lines, [-and -]pop-up menu fields with a down [-arrow.-]{+arrow, text controls white and sunken with their label at the left, sliders a sunken bar with a bevelled knob, and status bars filled in blue below their label and text.+}
@ C7 edit
~ Tracker windows MUST show their files in the list view with the column headers Name, Size and [-Modified,-]{+Modified (a `Table`),+} or as [-icons;-]{+`TrackerIcon`s,+} [-`Alert`-]{+with their count of items (`subtitle:`) at the bottom left beside the horizontal scroll bar and a vertical scroll bar down the right; `BAlert`+} MUST show the info, idea, warning or stop icon {+(`alert-info`, `alert-idea`, `alert-warning`, `alert-stop`) +}at the left on a [-tinted-]{+darker+} [-strip-]{+strip,+} with its buttons at the bottom right.
@ C8 edit
~ The pack MUST define at least `Desktop`, `Deskbar`, `DeskbarItem`, {+`DeskbarTray`, `DeskbarClock`, +}`BeMenu`, `Window` (with the tab), `TrackerWindow`, {+`TrackerIcon`, +}`DesktopIcon`,{+ `MenuBar`, `MenuTitle`,+} `BButton`, `BCheckBox`, `BRadioButton`, `BTextControl`, `BMenuField`, `BSlider`, `BStatusBar`, `BAlert`, `BTabView`, `BListView`, `BOutlineListView`, `BScrollBar`, `BColorControl`, `BBox` and [-`Workspaces`.-]{+`Workspaces`; its icons MUST be the pack's glyphs in BeOS's full colours with black outlines, a desktop or Tracker icon 32 points tall above its name, a desktop icon's name white.+}
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `beos-desktop`+} of `shared/patterns/` with `"packs": ["beos"]`, [-R-WEB-004.C14).-]{+device `desktop` and chrome `none` (R-WEB-004.C14): the boot volume, home, two bookmarks and the Trash on the desktop, the home folder in a Tracker window's list view with the focus, the Applications folder in the icon view, and the Deskbar with the Be menu, the tray with the clock, and the Tracker.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `beos-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `beos-desktop`, the pack's desktop with applications running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["beos"]`, device `desktop` and chrome `none`: `beos-running`, NetPositive with a web page and the focus, StyledEdit with a document behind it and the Be menu open, the Deskbar listing the three applications, and `beos-mediaplayer`, MediaPlayer playing a clip with its position slider and transport buttons beside the Pulse processor monitor; the pack's example-site page MUST show `beos-desktop` and `beos-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): `"truecolor"` as its palette, the core icons for documents, folders, applications, volumes, the Trash, home, the web, mail, settings, the alerts, people, the terminal, editing, media, the clock, books, the chevrons and arrows, minus and plus, and the check mark drawn as its own glyphs, no magnifier (a search field is a plain text control), other icons as their words, and pictures shown as they are (`photo`); every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no variant or omission (R-PACK-031.C6).
@ C13 insert after C12
+ The pack MUST draw the BeOS logo as its glyph `beos-logo` (ADR-16), shown by `BeMenu` at the top of the Deskbar, and declare the notice "Be, BeOS and the BeOS logo are trademarks of ACCESS Co., Ltd." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The beos pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,14 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `beos`'s `pack.json` has the
-   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `BeosPackTests`): `beos`'s `pack.json` has
+   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (1024 × 768 for
+   `desktop`, `wide`, `tablet` and `phone` with chrome `none`, 480 × 300 with chrome `window` for `window`), the
+   light tokens of C3 (`desktop` `#336698`, `tab-focus` `#ffcb00`, `tab-bg` `#e8e8e8`, `panel` `#d8d8d8`,
+   `selection` `#b8b8b8`, `mark` `#1b528c`, `navigation` `#0000e5`, `status-bar` `#3296ff`, `menu-bg` `#dbdbdb`,
+   `menu-sel` `#989898`, the logo's `be-blue` `#0000b5` and `be-red` `#e70000`), the font `Swis721 BT` ending in
+   `sans-serif`, dark tokens equal to the light ones, and every element C8 names with its role; the `Window` sample
+   is focused; the `Deskbar` sample holds the Be menu, then the tray with the clock, then the items; the `BeMenu`
+   sample is open with a divider, `data-kind="submenu"` and the folder glyph; the `TrackerWindow` sample has the
+   headers Name, Size and Modified and a count; `BAlert` draws each of the four alert glyphs with its severity;
+   `BButton(…).defaultButton()` renders `data-variant="default"`; the stylesheet holds the parts of C3 to C7; the
+   pack is placed after `win95` and before `macos9` (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +23,18 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the focused window's tab background is `rgb(255, 203, 0)` and narrower than the window; the `Desktop` background is `rgb(51, 102, 152)`; the `Deskbar` is at the top right (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: beos shows the BeOS R5 desktop, the Deskbar and
+   the yellow tab …", in a viewport 1600 wide) renders the pack's gallery examples and its element samples and
+   asserts, through computed styles and element geometry: the screen's client size is 1024 × 768 inside an
+   outline; the `Desktop` background is `rgb(51, 102, 152)`; the `Deskbar` is at the top right, at most 160 wide,
+   the BeOS logo on top, the tray below it with the clock at its right, the Tracker's item below the tray; the
+   desktop icons' names are white; every window's tab is narrower than the window at its top left above the
+   frame, the close box at the tab's left and the zoom box (square) at its right, the focused tab
+   `rgb(255, 203, 0)` and the others `rgb(232, 232, 232)`, a window's frame `rgb(216, 216, 216)` and a Tracker
+   window's view white; the home window's headers are Name, Size and Modified with its count at the bottom left;
+   a button is rounded on the panel grey, the default one outlined; a check box that is on shows
+   `rgb(27, 82, 140)`, a chosen radio button's centre is that colour; a text control is white, a menu field grey
+   with its down arrow; the scroll bar's knob carries three grip lines; the status bar is `rgb(50, 150, 255)`; the
+   alert's strip differs from its panel with the icon at its left and the buttons at its bottom right; a list is
+   white with its selection `rgb(184, 184, 184)`; the Be menu is `rgb(219, 219, 219)` with at least three items
+   leading on, their arrows drawn, and the highlighted item `rgb(152, 152, 152)`; in dark the desktop and the
+   focused tab keep their colours (C2–C7).
 4. The conformance case `beos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +43,14 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`BeosPackTests`): the pack's own examples are, in index order,
+   `beos-desktop`, `beos-running` and `beos-mediaplayer`, each with `packs: ["beos"]`, device `desktop`, chrome
+   `none` and a title starting "BeOS R5: " (the mimics naming NetPositive and MediaPlayer), holding the parts C9 and
+   C11 name and rendering light and dark without a diagnostic; each Deskbar lists the Be menu, the tray and then the
+   Tracker; the period of C12 (`truecolor`, the mapped icons, no magnifier, text fallback, `photo`); the
+   `beos-logo` glyph, `BeMenu` drawing it, and the notice of C13; the example-site page holds both desktops' bodies.
+   `SystemExamplesTests` lists `beos` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no longer
+   counts `beos` pending; `TrademarkTests` finds `beos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: beos shows applications running …"): NetPositive's
+   window has the focus and the yellow tab, StyledEdit's tab is grey; the open Be menu lies left of the Deskbar on
+   the menu grey; the Deskbar lists Tracker, NetPositive and StyledEdit; MediaPlayer's window is focused beside
+   Pulse with at least two status bars, and the Deskbar lists MediaPlayer. `period.spec.mjs` checks `beos` light and
+   dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The beos pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,4 +7,8 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside BeOS R5 screenshots, for example the BeOS pages of the GUI Gallery (toastytech.com/guis), and confirm each part C4, C5, C6, C7 describes is recognisable;
-record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
-clause).
+Examples, light and dark) beside BeOS R5 screenshots, for example the GUI Gallery's "BeOS 5.0 Personal Edition"
+pages (toastytech.com/guis: the default desktop and the Deskbar, Tracker windows in the icon and list views, the Be
+menu, NetPositive, MediaPlayer, the Screen, Backgrounds and Workspaces preferences, the Menu and Scroll Bar
+preferences and DriveSetup), and confirm each part C4, C5, C6, C7 describes is recognisable; compare
+`beos-desktop`, `beos-running`, `beos-mediaplayer` and the shared calendar, chat and dashboard with the same
+screenshots (C11, C12); record any difference in the issue as a finding (fixed in the same issue, or a follow-up
+bug citing the clause).
--- a/prose.md
+++ b/prose.md
@@ -1,2 +1,6 @@
-**Requirement.** BeOS pack (F-3.C13, SRC-18#refs).
+**Requirement.** BeOS pack (F-3.C13, SRC-18#refs). As built (#70): the 1024 × 768 screen in 32-bit colour with
+the blue desktop, the Deskbar at the top right with the real BeOS logo (Be on blue, OS on red) on its Be menu and
+the tray with the clock below it, as the R5 Deskbar shows them; windows with the yellow tab of the focus; the
+Tracker's list and icon views; the Interface Kit's controls; three examples (the desktop, NetPositive and
+StyledEdit with the Be menu open, MediaPlayer with Pulse).
 
```
