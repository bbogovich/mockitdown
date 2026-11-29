---
id: R-PACK-027.CR-6
target: R-PACK-027
kind: revision
version: 0.19.9
date: 2026-11-29
issue: 72
summary: "as built (#72): the palm pack built: the 320 x 440 face with the case outside on every form, the LCD greys and the inverted backlit screen, the silkscreen kept in dark, form title tabs, the Launcher with the battery gauge, buttons, push buttons, triggers, fields, menus, scroll bars and alerts, the added elements, the examples palm-desktop (palm-screen), palm-running and palm-datebook, the period with nine shared examples omitted, the Palm and HotSync logos and their notice; TC-1, TC-M1"
from: 52618b72f919
to: 73fb7cf5cad1
---

## Clauses

@ C2 edit
~ Its default device MUST be `phone` at 320 × 440 [-points:-]{+points showing the whole face:+} the 160 × 160 screen at two points per pixel (320 × 320) above the [-silkscreen-]{+120-point+} [-Graffiti area (120 points),-]{+silkscreen,+} chrome [-`none`.-]{+`none`, with the Palm V's case drawn as an outline outside the face (R-DEV-001.C4); the devices `tablet`, `desktop` and `wide` MUST be the same face.+}
@ C3 edit
~ Its light tokens MUST use the Palm V screen: background {+and `paper` +}`#B8C4A8` (grey-green LCD), [-ink-]{+`ink`+} `#101010`, and{+ the+} two greys between [-them;-]{+them `lcd-1` `#808875` and `lcd-2` `#484C43`;+} its dark tokens MUST show the backlit [-screen-]{+screen,+} [-(the-]{+the+} inverted look of the Palm V backlight: [-light-]{+`paper`+} [-ink-]{+`#101010`, `ink` `#B8C4A8`, `lcd-1` `#484C43` and `lcd-2` `#808875`; in both, the case (`case`) MUST be `#A4A6A4`, the silkscreen (`silk`) `#B8C4A8` and its print (`silk-ink`) `#484C43`, and text MUST be set in a sans-serif font standing for the Palm system font, 16 points+} on [-dark).-]{+a 22-point line.+}
@ C4 edit
~ A form {+(`Form`) +}MUST [-show-]{+start with+} its title{+ (`FormTitle`): the title in white bold+} in a black-filled tab {+with rounded top corners +}at the top [-left with the title in white bold,-]{+left,+} a black rule continuing across the rest of the top, and the {+title's other children (a `CategoryTrigger`, the `BatteryGauge`, `PushButton`s) at the right above the rule; the +}form's content [-below-]{+follows+} [-in the Palm system font.-]{+below.+}
@ C5 edit
~ The silkscreen area{+ (`SilkscreenArea`, below the screen of the `PalmScreen`)+} MUST show the Applications, Menu, Calc and Find icons at its corners and the Graffiti writing area with its letter and number halves, drawn as printed in dark grey {+(`silk-ink`) +}on the [-case.-]{+silkscreen; it MUST keep its look in the dark appearance, as the backlight lights only the screen.+}
@ C6 edit
~ Buttons MUST be rounded rectangles with a one-pixel frame, push buttons [-groups-]{+(`PushButton`,+} [-of-]{+in a `PushButtonGroup`)+} adjacent{+ square+} boxes with the selected one inverted, pop-up triggers {+(`PopupTrigger`, `CategoryTrigger`) +}a [-label-]{+down triangle+} followed by {+the choice, without +}a [-down triangle,-]{+frame,+} selector triggers {+(`SelectorTrigger`) +}dotted{+ grey+} boxes, and fields [-underlined-]{+(`Field`)+} [-with-]{+written on+} a dotted [-line;-]{+grey line, a multi-line field on a dotted line under every row;+} menus MUST drop from the top over the title as a {+framed +}menu bar [-with-]{+(`MenuBar`) of `MenuTitle`s,+} one open [-menu,-]{+with+} [-items-]{+its title inverted, its `MenuItem`s each+} with [-shortcut-]{+its+} [-strokes-]{+command stroke and letter+} at [-their-]{+the+} [-right.-]{+right; a scroll bar (`ScrollBar`) MUST stand upright, a grey track with the up and down arrows at its ends and a black car; an `Alert` MUST be a modal form at the bottom of the screen with its title centred in a black bar across its top, its icon at the left of the message and its buttons along the bottom.+}
@ C7 edit
~ The Launcher MUST show application icons{+ (`AppIcon`, 44 points)+} in a grid of four columns with names below, the category pop-up ("All") at the top right and the battery gauge in the [-title.-]{+title beside the time.+}
@ C8 edit
~ The pack MUST define at least {+`PalmScreen`, +}`Form`, `FormTitle`, `Launcher`, `AppIcon`, `CategoryTrigger`,{+ `BatteryGauge`,+} `Button`, `PushButton`, `PushButtonGroup`, `CheckBox`, `PopupTrigger`, `SelectorTrigger`, `Field`, `List`, `Table`, `ScrollBar`, `Alert`, `MenuBar`, {+`MenuTitle`, +}`MenuItem`, [-`SilkscreenArea`-]{+`SilkscreenArea`, `Keyboard`+} and [-`Keyboard`.-]{+`PalmInfo`; its icons MUST be the pack's glyphs drawn in ink.+}
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `palm-desktop`+} of `shared/patterns/` with `"packs": ["palm"]`, [-R-WEB-004.C14).-]{+device `phone` and chrome `none` (R-WEB-004.C14): the Applications launcher showing All, the time "10:42 am" in the title tab with the battery gauge and the category trigger, eleven applications in rows of four, and the silkscreen.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `palm-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `palm-desktop`, an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["palm"]`, device `phone` and chrome `none`: `palm-running`, Memo Pad full screen above the silkscreen with a memo on its dotted lines beside the scroll bar, Done and Details..., and the menu bar dropped over the title with the Record menu open, and `palm-datebook`, Date Book's day view with the week's push buttons in the title, the day's hours in a table and the Day, Week, Month and Agenda view buttons beside New, Details... and Go to; the pack's example-site page (`packs/palm.md`, in the Mobile section) MUST show `palm-desktop` and `palm-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the palette of the four greys and the case in both appearances (`#101010`, `#484C43`, `#808875`, `#B8C4A8`, `#A4A6A4`), the core icons for documents and notes, people, the calendar and clock, checklists, mail, settings, locks and keys, the calculator, money, synchronising, home and applications, the menu, the alert icons, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain field), other icons as their words, and pictures dithered to ink and screen (`dither-1bit`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` MUST omit the pack (R-PACK-031.C6), as a 160-point-wide handheld screen had no faithful form of them, and the others MUST be shown in the pack's own forms.
@ C13 insert after C12
+ The pack MUST draw the Palm logo as its glyph `palm-logo` (ADR-16), shown by `PalmInfo`, the Palm OS splash with the version and the copyright, and the HotSync logo as its glyph `hotsync`, and declare the notice "Palm OS, Graffiti and HotSync are trademarks of ACCESS Co., Ltd.; Palm, Palm V and the Palm logo are trademarks of TCL Corporation." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The palm pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,14 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `palm`'s `pack.json` has the
-   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `PalmPackTests`): `palm`'s `pack.json` has
+   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 440
+   for every form, chrome `none`), the light tokens of C3 (`paper` and `bg` `#b8c4a8`, `ink` and `fg` `#101010`,
+   `lcd-1`, `lcd-2`, `case` `#a4a6a4`, `silk`, `silk-ink`), a font ending in `sans-serif`, the dark tokens of C3,
+   and every element C8 names with its role; the `FormTitle` sample holds its title and a pop-up
+   `CategoryTrigger`; `PopupTrigger`, `SelectorTrigger` and `PushButton` render their variants `popup`,
+   `selector` and `push`, the `PushButtonGroup` sample three push buttons one selected; the `MenuBar` sample has
+   one open menu and the shortcut "N"; the `Alert` sample is an alert titled "Delete Memo" with the
+   `alert-confirm` glyph; the `PalmScreen` sample holds the Launcher before the silkscreen, the battery gauge
+   and the application glyphs; `Keyboard()` draws at least 40 keys among them q, p, a, l, z, m, tab, cap, shift
+   and space; the stylesheet holds the parts of C3 to C7; the pack is placed after `newton` in the Mobile group
+   (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +23,14 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the screen background is `rgb(184, 196, 168)`; a `FormTitle` is black with white text; the `SilkscreenArea` is below the 320 × 320 screen (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: palm shows the Palm V's screen, the form title
+   tab, the Launcher and the silkscreen …") renders the pack's gallery examples and its element samples and
+   asserts, through computed styles and element geometry: the face's client size is 320 × 440 inside an
+   outline; the `PalmScreen` background is `rgb(184, 196, 168)` with ink `rgb(16, 16, 16)`; the Launcher is
+   320 points tall at the top and the silkscreen 120 points below it, its print `rgb(72, 76, 67)` through a
+   mask; the title tab is black with white bold text, its top right corner rounded, at the left of a rule
+   drawn across the title; the category trigger at the right, its triangle drawn, the battery gauge between
+   the tab and the trigger; at least ten icons four to a row, each above its name; a button rounded with a
+   two-point (one-pixel) frame; push buttons adjacent, only the selected one inverted; a pop-up trigger
+   unframed with its triangle; a selector trigger dotted; a field dotted underneath; a check box square; an
+   alert framed, its title bar black across its width, its icon at the left; a scroll bar upright; in dark the
+   screen is `rgb(16, 16, 16)` with ink `rgb(184, 196, 168)` and the silkscreen unchanged (C2–C7).
 4. The conformance case `palm-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +39,16 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`PalmPackTests`): the pack's own examples are, in index order,
+   `palm-desktop`, `palm-running` and `palm-datebook`, each with `packs: ["palm"]`, device `phone`, chrome
+   `none` and a title starting "Palm OS 3.5: " (the mimics naming Memo Pad and Date Book), holding the parts C9
+   and C11 name and rendering light and dark without a diagnostic; each has one silkscreen after its form's
+   title; the omitted shared examples of C12; the period of C12 (the palette, the mapped icons, no magnifier,
+   text fallback, `dither-1bit`); the `palm-logo` and `hotsync` glyphs, `PalmInfo` drawing the logo, and the
+   notice of C13; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `palm` in its
+   built and running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `palm` pending;
+   `TrademarkTests` finds `palm` drawing a logo (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: palm shows applications running …"): Memo Pad
+   fills the 320 × 320 screen; the menu bar sits at the top left of the screen, the open title inverted, the
+   menu below the bar with the shortcut at its right; the memo's lines drawn by a gradient, the scroll bar
+   upright, the buttons at the bottom of the form; Date Book holds at least sixteen table cells, a selected
+   push button inverted and its buttons at the bottom. `period.spec.mjs` checks `palm` light and dark like
+   every pack with a period (R-PACK-031.TC-1) (C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The palm pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,4 +7,6 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside Palm OS 3.5 screenshots on the Palm V and the Palm OS emulator (POSE) skins, and confirm each part C4, C5, C6, C7 describes is recognisable;
-record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
-clause).
+Examples, light and dark) beside Palm OS 3.5 screenshots on the Palm V and the Palm OS emulator (POSE) skins
+(the Launcher, Memo Pad with its menu, Date Book's day view, an alert, the keyboard and the silkscreen), and
+confirm each part C4, C5, C6, C7 describes is recognisable; compare `palm-desktop`, `palm-running`,
+`palm-datebook` and the shared sign-in, settings and wizard with the same screenshots (C11, C12); record any
+difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
```
