---
id: R-PACK-019.CR-8
target: R-PACK-019
kind: correction
version: 0.19.24
date: 2026-11-29
issue: 115
summary: "as built (#115): C3 title and menu pens; C5 the drag bar's lines, a blue active title; C6 the complemented highlight and the Amiga key masked from SVG; C11 the Calculator's keys, the Clock inactive; C12 (new) the period: four pens and the alert's red, own icons, dither-palette, the paint mimic kept to four pens, every shared example in the Workbench's forms; C13 (new) the pack's own 16 x 16 glyphs for its icons; TC-1 steps 3 and 7, TC-2 (new), TC-M1"
from: df0b5ad190e6
to: af0a67b01f1f
---

## Clauses

@ C3 edit
~ Its light tokens MUST use the Workbench 1.3 palette — `wb-blue` `#0055AA` (the screen and window background), `wb-white` `#FFFFFF`, `wb-black` `#000000` and `wb-orange` `#FF8800` — and no other colour for window parts{+ (the window title, menu items and the menu bar's text `#0055AA`, a highlighted item and the open menu's title `#FF8800` on `#000000`)+} (the tokens `desktop`, `bg`, `frame`, `screen-title-bg`, `screen-title-fg`, `title-bg`, `title-fg`, `title-inactive-bg`, `title-inactive-fg`, `menu-bg`, `menu-fg`, `hilite-bg`, `hilite-fg`, `well`, `knob`, `gadget-bg`, `gadget-fg`, `field-bg`, `field-border` and `cursor`); text in windows MUST be white on blue or black on white in Topaz (`font` and `font-mono` start with `Topaz` and end with monospace fallbacks; the `fonts` aliases `topaz`, `topaz8` and `topaz9`); its dark tokens MUST repeat the light palette, since the Workbench had no dark mode.
@ C5 edit
~ A window MUST have a white frame, a title bar holding the close gadget at its left, the title, and the two overlapping depth gadgets at its right; the active window's title bar MUST be filled white with the title {+and the drag bar's two lines from the title to the depth gadgets +}in [-black,-]{+blue,+} and an inactive one's (`.inactive()`) left blue with the title{+ and the two lines+} in white; a sizing gadget MUST sit at the bottom right, and proportional scroll gadgets (a white knob in a blue well) MUST sit on the right and bottom borders of `Window` variants `workbench` and `drawer`, not of `tool`; `Shell` and `Clock` are windows of their own variants (`shell`, `clock`).
@ C6 edit
~ Menus MUST open from the screen title bar (the right mouse button's menu strip: a `MenuStrip` of `Menu` titles in place of the `ScreenTitleBar`): menu titles in the title bar, [-the open one orange, -]items in [-black-]{+blue+} on white, the highlighted item (`.highlighted()`) [-orange-]{+and+} [-with-]{+the+} [-black-]{+open+} [-text,-]{+menu's title complemented as Intuition drew them (orange text on black),+} a disabled item ghosted by a dot pattern, a `CheckMarkItem` with its check mark at the left, and keyboard shortcuts as the [-Amiga-key-]{+Amiga+} [-glyph-]{+key+} [-(a-]{+(the+} [-neutral-]{+right+} [-outlined-]{+Amiga+} [-"A",-]{+key's outlined, slanted A in its key,+} ADR-16.D1){+ masked from SVG in the pack's stylesheet in the item's pen,+} followed by a letter (`MenuItem("Open", shortcut: "O")`).
@ C11 edit
~ The gallery MUST show, after `amiga-desktop`, the pack's desktop with applications running and two application mimics (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["amiga"]`, device `desktop` and chrome `none`, painted in the four pens of C3 only: `amiga-running`, the Notepad with a letter in the one active window and the [-Calculator,-]{+Calculator (its keys CA, CE, ←, ÷, the digits, the point and the operators),+} the AmigaShell and the Clock beside [-it-]{+it, all inactive,+} over the inactive Workbench disk's window; `amiga-paint`, a paint program in the style of Deluxe Paint on its own screen (the picture, the screen title bar with its name and the pointer's position, the toolbox of brush sizes and tools in two columns with one chosen, the current colour and the palette down the right edge); and `amiga-basic`, a BASIC interpreter in the style of AmigaBASIC (the List window with a program, active, over the output window titled BASIC with what it drew); the pack's example-site page MUST show `amiga-desktop` and `amiga-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the palette the four pens of C3 and the Kickstart alert's red `#FF0000` (C7), the same in both appearances; the core icons `archivebox`, `externaldrive`, `cube`, `memorychip`, `folder`, `app`, `doc`, `trash`, `clock`, `doc.text`, `number`, `terminal`, `gear`, `printer`, `checkmark` and `command` drawn as its own icons of C13 and other icons as their words; pictures, a heat map's shades and a reaction's emoji reduced to the palette by dithering (`dither-palette`), charts in the four pens; the paint mimic of C11 kept to the four pens, as Deluxe Paint drew a picture on a four-colour high-resolution screen; and every shared example of `shared/patterns/` shown in the Workbench's own forms with no variant or omission (R-PACK-031.C6): a segmented control as small toggle gadgets filled orange when chosen, a switch as a toggle gadget complemented to orange when on, a search field as a plain string gadget, a toast as a white-framed box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed blue boxes (mine complemented to orange), a sticky note as a black-framed white sheet, and an icon-only button whose icon is written as its word as a gadget as wide as the word.
@ C13 insert after C12
+ The pack MUST draw its icons as its own 16 × 16 glyphs in the four pens (R-PACK-031.C8) — `amigaKey`, `disk`, `ramdisk`, `drawer`, `tool`, `project`, `trashcan`, `clock`, `notepad`, `calculator`, `shell`, `prefs`, `printer` and `check` — replacing its former icon aliases and the CSS drawings of the icon elements, each Workbench icon 48 points square: `DiskIcon`, `RamDiskIcon`, `DrawerIcon`, `ToolIcon`, `ProjectIcon` and `TrashcanIcon` drawing `disk`, `ramdisk`, `drawer`, `tool`, `project` and `trashcan` by default, and a tool its own icon when named (`ToolIcon("Clock", icon: "clock")`), as the desktop and running examples do for the Clock, Notepad, Calculator, Shell and PrintFiles.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -20,4 +20,4 @@
    window's frame and title bar are white, an inactive one's title bar blue, window interiors blue; the proportional
-   gadget's knob is white in a blue well; menu items are black on white and the highlighted one's background is
-   `rgb(255, 136, 0)`; the `GuruMeditation` alert has a solid `rgb(255, 0, 0)` border and red text on black (C3, C4, C5, C6, C7).
+   gadget's knob is white in a blue well; the active window's title is blue; menu items are blue on white and the highlighted one
+   complemented, its background `rgb(0, 0, 0)` and its text `rgb(255, 136, 0)` (#115); the `GuruMeditation` alert has a solid `rgb(255, 0, 0)` border and red text on black (C3, C4, C5, C6, C7).
 4. The conformance case `amiga-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -39,5 +39,5 @@
    stand one below the other at the right edge, the Workbench disk's window inactive (blue title bar) and the
-   Utilities drawer active (white title bar, black title) holding Clock and Notepad; on the running screen the
-   Notepad is the one active window, the Workbench, Calculator and AmigaShell windows inactive, the Clock shown
-   and the Calculator's sixteen keys inside its window; the paint program's picture is at least 560 points wide
+   Utilities drawer active (white title bar, blue title) holding Clock and Notepad; on the running screen the
+   Notepad is the one active window, the Workbench, Calculator, AmigaShell and Clock windows inactive, the Clock
+   shown and the Calculator's sixteen digit, point, operator and CA keys inside its window; the paint program's picture is at least 560 points wide
    under the title bar, its eighteen tools in two columns right of it with only the rectangle chosen, orange, and
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,33 @@
+---
+id: TC-2
+title: Workbench period, icons and Amiga key
+verifies: [C3, C5, C6, C11, C12, C13]
+---
+
+Automated, written by #115 (values by hand):
+
+1. `python/tests/test_retro_packs.py` (`AmigaPackTests`): the window-part tokens of C3 with the title and menu items
+   `#0055aa` and the highlight `#ff8800` on `#000000`, in both appearances; `test_period`: the palette is the four
+   pens and `#ff0000`, `iconFallback` `"text"`, `imagery` `"dither-palette"`, the core icons of C12 mapped to the
+   pack's icons and `magnifyingglass` not mapped, the glyphs of C13 in that order, no `icons` aliases;
+   `test_glyphs_are_drawn_in_the_pens`: every glyph is path markup filled only with the four pens (or the current
+   colour); `test_tokens_are_period_colours`: every colour token of both appearances is one of the palette's,
+   every colour token base sets is set by the pack, the stylesheet filters pictures through `--mkd-imagery` and has
+   no `data-appearance` rule; `test_amiga_key_and_trademarks`: the notice "Amiga and the Amiga logo are
+   trademarks of Amiga Corporation.", `Image(systemName: "command")` drawing `amiga:amigaKey`, `--mkd-amiga-key`
+   an SVG data URL masking the shortcut's `::before` painted in `currentColor`, no "neutral" and no `content: "A"`
+   in the stylesheet or `MenuItem`'s doc; `test_icons_draw_the_own_glyphs`: the six icon elements' default icons of
+   C13, each rendering its `amiga:` glyph, the tools of C13 named with their own icons in `amiga-desktop` and
+   `amiga-running`, which render no icon as words and no icon outside the pack's, no CSS drawing of an icon kind
+   left; `test_calculator_keys` (C11); `test_one_active_window` on the desktop, the running screen and the BASIC
+   interpreter (C5, C11); `test_no_shared_example_is_left_out` (C12). `test_period.py` no longer lists `amiga` as
+   pending (C3, C5, C6, C11, C12, C13).
+2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: amiga …"), light and dark: both desktops are the
+   whole 640 × 512 screen; every icon draws a shown `amiga:` glyph at least 32 points wide, the disks, RAM disk,
+   drawers, Trashcan and the Clock, Notepad, Calculator and Shell their own, and no icon is written as words;
+   exactly one window is active and drawn on top, its title bar white with a blue title and blue lines, the others
+   blue with white titles and lines, every window inside the screen; on the running screen the active window is
+   Notepad - Letter; in the `Menu` sample a shortcut's `::before` is painted in its item's pen (blue, orange when
+   highlighted) through an SVG mask at least 12 × 12, with no text; the `MenuStrip` sample's open title is orange on
+   black (C5, C6, C13). `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures and
+   controls of C12 for the pack (C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The amiga pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C12, C13]
 ---
@@ -7,3 +7,3 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside Workbench 1.3 screenshots, for example the Amiga pages of the GUI Gallery (toastytech.com/guis, AmigaOS), and confirm each part C4, C5, C6, C7 describes is recognisable;
+Examples, light and dark) beside Workbench 1.3 screenshots, for example the Amiga pages of the GUI Gallery (toastytech.com/guis, AmigaOS), and confirm each part C4, C5, C6, C7 describes is recognisable, with the icons of C13 and, through C12, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1);
 record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
--- a/prose.md
+++ b/prose.md
@@ -9,2 +9,4 @@
 
+**As built (#115).** Compared with the Workbench 1.3 and 1.0 screenshots on toastytech's Workbench 1.x pages: menus are blue on white and Intuition complements the highlighted item and the open menu's title (orange on black), which replaces the orange highlight of #66; the active window's title and the drag bar's two lines are blue on white, an inactive window's white on blue. The Amiga key is drawn from SVG in the stylesheet, the right Amiga key's outlined, slanted A in its key; the pack's notice still names the Amiga marks. The icons are the pack's own 16 × 16 glyphs in the four pens, drawn for the pack after the Workbench's style (a 3.5-inch disk, the RAM disk's chip, a drawer, a window for a tool, a page for a project, the Trashcan, and the Clock, Notepad, Calculator, Shell, Preferences and printer tools), not copies of the Workbench's bitmaps. The period palette adds the alert's red to the four pens, since the Guru Meditation is drawn on its own screen. The paint mimic keeps the four pens: Deluxe Paint also ran on a four-colour high-resolution screen, and a palette of its own per example would break the one palette a pack declares (R-PACK-031.C1, C4). A selected icon is still complemented by a CSS filter, which only approximates the swap of the pens.
+
 Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.
```
