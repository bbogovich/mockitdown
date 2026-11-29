---
id: R-PACK-024.CR-6
target: R-PACK-024
kind: revision
version: 0.19.6
date: 2026-11-29
issue: 69
summary: "as built (#69): the riscos pack built — mode 20 devices with the bezel outside, the sixteen Wimp colours (cream #EEEEBB focus, mid grey #999999 wells) repeated in dark, the icon bar's places, window furniture and focus, menu, save box and control forms, the elements DiscIcon, TaskManagerIcon, BumpIcon and Toolbox, the examples riscos-desktop (riscos-screen), riscos-running and riscos-draw, the period, the Acorn logo and its notice; TC-1, TC-M1"
from: e491a96f4677
to: 8f952d59ab67
---

## Clauses

@ C2 replace
- Its default device MUST be `desktop` at 1280 × 1024 halved to 640 × 512 points (the mode 20 screen), chrome `none`, and `window` for a single window.
+ Its default device MUST be `desktop` at 640 × 512 points showing the mode 20 screen (640 × 512 pixels, one point each), chrome `none`, with the monitor's bezel drawn as an outline outside the screen (R-DEV-001.C4); the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with chrome `window`, drawn as a RISC OS title bar.
@ C3 edit
~ Its light tokens MUST use the RISC OS 3 [-desktop-]{+Wimp+} colours:[- window-] work areas {+and the icon bar +}light grey [-`#DDDDDD`,-]{+`#DDDDDD` (the tokens `workarea` and `iconbar`),+} the title bar of the window with the input focus cream [-`#FFFFC0`,-]{+`#EEEEBB` (`title-focus`),+} other title bars [-light-]{+and+} [-grey,-]{+the+} window furniture [-mid-]{+light+} grey `#BBBBBB`{+ (`title-bg`, `furniture`)+} with black outlines, scroll bar sliders {+light +}grey{+ `#DDDDDD` (`slider`)+} in [-light-]{+mid+} [-blue-]{+grey+} wells [-`#99BBEE`,-]{+`#999999` (`well`), the desktop mid grey `#777777` (`desktop`),+} and the [-desktop-]{+red+} [-background-]{+caret+} [-mid-]{+`#DD0000`+} [-grey `#777777`;-]{+(`caret`);+} its dark tokens [-MAY-]{+MUST+} repeat the light [-ones.-]{+ones, as RISC OS 3 had one look, and neither appearance's tokens name a colour outside the sixteen Wimp colours.+}
@ C4 edit
~ The icon bar MUST run along the bottom of the screen in light [-grey,-]{+grey below a black rule, 68 points tall when left unpositioned,+} holding the disc[- drive-] and filing system icons {+(`DiscIcon`, `kind` "device": for example `:0`, `HardDisc4`, `Apps`) +}at the left [-(for example `:0` and `HardDisc4`) -]and the [-application-]{+applications'+} icons{+ (`IconBarIcon`)+} at the right, the Acorn [-task-]{+logo+} [-manager-]{+(`TaskManagerIcon`,+} [-icon-]{+the Task Manager's icon)+} last.
@ C5 edit
~ A window MUST show, from the left of its{+ 21-point+} title bar, the back icon and the close icon, the title [-centred,-]{+centred+} [-then-]{+between them and+} the toggle-size icon at the right; scroll bars{+ 21 points wide+} on the right and bottom with arrows at both [-ends,-]{+ends and a light grey slider in a mid grey well,+} and the adjust-size icon at the bottom [-right.-]{+right; `.focused()` MUST give it the cream title bar of the input focus, and `.variant("document")` a white work area.+}
@ C6 edit
~ Menus MUST pop up [-at-]{+where they are placed (the pointer, for+} the[- pointer (the-] middle mouse button) with [-a-]{+their+} title [-bar,-]{+in a light grey bar above the items,+} items in black on white, a separator as a {+dashed +}rule, [-and-]{+a tick before+} a{+ chosen item (`checked: true`), a white+} right-pointing arrow on items that open a submenu or a dialogue [-box.-]{+box (`.submenu()`, or an item holding items), and the highlighted item (`.highlighted()`) inverted; a closed menu is a menu button.+}
@ C7 edit
~ A `SaveBox` MUST show the save dialogue — {+its title "Save as:" in +}a [-file-]{+cream title bar, the file's+} icon to drag, [-a-]{+the+} writable name [-field-]{+(its first argument)+} and an OK button — [-and-]{+250 points wide;+} buttons MUST be [-bordered-]{+light+} grey [-boxes,-]{+boxes with black borders,+} the default action button with an extra{+ black+} outline; option icons MUST be drawn as diamonds [-and-]{+with a green centre when chosen,+} check icons {+(and switches) +}as small {+white +}squares{+ starred in dark blue when on, bump icons as light blue boxes with white arrows, and a focused writable icon+} with a [-tick.-]{+red caret.+}
@ C8 replace
- The pack MUST define at least `Desktop`, `IconBar`, `IconBarIcon`, `FilerWindow`, `FilerIcon`, `Window`, `Menu`, `MenuItem`, `SaveBox`, `Dialogue`, `ActionButton`, `DefaultActionButton`, `OptionIcon`, `CheckIcon`, `WritableIcon`, `Slider`, `TaskManager` and `ErrorBox`.
+ The pack MUST define at least `Desktop`, `IconBar`, `IconBarIcon`, `DiscIcon`, `TaskManagerIcon`, `FilerWindow`, `FilerIcon`, `Window`, `Menu`, `MenuItem`, `SaveBox`, `Dialogue`, `ActionButton`, `DefaultActionButton`, `BumpIcon`, `OptionIcon`, `CheckIcon`, `WritableIcon`, `Slider`, `TaskManager` (the Task Manager's window: each task a `ProgressView` with its size and a red bar), `ErrorBox` and `Toolbox` (Draw's); its icons MUST be the pack's glyphs drawn in the Wimp colours, a Filer or icon bar icon 34 points tall above its name, a selected icon's name inverted.
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `riscos-desktop`+} of `shared/patterns/` with `"packs": ["riscos"]`, [-R-WEB-004.C14).-]{+device `desktop` and chrome `none` (R-WEB-004.C14), the hard disc's root directory (`ADFS::HardDisc4.$`) and the Apps directory (`Resources:$.Apps`, !Paint selected) in Filer windows, two icons pinned on the desktop, and the icon bar with `:0`, `HardDisc4` and `Apps`, !Help and the palette, and the Acorn.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `riscos-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `riscos-desktop`, the pack's desktop with applications running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["riscos"]`, device `desktop` and chrome `none`: `riscos-running`, Edit with a letter open and the input focus, the Task Manager's window, and Edit's menu popped up with its Display submenu, and `riscos-draw`, Draw with its toolbox (the rectangle tool in use), a drawing in the Wimp colours and the save box; the pack's example-site page MUST show `riscos-desktop` and `riscos-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the sixteen Wimp colours as its palette, the core icons for documents, folders, applications, discs, the printer, editing, painting, the palette, pictures, the calculator, the bell, settings, help, the chevrons and arrows, minus and plus (a stepper's bump icons), the tick and the shapes drawn as its own glyphs, other icons as their words (a picture button growing to hold the word), and pictures dithered to the palette; every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no variant or omission (R-PACK-031.C6).
@ C13 insert after C12
+ The pack MUST draw the Acorn logo as its glyph `acorn-logo` (ADR-16), shown by `TaskManagerIcon` at the right end of the icon bar, and declare the notice "Acorn, the Acorn logo and Archimedes are trademarks of Acorn Computers Ltd; RISC OS is a trademark of RISC OS Developments Ltd." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The riscos pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,13 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `riscos`'s `pack.json` has the
-   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `RiscosPackTests`): `riscos`'s `pack.json` has
+   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (640 × 512 for
+   `desktop`, `wide`, `tablet` and `phone`, 480 × 300 with chrome `window` for `window`), the light tokens of C3
+   (`desktop` `#777777`, `workarea` and `iconbar` `#dddddd`, `title-focus` `#eeeebb`, `title-bg` and `furniture`
+   `#bbbbbb`, `well` `#999999`, `slider` `#dddddd`, `caret` `#dd0000` and the others C7 uses), no colour outside the
+   sixteen Wimp colours and dark tokens equal to the light ones, and every element C8 names with its role;
+   `DiscIcon(":0")` and `DiscIcon("HardDisc4", icon: "harddisc")` render `data-kind="device"`, their names and the
+   glyphs `riscos:floppy` and `riscos:harddisc`, `IconBarIcon(icon: "edit")` no `kind`; the `SaveBox` sample
+   "Save as:", the glyph `riscos:file-text` and OK; the `Menu` sample is open with a divider, the glyphs
+   `riscos:arrow-right` and `riscos:tick` and `data-kind="submenu"`; the stylesheet holds the parts of C2 to C7;
+   the pack is placed after `nextstep` and before `win31` (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +22,18 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the focused window's title bar is `rgb(255, 255, 192)`; the `IconBar` is at the bottom of the screen; a menu item opening a submenu shows its arrow (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: riscos shows the RISC OS 3.11 desktop …") renders
+   the pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
+   the screen's client size is 640 × 512 inside an outline; the desktop is `rgb(119, 119, 119)`; the icon bar lies
+   along the bottom of the screen across its width, `rgb(221, 221, 221)` under a black rule, with at least two
+   device icons from its left and the applications right of its middle, the `TaskManagerIcon` last at its right
+   end; the `Window` sample's title bar is `rgb(238, 238, 187)` and every other window's `rgb(187, 187, 187)`; every
+   window has a black border, the back and close icons 42 points wide at the left of its title bar, the
+   toggle-size icon 21 points wide at the right, the title centred between them, a vertical scroll bar 21 points
+   wide at the right and a horizontal one 21 points tall, both on `rgb(153, 153, 153)`, and the adjust-size icon
+   21 × 21 at the bottom right; the hard disc's Filer window has a light grey work area and a selected icon's
+   name is white on black; an open menu's title is black on `rgb(187, 187, 187)` above white items with a black
+   border, a divider, at least two items with arrows, the highlighted item black with white text; the save box's
+   name field is white with a black border below the file icon and left of OK; an action button is light grey
+   with a black border, the default one outlined; a chosen option icon shows `rgb(0, 204, 0)`, a check icon that
+   is on `rgb(0, 68, 153)`; a writable icon is white with a `rgb(221, 0, 0)` caret; a bump icon is
+   `rgb(0, 187, 255)`; in dark the desktop and the icon bar keep their colours (C2–C7).
 4. The conformance case `riscos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +42,17 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`RiscosPackTests`): the pack's own examples are, in index order,
+   `riscos-desktop`, `riscos-running` and `riscos-draw`, each with `packs: ["riscos"]`, device `desktop`, chrome
+   `none` and a title starting "RISC OS 3: " (the mimics naming Edit and Draw), holding the parts C9 and C11 name and
+   rendering light and dark without a diagnostic; each icon bar lists its discs before the applications and the
+   `TaskManagerIcon` last; they name no colour outside the sixteen Wimp colours (named colours only those whose
+   tokens are Wimp colours); the period of C12 (the sixteen colours, the mapped icons, text fallback,
+   `dither-palette`); the `acorn-logo` glyph, `TaskManagerIcon` drawing it, and the notice of C13; the example-site
+   page holds both desktops' bodies. `SystemExamplesTests` lists `riscos` in its built and running packs
+   (R-PACK-008.TC-2); `test_period.py` no longer counts `riscos` pending; `TrademarkTests` finds `riscos` drawing a
+   logo (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: riscos shows applications running …"): Edit's
+   document window has the input focus, its title bar `rgb(238, 238, 187)` over a white work area; its menu's title
+   is light grey and its highlighted item black; the Task Manager's window shows at least three bars, each
+   `rgb(221, 0, 0)`; at least three applications stand on the icon bar, the `TaskManagerIcon` last; Draw shows at
+   least eight tools, the save box and a focused window. `period.spec.mjs` checks `riscos` light and dark like
+   every pack with a period (R-PACK-031.TC-1) (C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The riscos pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,3 +7,3 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside RISC OS 3 screenshots, for example the RISC OS pages of the GUI Gallery (toastytech.com/guis), and confirm each part C4, C5, C6, C7 describes is recognisable;
+Examples, light and dark) beside RISC OS 3 screenshots, for example the RISC OS pages of the GUI Gallery (toastytech.com/guis, its "RISC OS 3" page: the desktop and its Filer windows, the icon bar, Edit's menus and submenus, the !Configure screen dialogue, Paint and the windows' furniture), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `riscos-desktop`, `riscos-running`, `riscos-draw` and the shared calendar, chat, dashboard, admin console and product page with the same screenshots, and confirm nothing appears that the sixteen-colour desktop could not show (C11, C12);
 record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
--- a/prose.md
+++ b/prose.md
@@ -12 +12,20 @@
 **Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
+
+
+**As built (#69).** The pack draws mode 20, 640 × 512 pixels one point each, in the sixteen Wimp colours of
+the RISC OS 3 desktop palette, read from screenshots of RISC OS 3: the work area and title bar colours the
+requirement first named (`#FFFFC0`, `#99BBEE`) are not Wimp colours, and the scroll bars' wells are mid grey,
+so the tokens are the palette's cream `#EEEEBB` and grey `#999999`. RISC OS 3 had one look, so the dark tokens
+repeat the light ones. The icons — the discs (`floppy`, `harddisc`, `ramdisc`, `apps`), the `palette`, the
+Filer's `directory`, `application` and file types (`file-text`, `file-obey`, `file-basic`, `file-sprite`,
+`file-draw`, `file-data`), the applications (`edit`, `draw`, `paint`, `calc`, `alarm`, `help`, `configure`,
+`printer`), the white `arrow-*`, the menu `tick`, Draw's nine tools and `acorn-logo` — are the pack's glyphs,
+drawn in the Wimp colours; the window furniture is drawn in the stylesheet. An unpositioned `IconBar` falls to
+the bottom of the `Desktop`; device icons (`DiscIcon`, `kind` "device") stay at its left and the first
+application icon after them starts the right-hand group. A check icon that is on shows RISC OS 3's dark blue
+star rather than a tick, as the screenshots do, and a switch is drawn as one. The pack's examples are the
+desktop (`riscos-desktop`, also the conformance case `riscos-screen`), Edit, its menus and the Task Manager
+(`riscos-running`) and Draw with its save box (`riscos-draw`). The Task Manager's icon is the Acorn logo,
+drawn in the pack's own glyph, so the pack carries a trademark notice. The shared examples needed no variant
+and no omission: the period rules reduce them to the sixteen colours, the pack's icons and its controls.
+
```
