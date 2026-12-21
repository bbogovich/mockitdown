---
title: "Retro and handheld packs"
spec_version: 0.31.6
status: draft
updated: 2026-12-21
page_id: PACK.5
---

# Retro and handheld packs

Packs requested after the first retro set (R-PACK-008.C7): the Amiga Workbench, Windows 1.0 in its
default colours, a fuller Apple IIgs GS/OS, four further systems from the GUI timeline, and four
handhelds, first in the Mobile group and now in a Retro Mobile group of their own after Retro (F-3.C10 to C14,
SRC-18#packs, SRC-18#mobile, R-PACK-012.C10). Each requirement names
the pack's identity, its group and place, its device and chrome, its colours, its own elements and the
look a reader must recognise.

Every pack here also satisfies the general pack rules: it extends `base`, declares import modules, light
and dark tokens and a default device (R-PACK-008.C2), scopes its CSS (R-PACK-007), declares samples for
elements whose generic sample would say nothing (R-PACK-013.C4), has a conformance case (R-REPO-004.C2),
gets a Reference page and a gallery entry generated from its definition (R-PACK-012) and reuses the
shared stylesheet rules instead of copying them (R-PACK-018). The colours given are the targets; a pack
may add tokens for further parts.

**Choosing the further retro systems.** From the GUI timeline (SRC-18#refs) four systems were chosen
whose look is distinct from every shipped pack and recognisable at a glance: Atari ST GEM (1985, green
desktop, white windows with patterned title bars), GEOS on the Commodore 64 (1986, 320 × 200, a
cartoon-like monochrome desktop with its own menu style), Acorn RISC OS 3 (1992, the icon bar along the
bottom, textured grey windows with cream title bars, the three-button mouse's pop-up menus) and BeOS R5
(1995/2000, yellow tab title bars sized to their title). OS/2 Warp 4, DeskMate, DESQview/X and Visi On
were left out: the first three resemble packs already shipped, and Visi On is mostly text. Visi On came later
(R-PACK-038), and so did OS/2 Warp 4 when the developer asked for it (SRC-37, R-PACK-054).

**The Amiga version.** Workbench 1.3 (1988) is chosen over 2.x/3.x: its blue, white, black and orange
palette is what people remember as "the Amiga", while the grey, bevelled Workbench 2 and 3 look close to
the shipped Windows 95, NeXTSTEP and CDE packs.

### R-PACK-019 — Amiga Workbench pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Amiga Workbench pack (F-3.C10, SRC-18#packs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

**As built (#66).** The pack is drawn without a stylesheet partial: no rule of it repeats another pack's. The menu strip is the top band of its box, so `.padding(.bottom, …)` under a `MenuStrip` leaves room for an open menu. The Amiga-key glyph is a neutral outlined "A" drawn in CSS, not a logo (ADR-16.D1). The blue of the screen title bar's text is the one place text is neither white nor black, as on the real screen.

**As built (#104).** The gallery example of C9 is now `amiga-desktop` (it was `amiga-workbench-screen`, which held the AmigaShell and the Clock); those run in `amiga-running`, beside the two mimics of C11. The conformance case `amiga-screen` follows the renamed pattern. The paint mimic keeps the four Workbench pens rather than a picture palette of its own, and its tools are drawn as characters in boolean gadgets; the real Amiga key, the period rules and the full faithfulness pass are #115's.

**As built (#115).** Compared with the Workbench 1.3 and 1.0 screenshots on toastytech's Workbench 1.x pages: menus are blue on white and Intuition complements the highlighted item and the open menu's title (orange on black), which replaces the orange highlight of #66; the active window's title and the drag bar's two lines are blue on white, an inactive window's white on blue. The Amiga key is drawn from SVG in the stylesheet, the right Amiga key's outlined, slanted A in its key; the pack's notice still names the Amiga marks. The icons are the pack's own 16 × 16 glyphs in the four pens, drawn for the pack after the Workbench's style (a 3.5-inch disk, the RAM disk's chip, a drawer, a window for a tool, a page for a project, the Trashcan, and the Clock, Notepad, Calculator, Shell, Preferences and printer tools), not copies of the Workbench's bitmaps. The period palette adds the alert's red to the four pens, since the Guru Meditation is drawn on its own screen. The paint mimic keeps the four pens: Deluxe Paint also ran on a four-colour high-resolution screen, and a palette of its own per example would break the one palette a pack declares (R-PACK-031.C1, C4). A selected icon is still complemented by a CSS filter, which only approximates the swap of the pens.

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-019.TC-1 — The amiga pack, automated**

Built by #66 as `AmigaPackTests` (with the checks every retro pack shares in `RetroPackChecks`) and the browser
test "TC-1: amiga shows the Workbench 1.3 screen in its four colours":

1. `python/tests/test_retro_amiga.py` (`AmigaPackTests`): `amiga`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3 (every window part in the palette, the dark tokens the same), the Topaz font, every
   element C8 names with its role, the screen title bar's default title, the requester's Retry and Cancel, the
   Guru Meditation's two lines and a menu shortcut (C1, C2, C3, C4, C6, C7, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-amiga.spec.mjs` renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: the Workbench screen's background is `rgb(0, 85, 170)`; the screen title bar is white with blue text; the active
   window's frame and title bar are white, an inactive one's title bar blue, window interiors blue; the proportional
   gadget's knob is white in a blue well; the active window's title is blue; menu items are blue on white and the highlighted one
   complemented, its background `rgb(0, 0, 0)` and its text `rgb(255, 136, 0)` (#115); the `GuruMeditation` alert has a solid `rgb(255, 0, 0)` border and red text on black (C3, C4, C5, C6, C7).
4. The conformance case `amiga-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["amiga"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_amiga.py` (`AmigaPackTests`): the pack's own examples are, in index order,
   `amiga-desktop`, `amiga-running`, `amiga-paint` and `amiga-basic`, each with `packs: ["amiga"]`, device
   `desktop`, chrome `none` and a title starting "Amiga Workbench 1.3: " (the mimics naming Notepad, Deluxe Paint
   and AmigaBASIC), holding the parts C9 and C11 name and rendering light and dark without a diagnostic; they
   name no hex colour and paint only with the tokens `wbBlue`, `wbWhite`, `wbBlack` and `wbOrange`; the desktop
   and the running screen leave their two disks and the RAM disk unpositioned; the example-site page holds both
   desktops' bodies. `SystemExamplesTests` lists `amiga` in its built and running packs (R-PACK-008.TC-2)
   (C4, C9, C11).
7. `typescript/tests/browser/retro-amiga.spec.mjs` (test "TC-1: amiga shows the desktop, applications running, a
   paint program and a BASIC interpreter …"): each of the four examples fills the 640 × 512 screen, blue under
   the white screen title bar at its top, every window inside it, and every background, text and border colour
   painted on it is `rgb(0, 85, 170)`, white, black or `rgb(255, 136, 0)`; on the desktop the three disk icons
   stand one below the other at the right edge, the Workbench disk's window inactive (blue title bar) and the
   Utilities drawer active (white title bar, blue title) holding Clock and Notepad; on the running screen the
   Notepad is the one active window, the Workbench, Calculator, AmigaShell and Clock windows inactive, the Clock
   shown and the Calculator's sixteen digit, point, operator and CA keys inside its window; the paint program's picture is at least 560 points wide
   under the title bar, its eighteen tools in two columns right of it with only the rectangle chosen, orange, and
   its shapes in white, black and orange; the BASIC interpreter's List window is active over the inactive BASIC
   window, which holds "Box 3 of 3" and six shapes stroked white, black, orange, white, black, orange (C2–C5, C9,
   C11).

**R-PACK-019.TC-2 — Workbench period, icons and Amiga key**

Automated, written by #115 (values by hand):

1. `python/tests/test_retro_amiga.py` (`AmigaPackTests`): the window-part tokens of C3 with the title and menu items
   `#0055aa` and the highlight `#ff8800` on `#000000`, in both appearances; `test_period`: the palette is the four
   pens and `#ff0000`, `iconFallback` `"text"`, `imagery` `"dither-palette"`, the core icons of C12 mapped to the
   pack's icons and `magnifyingglass` not mapped, the glyphs of C13 in that order, no `icons` aliases;
   `test_glyphs_are_drawn_in_the_pens`: every glyph is path markup filled only with the four pens (or the current
   colour); `test_tokens_are_period_colours`: every colour token of both appearances is one of the palette's,
   every colour token base sets is set by the pack, the stylesheet filters pictures through `--mkd-imagery` and has
   no `data-appearance` rule; `test_amiga_key_and_trademarks`: the notice "Amiga and the Amiga logo are
   trademarks of Amiga Corporation.", `Image(systemName: "command")` drawing `amiga:amigaKey`, `--mkd-amiga-key`
   an SVG data URL masking the shortcut's `::before` painted in `currentColor`, no "neutral" and no `content: "A"`
   in the stylesheet or `MenuItem`'s doc; `test_icons_draw_the_own_glyphs`: the six icon elements' default icons of
   C13, each rendering its `amiga:` glyph, the tools of C13 named with their own icons in `amiga-desktop` and
   `amiga-running`, which render no icon as words and no icon outside the pack's, no CSS drawing of an icon kind
   left; `test_calculator_keys` (C11); `test_one_active_window` on the desktop, the running screen and the BASIC
   interpreter (C5, C11); `test_no_shared_example_is_left_out` (C12). `test_period.py` no longer lists `amiga` as
   pending (C3, C5, C6, C11, C12, C13).
2. `typescript/tests/browser/retro-amiga.spec.mjs` (test "TC-2: amiga …"), light and dark: both desktops are the
   whole 640 × 512 screen; every icon draws a shown `amiga:` glyph at least 32 points wide, the disks, RAM disk,
   drawers, Trashcan and the Clock, Notepad, Calculator and Shell their own, and no icon is written as words;
   exactly one window is active and drawn on top, its title bar white with a blue title and blue lines, the others
   blue with white titles and lines, every window inside the screen; on the running screen the active window is
   Notepad - Letter; in the `Menu` sample a shortcut's `::before` is painted in its item's pen (blue, orange when
   highlighted) through an SVG mask at least 12 × 12, with no text; the `MenuStrip` sample's open title is orange on
   black (C5, C6, C13). `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures and
   controls of C12 for the pack (C12).

**R-PACK-019.TC-M1 — The amiga pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside Workbench 1.3 screenshots, for example the Amiga pages of the GUI Gallery (toastytech.com/guis, AmigaOS), and confirm each part C4, C5, C6, C7 describes is recognisable, with the icons of C13 and, through C12, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1);
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `amiga` MUST imitate the Commodore Amiga Workbench 1.3 (Kickstart 1.3, 1988) in its 4-colour high-resolution screen, with `framework` naming it, `version` "Workbench 1.3", and the import modules `Amiga`, `Workbench`, `Intuition` and `AmigaOS`, listed in the Retro group after `win2` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 640 × 512 points, showing the 640 × 256 PAL screen with each Amiga pixel one point wide and two points tall (horizontal rules two points thick, vertical rules one), with chrome `none` on `desktop` (the Workbench screen draws its own title bar) and on `wide`, `tablet` and `phone` (all 640 × 512), and `window` on a `window` device of 480 × 320 points, whose title bar carries the close gadget at the left and the depth gadgets at the right and whose sizing gadget sits at the bottom right. |
| C3 | Its light tokens MUST use the Workbench 1.3 palette — `wb-blue` `#0055AA` (the screen and window background), `wb-white` `#FFFFFF`, `wb-black` `#000000` and `wb-orange` `#FF8800` — and no other colour for window parts (the window title, menu items and the menu bar's text `#0055AA`, a highlighted item and the open menu's title `#FF8800` on `#000000`) (the tokens `desktop`, `bg`, `frame`, `screen-title-bg`, `screen-title-fg`, `title-bg`, `title-fg`, `title-inactive-bg`, `title-inactive-fg`, `menu-bg`, `menu-fg`, `hilite-bg`, `hilite-fg`, `well`, `knob`, `gadget-bg`, `gadget-fg`, `field-bg`, `field-border` and `cursor`); text in windows MUST be white on blue or black on white in Topaz (`font` and `font-mono` start with `Topaz` and end with monospace fallbacks; the `fonts` aliases `topaz`, `topaz8` and `topaz9`); its dark tokens MUST repeat the light palette, since the Workbench had no dark mode. |
| C4 | The Workbench screen MUST show the screen title bar across the top (`ScreenTitleBar`: white, with the title "Workbench release." by default and the free memory as a `Text` child, both in blue at its left, and the screen depth gadgets at its right) over the blue background, and MUST line up the disk and RAM disk icons it holds without `.position(x:y:)` down its right edge. |
| C5 | A window MUST have a white frame, a title bar holding the close gadget at its left, the title, and the two overlapping depth gadgets at its right; the active window's title bar MUST be filled white with the title and the drag bar's two lines from the title to the depth gadgets in blue, and an inactive one's (`.inactive()`) left blue with the title and the two lines in white; a sizing gadget MUST sit at the bottom right, and proportional scroll gadgets (a white knob in a blue well) MUST sit on the right and bottom borders of `Window` variants `workbench` and `drawer`, not of `tool`; `Shell` and `Clock` are windows of their own variants (`shell`, `clock`). |
| C6 | Menus MUST open from the screen title bar (the right mouse button's menu strip: a `MenuStrip` of `Menu` titles in place of the `ScreenTitleBar`): menu titles in the title bar, items in blue on white, the highlighted item (`.highlighted()`) and the open menu's title complemented as Intuition drew them (orange text on black), a disabled item ghosted by a dot pattern, a `CheckMarkItem` with its check mark at the left, and keyboard shortcuts as the Amiga key (the right Amiga key's outlined, slanted A in its key, ADR-16.D1) masked from SVG in the pack's stylesheet in the item's pen, followed by a letter (`MenuItem("Open", shortcut: "O")`). |
| C7 | A system `Requester` MUST be drawn as a window titled "System Request" showing its text centred over the window background with Retry and Cancel (`buttons:`, by default) as bordered boolean gadgets at the bottom corners; a `GuruMeditation` alert MUST draw the red-on-black rectangle with its red border (`guru-red` `#FF0000` on `guru-bg`) and the two lines "Software Failure.  Press left mouse button to continue." and "Guru Meditation #…" (`message:`, by default `Guru Meditation #00000004.0000AAC0`). |
| C8 | The pack MUST define at least `WorkbenchScreen`, `ScreenTitleBar`, `Window` (variants `workbench`, `drawer`, `tool`), `DiskIcon`, `DrawerIcon`, `ToolIcon`, `ProjectIcon`, `TrashcanIcon`, `RamDiskIcon`, `Shell` (the CLI/AmigaShell window), `Requester`, `GuruMeditation`, `MenuStrip`, `Menu`, `MenuItem`, `BoolGadget`, `StringGadget`, `PropGadget`, `CheckMarkItem`, `Preferences` (the Preferences tool with its colour sliders) and `Clock`, and the modifiers `.inactive()` and `.highlighted()`. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `amiga-desktop` of `shared/patterns/` with `"packs": ["amiga"]`, device `desktop` and chrome `none` (R-WEB-004.C14), the Workbench screen with its title bar, the Workbench and Extras disks and the RAM disk down the right edge, the Workbench disk's window (its drawers, the Shell and the Trashcan) inactive, and the Utilities drawer open and active with the Workbench tools. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `amiga-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `amiga-desktop`, the pack's desktop with applications running and two application mimics (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["amiga"]`, device `desktop` and chrome `none`, painted in the four pens of C3 only: `amiga-running`, the Notepad with a letter in the one active window and the Calculator (its keys CA, CE, ←, ÷, the digits, the point and the operators), the AmigaShell and the Clock beside it, all inactive, over the inactive Workbench disk's window; `amiga-paint`, a paint program in the style of Deluxe Paint on its own screen (the picture, the screen title bar with its name and the pointer's position, the toolbox of brush sizes and tools in two columns with one chosen, the current colour and the palette down the right edge); and `amiga-basic`, a BASIC interpreter in the style of AmigaBASIC (the List window with a program, active, over the output window titled BASIC with what it drew); the pack's example-site page MUST show `amiga-desktop` and `amiga-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette the four pens of C3 and the Kickstart alert's red `#FF0000` (C7), the same in both appearances; the core icons `archivebox`, `externaldrive`, `cube`, `memorychip`, `folder`, `app`, `doc`, `trash`, `clock`, `doc.text`, `number`, `terminal`, `gear`, `printer`, `checkmark` and `command` drawn as its own icons of C13 and other icons as their words; pictures, a heat map's shades and a reaction's emoji reduced to the palette by dithering (`dither-palette`), charts in the four pens; the paint mimic of C11 kept to the four pens, as Deluxe Paint drew a picture on a four-colour high-resolution screen; and every shared example of `shared/patterns/` shown in the Workbench's own forms with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6): a segmented control as small toggle gadgets filled orange when chosen, a switch as a toggle gadget complemented to orange when on, a search field as a plain string gadget, a toast as a white-framed box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed blue boxes (mine complemented to orange), a sticky note as a black-framed white sheet, and an icon-only button whose icon is written as its word as a gadget as wide as the word. |
| C13 | The pack MUST draw its icons as its own 16 × 16 glyphs in the four pens (R-PACK-031.C8) — `amigaKey`, `disk`, `ramdisk`, `drawer`, `tool`, `project`, `trashcan`, `clock`, `notepad`, `calculator`, `shell`, `prefs`, `printer` and `check` — replacing its former icon aliases and the CSS drawings of the icon elements, each Workbench icon 48 points square: `DiskIcon`, `RamDiskIcon`, `DrawerIcon`, `ToolIcon`, `ProjectIcon` and `TrashcanIcon` drawing `disk`, `ramdisk`, `drawer`, `tool`, `project` and `trashcan` by default, and a tool its own icon when named (`ToolIcon("Clock", icon: "clock")`), as the desktop and running examples do for the Clock, Notepad, Calculator, Shell and PrintFiles. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-020 — Windows 1.0 in its default colours

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Windows 1.0 as it looked out of the box on an EGA screen: yellow menu bars, blue
captions, red scroll bars, a blue and cyan desktop and a cyan icon area (F-3.C11). The colours are read from
the developer's screenshot, SRC-18#image1; the monochrome look stays as the dark appearance.

**As built (#64).** The colours are tokens of the pack: besides the existing `menu-bg`, `caption-bg`,
`scroll-bg` and the others, `caption-title-bg` (the black title field), `caption-dot-dark` and
`caption-dot-light` (the active caption's dots, drawn as a 2 × 2 px tile of two conic gradients),
`menu-popup-bg` (an open menu's white box), `workspace` (the blue behind Cardfile's `CardStack`), and the
pairs `desktop` / `desktop-dither` and `icon-area` / `icon-area-dither` (each a one-pixel checkerboard, a
`repeating-conic-gradient` tiled at 2 × 2 px). In the dark appearance the dither colours equal their
partners, so the checkerboards and the dots vanish into the monochrome screen. The gallery example
`win1-calendar-cardfile` is also the conformance case `win1-screen`; `gen_conformance.py` turns such a
pattern into a `<pack>-screen` case through its `SCREEN_PATTERNS` table.

**As built (#109).** The pack's own examples, in the gallery and on the example site, now include
the system as a whole (R-PACK-008.C10, F-3.C16): `win1-desktop`, the MS-DOS Executive as Windows 1.0
starts, and `win1-running`, Write and Paint sharing the screen with the Executive and Notepad iconised
(the Executive's icon is the pack glyph `executive`, a small window). Paint is in black and white, as it
was. The shared examples needed no variant and no omission (F-3.C17): the period rules of R-PACK-031
already reduce them to the EGA colours and the system's controls, and the pack's stylesheet adds the
forms of C12 where the shared layout broke in the fixed-pitch font (a black-on-black selected navigation
item, squeezed calendar events, figures wider than their boxes) or showed a tint EGA could not. The fix
for icons drawn as words in a Kanban card's footer is in the base stylesheet, so it holds for every pack
whose icons fall back to text. Windows 1.0 drew no logo, so the pack has no trademark notice.

**Verification.** TC-1 (automated, including the colours of C3 and C4 as computed styles), TC-M1
(side by side with the screenshot).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-020.TC-1 — The win1 pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_win1.py` (`Win1PackTests`): `win1`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-win1.spec.mjs` (test "TC-1: win1 …") renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: a `MenuBar` background is `rgb(255, 255, 85)`; a window caption background colour is `rgb(85, 85, 255)`; the `VScrollBar` track is `rgb(255, 85, 85)`; the `Desktop` background image alternates `rgb(85, 85, 255)` and `rgb(85, 255, 255)`; the `IconArea` background image alternates `rgb(85, 255, 255)` and `rgb(85, 255, 85)` (C4, C5, C6, C7).
4. The conformance case `win1-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["win1"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_win1.py` (`Win1PackTests`): the pack's own examples are, in index order,
   `win1-calendar-cardfile`, `win1-desktop` and `win1-running`, the two new ones with `packs: ["win1"]`,
   device `desktop`, chrome `none` and a title starting "Windows 1.0: ", holding the parts C11 names and
   rendering light and dark without a diagnostic; the running example names no colour but black, white
   and the two greys; no shared pattern omits `win1` or gives it a variant but a compact one (R-PACK-008.C47); the stylesheet holds the
   rules of C12; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `win1`
   in its built and running packs (R-PACK-008.TC-2) (C11, C12).
7. `typescript/tests/browser/retro-win1.spec.mjs` (test "TC-1: win1 shows the MS-DOS Executive desktop
   …"): in the gallery, the desktop has the one active MS-DOS Executive window across the screen, the
   selected drive black, at least 12 file names and no icon in the icon area below it; the running
   example has Write (active) and Paint (inactive) side by side without overlap, tops level, the icons
   "MS-DOS" and "Notepad" below them, a white canvas and swatches of black, white and the two greys;
   in the shared examples a selected navigation item is white on black, each icon drawn as words is at
   least as wide as its text, each calendar event's time is below its title, each chart area has
   opacity 1 and each of the four statistics' figures fits its box (C11, C12).

**R-PACK-020.TC-M1 — The win1 pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside SRC-18#image1 (`definition/sources/assets/SRC-18-win1.png`); a conformance case and the gallery example reproduce its Calendar and Cardfile layout, and confirm each part C4, C5, C6, C7 describes is recognisable; compare `win1-desktop` and `win1-running` and the shared calendar, chat and dashboard (R-PACK-031.TC-M1) with the same screenshot and with the system as C11 describes it, and confirm nothing appears that Windows 1.0 could not show (C11, C12);
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `win1` (R-PACK-008.C7) MUST keep its identity, modules, elements and tiled-window layout, and MUST change its light appearance to the Windows 1.0 default EGA colour scheme of SRC-18#image1; its `framework` key MUST say "EGA 16 colours, default colour scheme". |
| C2 | Its default device, sizes and chrome MUST stay as they are (desktop 640 × 350, chrome `window`). |
| C3 | Its light tokens MUST be the image's colours at the standard EGA levels (R-PACK-031.C1): menu bar `#FFFF55` with black text; caption bar `#5555FF`; title text white on a black field; window frames and rules `#000000`; client areas `#FFFFFF`; scroll bar track `#FF5555`; scroll thumb and arrow boxes `#FFFFFF` outlined in black; selection inverted (white on black); application workspace `#5555FF`; its dark tokens MUST keep the existing CGA-style monochrome inversion, an inactive window's title black in its white field. |
| C4 | The desktop behind the tiled windows MUST be a one-pixel checkerboard of `#5555FF` and `#55FFFF`, and the icon area along the bottom a one-pixel checkerboard of `#55FFFF` and `#55FF55`. |
| C5 | The active window's caption, and the caption of the frame's `window` chrome, MUST carry a fine dot texture of black and white over the blue (alternate rows of blue-black and blue-white dots, as in the image) with the title centred in white on a black field; an inactive window's caption MUST be plain blue with the title in the same field. |
| C6 | Menu bars MUST span each window under its caption in yellow, items in black separated by spaces, an open menu as a white box with a black border whose highlighted item is inverted. |
| C7 | The vertical scroll bar MUST show a red track, white arrow boxes at both ends and a white thumb, all outlined in black; a selected list or calendar cell MUST be inverted. |
| C8 | The pack's own elements MUST stay those it defines at 0.10.8; `MonthView`, `CardStack`, `IndexCard`, `MenuBar`, `VScrollBar`, `IconArea` and `Desktop` MUST take the colours above. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `win1-calendar-cardfile` of `shared/patterns/` with `"packs": ["win1"]`, device `desktop` and chrome `none` (R-WEB-004.C14), Calendar active above an inactive Cardfile with the icon area along the bottom, as in SRC-18#image1. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `win1-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `win1-calendar-cardfile`, the pack's full desktop and its desktop with running applications (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["win1"]`, device `desktop` and chrome `none`: `win1-desktop`, the MS-DOS Executive (menus File, View and Special, the drive icons A, B and C with C selected, the path `C:\WINDOWS` and its files in four columns) alone in the tiled area above an empty icon area, and `win1-running`, Write (active, a letter) and Paint (inactive, drawing in black and white only, with its tool palette and a pattern row of black, the two greys and white) tiled side by side, the MS-DOS Executive and Notepad iconised in the icon area; the pack's example-site page MUST show both, and no logo is drawn, since Windows 1.0 showed none on its screen. |
| C12 | The pack MUST show every shared example of `shared/patterns/` in Windows 1.0's own forms, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6): a menu bar too narrow for its titles wraps them onto a second line; a selected navigation item is inverted like a selected list item; a calendar event keeps its title whole above its time, or on one line with it when shorter than an hour; a chart's area is filled solid in its series colour, without a tint; a statistic's figure is one bold step above the system font and stays inside its box; an icon drawn as its words (R-PACK-031.C9) is never cut to an icon's width. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entries are generated, and its key colours and parts are present. |

---

### R-PACK-021 — Apple IIgs GS/OS beyond the Finder window

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** The GS/OS pack grows from the Finder window to the whole system shown on the GUI
Gallery's GS/OS page (read 2026-11-27, SRC-18#refs): boot screen, Launcher, desktop volumes and Trash,
coloured icons and aliases, desk accessories, Control Panel, Teach and the shut-down screen (F-3.C12).

**As built (#65).** The Color menu's colours are the Apple IIgs standard palette (`gs-red` `#dd0033`,
`gs-dark-blue` `#000099`, `gs-light-green` `#11dd00` …, with `#888888` as the mid grey); `.iconColor(.red)`
sets the label's `color` attribute and the stylesheet fills the icon and folder shapes with the matching
token. As ADR-16 asks of every retro pack, the Apple menu and the boot screen draw a neutral six-stripe
glyph in the logo's colours (`logo-1` green to `logo-6` blue), not the trademarked logo. Most of the new
elements are roles with defaults: the desk accessories and Teach are windows whose content the author
writes (their declared samples show a keypad, a keyboard, a search and a styled document);
`ShutDownScreen` is a dialog drawn in place with its message and both buttons as defaults, and
`AboutBox` one with the Finder's name and version. The gallery example `gsos-finder-desktop` is also the
conformance case `gsos-screen`.

**As built (#103).** The Finder desktop shows the startup disk in icon view behind an open folder in list
view, both inactive except the front one. The three application mimics are drawn from the core vocabulary
and four new parts: a word processor's `Ruler` with `TabStop` markers, the HyperCard-style tear-off
`Palette` and the square `ToolButton` cells of its palettes and of the paint program's tool column. The
tools are neutral glyphs (icons of the shared set or single characters), never a product's artwork
(ADR-16.D1). The `screen` frame used to draw its bezel inside the 640 × 400 points, leaving the screen 628
× 388; the bezel is now an outline outside it (C14).

**As built (#114).** The developer reversed the neutral-glyph decision for the Apple desktops (SRC-23): the
Apple menu, the boot screen and the About box now draw the rainbow Apple logo, its silhouette an SVG mask in
the pack's stylesheet painted with the six stripes, which are now colours of the Color menu so that the pack
keeps to the sixteen colours of its period (C16). The Finder example is renamed `gsos-desktop` and gains the
System 6.0.1 menus (Windows, Disk, Colors, Extras); `gsos-running` shows what GS/OS could: one application —
Teach — with desk accessories over it, since the Finder quits when an application starts. The pack draws its
own pixel icons (the Control Panel's devices, the paint and card-stack tools) and writes other icons as words;
the shared examples are degraded by stylesheet rules alone, so no shared pattern needs a variant or an omission.

**Verification.** TC-1 and TC-2 (automated), TC-M1 (side by side with the GUI Gallery's screenshots).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-021.TC-1 — The gsos pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_gsos.py` (`GsosPackTests`): `gsos`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3, and every element C9 names (C1, C2, C3, C9).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C10).
3. `typescript/tests/browser/retro-gsos.spec.mjs` (test "TC-1: gsos …") renders the pack's gallery example and its element
   samples and asserts, through computed styles and element geometry: the `Desktop` sample's volume icons are in its right-hand column; an `AliasIcon` label has `font-style: italic`; an icon with `.iconColor(.red)` is drawn red (`rgb(221, 0, 51)`); the Apple menu's logo stripes are the six `logo-` colours, light green to blue (C3, C4, C5, C6, C7, C8).
4. The conformance case `gsos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C11).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["gsos"]`
   and renders in the Examples tab without a diagnostic (C10).
6. `shared/patterns/index.json` lists `gsos-word-processor`, `gsos-card-stack` and `gsos-paint` with
   `packs: ["gsos"]`, device `screen` and chrome `none`, each rendering without a diagnostic in the Examples
   tab; the browser test finds two Finder windows in `gsos-desktop` (formerly `gsos-finder-desktop`), the front one with a list
   header of three columns (its hidden sort mark not read); R-PACK-008.TC-2 passes for `gsos` (C12). In `test_retro_gsos.py`
   (`GsosPackTests.test_application_mimics`, `test_desktop_has_a_list_window_over_the_first`,
   `test_paint_palette_bar`) each mimic holds its parts and renders without a diagnostic in both
   appearances, and the paint program's palette bar holds the sixteen colours of C3 in the Color menu's
   order; in `retro-gsos.spec.mjs` ("TC-1: gsos shows the Finder with a list window and three application
   mimics") the front Finder window is the topmost element where the two overlap, the ruler's tab stops lie
   on the ruler above the letter, the letter shows bold, italic and underlined text, the Tools and
   Navigation palettes lie on the screen, the tool column is right of the canvas and the sixteen swatches
   below it have the colours of C3 (C12).
7. `test_mimic_parts` checks the roles, variants and defaults of `Ruler`, `TabStop`, `Palette` and
   `ToolButton` and their rules in the stylesheet, and `test_samples_declared` their samples (C13); the
   browser test's screen boxes are 640 × 400 points, so the mimics' parts placed at the screen's edges lie
   inside it (C14).

**R-PACK-021.TC-2 — GS/OS system examples and period**

Automated, written by #114 (values by hand):

1. `python/tests/test_retro_gsos.py` (`GsosPackTests`): the logo tokens are `#11dd00`, `#ffff00`, `#ff6600`,
   `#dd0033`, `#dd22dd` and `#2222ff` (C3); `test_period`: the palette is the sixteen colours of C3, `iconFallback`
   `"text"`, `imagery` `"dither-palette"`, the core icons of C16 mapped to the pack's icons, `magnifyingglass` and
   `search` not mapped, every icon C16 names among the `glyphs`, no `icons` aliases; `test_tokens_are_color_menu_colours`:
   every colour token of both appearances is one of the sixteen, every colour token base sets is set by the pack,
   the desktop a dither of `#2222ff` and `#66aaff` (black and `#000099` in dark), the stylesheet filters pictures
   through `--mkd-imagery`; `test_apple_logo_and_trademarks`: the notice of C15, `Image(systemName: "apple.logo")`
   drawing `gsos:appleLogo`, `AppleMenu`'s default icon `appleLogo`, no "neutral" or "striped glyph" in the
   `AppleMenu` and `BootScreen` docs or the stylesheet, the Apple menu, boot screen and About box painting
   `--mkd-logo-stripes` through the mask `--mkd-apple-logo`, an SVG data URL (C3, C4, C8, C16);
   `test_system_examples`, `test_desktop_menus`, `test_running_applications`, `test_examples_name_only_color_menu_colours`,
   `test_tools_draw_own_icons`, `test_no_shared_example_is_left_out` and `test_example_site_page_shows_both_desktops`:
   the examples of C15 in order with their entries, menus and parts, Teach and Find File inactive behind the
   Calculator, no Finder volume, Trash or window in `gsos-running`, no colour outside C3, the tools drawing the
   pack's icons, no shared pattern omitting the pack or giving it a variant but a compact one (R-PACK-008.C47), both desktops' bodies on
   `python/examples/site/docs/retro/gsos.md` (C10, C15, C16). `SystemExamplesTests` lists `gsos` among the packs
   with a `-running` example (R-PACK-008.TC-2 step 1); `test_period.py` no longer lists `gsos` as pending.
2. `typescript/tests/browser/retro-gsos.spec.mjs` (test "TC-2: gsos …"), light and dark: both desktops are the
   whole 640 × 400 screen with the dithered desktop and the menu bar across its top, the Apple menu first, its
   title at least 12 × 14 painted with the six logo colours through an SVG mask; every window lies inside the
   screen below the menu bar and exactly one is active and drawn on top; the Finder's menus are those of C15 with
   at least five volumes and the Trash; Teach's menus are File, Edit, Font, Style and Size, Harbour.Notes and
   Find File inactive behind the active Calculator, no volume on the desktop; the `BootScreen` and `AboutBox`
   samples draw the same logo, the boot screen's at least 40 points tall (C3, C4, C8, C15).
   `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures and controls of C16 for
   the pack, and `gallery-examples.spec.mjs` the Examples tab's order with `gsos-desktop` and `gsos-running` first
   (C16).

**R-PACK-021.TC-M1 — The gsos pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside the screenshots of `http://toastytech.com/guis/gsos.html` (read 2026-11-27, SRC-18#refs), and confirm each part C4, C5, C6, C7, C8 describes is recognisable;
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).
From #114 on, also the pack's own examples `gsos-desktop` and `gsos-running` and the shared calendar, chat
and dashboard (R-PACK-031.TC-M1), light and dark, against the Finder, Teach and desk-accessory screenshots of the
same page (C15, C16).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `gsos` (R-PACK-008.C7) MUST keep its identity, device, tokens and existing elements, and MUST add the screens and parts of GS/OS System 6.0.1 that SRC-18#refs lists. |
| C2 | It MUST render the full-screen parts of C4 and C8 (boot and shut-down screens) and the desktop of C6 on its `screen` device form (640 × 400, the whole super hi-res screen, chrome `none`), and windows as before. |
| C3 | It MUST add colour tokens `gs-black`, `gs-dark-blue`, `gs-brown`, `gs-grey`, `gs-green`, `gs-blue`, `gs-orange`, `gs-light-grey`, `gs-red`, `gs-purple`, `gs-yellow`, `gs-pink`, `gs-light-green`, `gs-light-blue`, `gs-white` and `gs-mid-grey` for the 16 colours the Finder's Color menu offers, the same in both appearances, and tokens `logo-1` to `logo-6` for the six stripes of the rainbow Apple logo, top to bottom the Color menu's light green, yellow, orange, red, purple and blue, which titles the Apple menu and stands on the boot screen and in the About box, the logo's silhouette drawn as SVG in the pack's stylesheet and painted with the stripes (ADR-16.D1, D4). |
| C4 | A `BootScreen` MUST show the Apple IIgs boot display — the rainbow Apple logo of C3, the "Welcome to the IIGS" text, a progress indication — with a row of the loaded extensions' icons (`ExtensionIcon`) along the lower left. |
| C5 | A `Launcher` MUST show the Launcher of application disks without the Finder: a window listing the applications of the disk, with its menu bar and Launch and Quit buttons. |
| C6 | The `Desktop` MUST place the volume icons it holds without `.position(x:y:)` in a column down its right edge — `Disk525` (one per 5.25-inch drive, shown whether or not a disk is in it), `Disk35`, `RamDisk` and `HardDisk` — with the `TrashIcon` at the bottom right; file icons MAY be placed on the desktop with `.position(x:y:)`, and an `AliasIcon` MUST show its name in italics; any icon or folder MAY take a colour by `.iconColor(…)` naming a colour of C3 in camel case (`.red`, `.darkBlue`, `.lightGreen`, `.midGrey` …), which fills the icon. |
| C7 | Desk accessories MUST include `Calculator` (keypad window), `KeyboardNDA` (an on-screen keyboard) and `FindFile` (search field, Find button, results list), each in an NDA window; `ControlPanel` MUST show a list of control panel items (General, Monitor, Sound, Mouse, Keyboard, Clock, Printer, Slots, RAM) and the selected item's settings. |
| C8 | A `TeachWindow` MUST show the Teach text editor's document window with text in several fonts, sizes and styles, and `FontMenu`, `SizeMenu` and `StyleMenu` MUST draw Teach's Font, Size and Style menus for the menu bar; a `ShutDownScreen` MUST show the shut-down message with Restart and Shut Down buttons, and `AboutBox` the About the Finder box with its version and memory figures. |
| C9 | The pack MUST add at least `BootScreen`, `ExtensionIcon`, `Launcher`, `AboutBox`, `Disk525`, `Disk35`, `RamDisk`, `AliasIcon`, `Calculator`, `KeyboardNDA`, `FindFile`, `ControlPanelItem`, `TeachWindow`, `FontMenu`, `SizeMenu`, `StyleMenu` and `ShutDownScreen`, and the modifier `.iconColor(_:)`. |
| C10 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `gsos-desktop` of `shared/patterns/` with `"packs": ["gsos"]`, device `screen` and chrome `none` (R-WEB-004.C14), the Finder desktop with its volume column, coloured icons, an alias and the Control Panel. |
| C11 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `gsos-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C12 | In addition to C10's example, whose Finder desktop MUST also show a second open Finder window in list view (name, size, kind columns) over the first, the gallery MUST show these application mimics, each with `"packs": ["gsos"]`, device `screen` and chrome `none`: `gsos-word-processor` (a word-processor document window in the style of AppleWorks GS: menu bar, ruler with tab stops and a styled letter), `gsos-card-stack` (a card of a stack in the style of HyperCard IIgs: a full-screen card with fields, round-rect and icon buttons and the tools and navigation palettes) and `gsos-paint` (a paint program in the style of Deluxe Paint II: canvas, tool column and the 16-colour palette bar) (R-PACK-008.C10). |
| C13 | For the mimics of C12 the pack MUST add `Ruler` (a canvas drawing inch marks every 72 points with halves and eighths, on which the inch numbers and `TabStop` markers are placed with `.position(x:y:)`), `TabStop` (variants `left`, `center`, `right`, `decimal` and `margin`), `Palette` (a tear-off palette window with a narrow lined title bar, the close box and a small title) and `ToolButton` (a square tool cell holding an icon or a one-character glyph, inverted when selected), each with a declared sample. |
| C14 | On the `screen` device the frame's bezel MUST be drawn outside the screen, so that the screen keeps all 640 × 400 points of C2. |
| C15 | The pack's own examples MUST be, in gallery order, `gsos-desktop` (C10, C12: the Finder with the Apple menu and the menus File, Edit, Windows, View, Disk, Special, Colors and Extras of System 6.0.1), `gsos-running` (Teach running, its menus File, Edit, Font, Style and Size, its document inactive behind the Find File and Calculator desk accessories, the Calculator active and its keypad on a red body; the Finder's volumes, Trash and windows absent, since the Finder quits when an application starts), and the mimics of C12, each with `"packs": ["gsos"]`, device `screen`, chrome `none` and a title starting "GS/OS: ", every menu bar starting with the Apple menu; the tool cells and the card's navigation buttons draw the pack's own icons (C16) or a single character, the pack's `trademarks` notice names Apple, the Apple logo, Apple IIGS and GS/OS, and the pack's example-site page shows `gsos-desktop` and `gsos-running` (R-PACK-008.C10, C11). |
| C16 | The pack MUST declare its period (R-PACK-031): the sixteen colours of C3 in both appearances, every colour token of both appearances one of them (the dark one ink white on black, the desktop a dither of black and dark blue); its own 16 × 16 icons in the IIgs's pixel style — `appleLogo`, `application`, `document`, `folder`, `trash`, `printer`, `clock`, `calculator`, `disk`, `check`, the Control Panel's `general`, `monitor`, `sound`, `mouse`, `keyboard`, `slots` and `ram`, and the tools `pencil`, `spray`, `bucket`, `zoom`, `grid`, `undo`, `home`, `left`, `right`, `first`, `last`, `buttonTool` and `fieldTool` — which replace its former icon aliases, the core icons `doc`, `doc.text`, `folder`, `trash`, `printer`, `clock`, `number`, `gear`, `speaker`, `archivebox`, `externaldrive`, `checkmark`, `apple.logo`, `house`, `arrow.left`, `arrow.right`, `pencil`, `app`, `display`, `keyboard`, `memorychip`, `cube` and `square.grid.2x2` drawn through them and other icons as their words; pictures, a heat map's shades and a reaction's emoji dithered to the palette, charts in its series colours; and every shared example of `shared/patterns/` shown in GS/OS's own forms with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6): a segmented control as radio buttons, a switch as a check box crossed when on, a search field as a plain framed box, a toast as a message box with the alert's double frame in the middle of the screen, a stepper as two framed buttons, avatars, tags, calendar events, banners and message bubbles as framed boxes, a sticky note the Note Pad's yellow, a terminal without a window bar, and an icon-only button whose icon is written as its word as a button as wide as the word. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-022 — Atari ST GEM pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Atari ST GEM pack (F-3.C13, SRC-18#refs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.


**As built (#67).** The pack draws the ST's medium-resolution screen point for point: one pixel is one
point wide and two tall, so horizontal rules are 2px and vertical rules 1px, and the icons — 32 × 32 pixel
bitmaps written as the pack's glyphs (`drive`, `trash`, `folder`, `program`, `document`, `exclamation`,
`question`, `stop`, `check` and `atari-logo`, their white parts the class `gem-w`) — stand 64 points tall.
A drive is a file drawer with its letter (the `DriveIcon`'s first argument, `kind`) on the drawer. The light
tokens name only the four colours and the dark ones only black and white: the dark desktop is the `desktop`
/ `desktop-dither` pair drawn as a one-pixel checkerboard. Scroll arrows and the full box are small SVG
drawings in the stylesheet; the mover, the slider wells and the grey dither of disabled items are
`repeating-conic-gradient` tiles of 2 × 4 px. The pack's examples are the desktop (`gem-desktop`, also the
conformance case `gem-screen`), the desktop with an application running (`gem-running`, a word processor
in the style of 1st Word Plus with the Control Panel accessory over it: TOS ran one application at a time,
with desk accessories over it) and a BASIC editor in the style of GFA BASIC 3 (`gem-basic`). The Desk
menu's Desktop Info box (`DesktopInfo`) shows the Atari logo, drawn in the pack's own glyph, so the pack
carries a trademark notice. The shared examples needed no variant and no omission: the period rules reduce
them to the four colours, the pack's icons and its controls, and pictures are dithered to black and white.

**R-PACK-022.TC-1 — The gem pack, automated**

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

**R-PACK-022.TC-M1 — The gem pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside Atari ST GEM screenshots, for example the GEM pages of the GUI Gallery (toastytech.com/guis, its "Atari TOS 1.0" page: the desktop, folders in windows, the View menu, the trash alert, Set Preferences and the Desktop Info box), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `gem-desktop`, `gem-running` and the shared calendar, dashboard and admin console with the same screenshots, and confirm nothing appears that the ST in medium resolution could not show (C11, C12);
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `gem` MUST imitate the GEM Desktop of the Atari ST (TOS 1.0 to 1.04, 1985–1989) in medium resolution, with `framework` naming it, `version` "TOS 1.04", and the import modules `GEM`, `AtariST`, `TOS` and `GEMDesktop`, listed in the Retro group after `mac-classic` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 640 × 400 points (the 640 × 200 medium-resolution screen, each pixel one point wide and two tall), chrome `none`; the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with chrome `window`, drawn as a GEM title bar. |
| C3 | Its light tokens MUST use the ST's default medium-resolution palette: white `#FFFFFF`, green `#00E000` (the desktop), red `#E00000` and black `#000000`; its dark tokens MUST be the monochrome high-resolution look (black on white windows over a grey dither desktop), naming only black and white. |
| C4 | The desktop MUST be green, with the drive icons (floppy disks `A` and `B`, labelled "FLOPPY DISK") stacked down the left from the top and the trash can at the bottom left when they are not positioned, each icon a black-and-white 32 × 32 bitmap (one of the pack's glyphs) drawn 64 points tall, as a medium-resolution pixel is, with its label in a white box below; a drive is a file drawer with its letter on the drawer, and a selected icon is drawn inverted. |
| C5 | The menu bar MUST be white across the top with the titles Desk, File, View and Options; a menu MUST drop down when the pointer rests on its title (no click), as a white box with a black border and a one-point shadow, disabled items in a grey dither and separators a dimmed row of dashes. |
| C6 | A window MUST have a white title bar (the mover) filled with a dither pattern when the window is active, the close box at its left and the full box at its right, an info line under the title ("123456 bytes used in 12 items."), scroll arrows and dithered slider wells on the right and bottom, and the size box at the bottom right; an inactive window (`.inactive()`) MUST keep a plain white title bar without the close and full boxes, and empty scroll bars. |
| C7 | An alert MUST show one of the exclamation, question or stop icons, its title (the first argument) as the first line of its text beside the icon and its message under it, and up to three exit buttons, the default one with a thick border; the `ItemSelector` MUST show the GEM file selector: the title ITEM SELECTOR, Directory and Selection fields, the file list with its scroll bar, and OK and Cancel. |
| C8 | The pack MUST define at least `Desktop`, `DriveIcon`, `TrashIcon`, `FolderIcon`, `ProgramIcon`, `FileIcon`, `MenuBar`, `MenuTitle`, `MenuItem`, `MenuSeparator`, `Window`, `InfoLine`, `Alert`, `Dialog`, `ExitButton`, `DefaultButton`, `ItemSelector`, `ControlPanel` (the desk accessory with its colour sliders), `Slider` and `DesktopInfo` (the Desk menu's Desktop Info box). |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `gem-desktop` of `shared/patterns/` with `"packs": ["gem"]`, device `desktop` and chrome `none` (R-WEB-004.C14), the menu bar, drives A (selected) and B down the left, the trash can at the bottom left, and drive A's active window, its folders, programs and files under the info line, over drive B's inactive one. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `gem-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `gem-desktop`, the pack's desktop with running applications and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["gem"]`, device `desktop` and chrome `none`: `gem-running`, a word processor in the style of 1st Word Plus owning the menu bar (Desk, File, Edit, Block, Style, Layout), its letter in an inactive window over the green desktop and the Control Panel desk accessory active on top, and `gem-basic`, a BASIC editor in the style of GFA BASIC 3, its two rows of function-key boxes (the Atari logo first) above an indented program listing; the pack's example-site page MUST show `gem-desktop` and `gem-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette of C3 for each appearance, the core icons `trash`, `folder`, `doc`, `app`, `archivebox`, the exclamation, question and stop icons and `checkmark` drawn as its own glyphs, other icons as their words, and pictures dithered to black and white; every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6). |
| C13 | The pack MUST draw the Atari logo as its glyph `atari-logo` (ADR-16), shown by `DesktopInfo` and available to any icon, and declare the notice "Atari, the Atari logo and Atari ST are trademarks of Atari Interactive, Inc.; GEM is a trademark of Digital Research, Inc." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-023 — GEOS pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** GEOS pack (F-3.C13, SRC-18#refs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.


**As built (#68).** The pack draws the C64's 320 × 200 high-resolution screen with each pixel two points
square, so every rule is two points thick and the icons — 24 × 21 bitmaps written as the pack's glyphs
(`disk`, `printer`, `wastebasket`, `geowrite`, `geopaint`, `desktop`, `geos-boot`, `document`, `picture`,
`preferences`, `calculator`, `notepad`, the geoPaint tools and patterns, the arrows, `check` and
`commodore-logo`; their white parts the class `geos-w`) — stand 48 points wide. The screen is black on white,
the deskTop a checkerboard of one C64 pixel, and the C64's light blue border is a 20-point outline outside the
screen, kept light blue in dark, where the screen is inverted. An unpositioned `MenuBar`, `Clock`, `Notepad`,
`DriveIcon` (up to three) and `BorderArea` fall into their places on the `DeskTop`; a running application is an
`AppScreen`, white, with its `MenuBar` at the top left and its `DocumentTitle` at the top right. `IconButton`
keeps the base pack's first argument, the icon, so shared examples' picture buttons find the pack's glyphs (or
their words); GEOS's labelled icons take `label:`. The pack's examples are the deskTop (`geos-desktop`, also
the conformance case `geos-screen`), geoWrite with the Calculator desk accessory over it (`geos-running`: GEOS
ran one application at a time, with desk accessories over it) and geoPaint (`geos-paint`). The GEOS info box
(`GeosInfo`) and the GEOS system file's icon show the Commodore logo, drawn in the pack's own glyph, so the pack
carries a trademark notice. The shared examples needed no variant and no omission: the period rules reduce them
to black and white, the pack's icons and its controls, and pictures are dithered to black and white.

**R-PACK-023.TC-1 — The geos pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_geos.py` (`GeosPackTests`): `geos`'s `pack.json` has the
   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
   light and dark tokens of C3 (black, white and `#7869c4` only, the dark screen inverted and the border kept),
   and every element C8 names with its role; `DriveIcon("GEOS V2.0", kind: "A")` renders its letter, its name and
   the glyph `geos:disk`, `PrinterIcon()` "Commodore" and `geos:printer`, `WasteBasket()` "waste basket" and
   `geos:wastebasket`; the `Notepad` sample its disk's name, "K bytes used", a `NotepadPage` numbered 1 and eight
   files; the `DialogBox` sample YES and NO; the stylesheet holds the parts of C2 to C7; the pack is placed after
   `win1` and before `win2` (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-geos.spec.mjs` (test "TC-1: geos shows the GEOS 64 deskTop …") renders the
   pack's gallery examples and its element samples and asserts, through computed styles and element geometry:
   the screen's client size is 640 × 400 inside an outline of `rgb(120, 105, 196)` at least 16 points wide; the
   deskTop's background is a dither of black and white; the menu bar is a white, black-bordered box at the top
   left with geos, file, view, disk, select, page and options, ending before the clock at the top right; the
   notepad is centred under the menu bar, the drives down the right edge right of it, one below the other; the
   page holds eight files, its dog-eared corner at its lower left and its number 1; the border area runs along the
   bottom of the screen below the notepad, the printer right of its middle and the waste basket right of the
   printer at its right end; a `DialogBox` is white with a black border and an equal black shadow of at least 8
   points, its YES and NO buttons rounded with black borders; an open menu lies below its title, white with a
   black border, its items separated by dotted rules and the highlighted one black with white text; in dark the
   border stays light blue and the menu bar and page are black with white text (C2–C7).
4. The conformance case `geos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["geos"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_geos.py` (`GeosPackTests`): the pack's own examples are, in index order,
   `geos-desktop`, `geos-running` and `geos-paint`, each with `packs: ["geos"]`, device `desktop`, chrome `none`
   and a title starting "GEOS (C64): " (the mimics naming geoWrite and geoPaint), holding the parts C9 and C11
   name and rendering light and dark without a diagnostic; `geos-desktop` has eight files; they name no colour
   but black and white (`.ink` and `.paper` allowed); the period of C12 (both palettes, the mapped icons, text
   fallback, `dither-1bit`); the `commodore-logo` glyph, `GeosInfo` drawing it with "GEOS 64 Version 2.0" and
   "Berkeley Softworks", and the notice of C13; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `geos` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no
   longer counts `geos` pending; `TrademarkTests` finds `geos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-geos.spec.mjs` (test "TC-1: geos shows applications running …"): geoWrite's
   screen is white, its menu bar holds geos, file, edit, font and style, the document's title stands at the top
   right of the screen right of the menu bar, and the Calculator desk accessory lies under the menu bar inside
   the screen with a black drop shadow; geoPaint shows at least 14 tool buttons, 8 patterns and its title.
   `period.spec.mjs` checks `geos` light and dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).

**R-PACK-023.TC-M1 — The geos pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside GEOS 64 screenshots, for example the GEOS pages of the GUI Gallery (toastytech.com/guis, its "GEOS For the Commodore 64" pages: the deskTop and its menus, the notepad's pages, the info and preference boxes, geoPaint and geoWrite), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `geos-desktop`, `geos-running`, `geos-paint` and the shared calendar, chat, dashboard and admin console with the same screenshots, and confirm nothing appears that the C64's high-resolution screen could not show (C11, C12);
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `geos` MUST imitate GEOS on the Commodore 64 (GEOS 64 2.0, 1988, the deskTop), with `framework` naming it, `version` "GEOS 64 2.0", and the import modules `GEOS`, `GEOS64` and `deskTop`, listed in the Retro group after `win1` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 640 × 400 points showing the 320 × 200 screen (each C64 pixel two points square, every rule two points thick), chrome `none`, with the C64's border drawn as a 20-point outline outside the screen (R-DEV-001.C4); the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with chrome `window`, drawn as a striped GEOS title bar. |
| C3 | Its light tokens MUST be black `#000000` on white `#FFFFFF` for the screen, a 50 % dither of the two (the tokens `desktop` and `desktop-dither`, a checkerboard of one C64 pixel) for the deskTop, and the C64 light blue `#7869C4` (the token `c64-border`) for the border around the screen; its dark tokens MUST be the inverted screen (white on black), the border staying light blue; neither appearance's tokens name another colour. |
| C4 | The deskTop MUST show the horizontal menu bar in a box at the top left, as wide as its titles and separated by dotted rules (geos, file, view, disk, select, page, options), the date and time in a box at the top right, the disk notepad in the centre and the drive icons down the right edge, each with its drive letter (`kind`) and the disk's name below, the open disk's name inverted. |
| C5 | The disk notepad MUST be a page with a dog-eared lower-left corner for turning pages, the disk's name in a white box on its striped title bar with the close box at its right, the number of files and the bytes used and free on the line below, up to eight file icons per page in two rows of four with names below, and the page number (the `NotepadPage`'s first argument), closed by a double rule; the border area MUST run along the bottom of the screen below a rule, with the printer and the waste basket at its right. |
| C6 | A dialog box MUST be a white box with a black border and a solid black drop shadow of 16 points at its bottom right, 384 points wide, its message bold and its buttons (OK, CANCEL, YES, NO, OPEN, DISK) drawn as rounded boxes with bold labels, 96 × 32 points. |
| C7 | Menus MUST open below their title as boxes with a black border and items separated by dotted rules, the open title and the highlighted item (`.highlighted()`) inverted. |
| C8 | The pack MUST define at least `DeskTop`, `MenuBar`, `MenuTitle`, `MenuItem`, `Clock`, `Notepad`, `NotepadPage`, `FileIcon`, `DriveIcon`, `PrinterIcon`, `WasteBasket`, `BorderArea`, `DialogBox`, `IconButton` (a picture as its first argument, as the base pack's, or a rounded box with `label:`), `TextField`, `GeosInfo`, `DeskAccessory`, `AppScreen` (a running application's white screen, its `MenuBar` at the top left and its `DocumentTitle` at the top right), `DocumentTitle`, `Ruler` (geoWrite's), `GeoPaintToolbox` (the geoPaint tool palette) and `PatternPalette` (the geoPaint pattern palette); its icons MUST be 24 × 21 bitmaps among the pack's glyphs, drawn 48 points wide. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `geos-desktop` of `shared/patterns/` with `"packs": ["geos"]`, device `desktop` and chrome `none` (R-WEB-004.C14), the menu bar, the clock, the notepad of the disk GEOS V2.0 on page 1 with eight files (the GEOS system file, the deskTop, geoWrite selected, geoPaint, the preference manager, the Calculator and Note Pad desk accessories and a letter), drives A (open) and B, and the border area with the printer and the waste basket. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `geos-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `geos-desktop`, the pack's desktop with an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["geos"]`, device `desktop` and chrome `none`: `geos-running`, geoWrite owning the screen (geos, file, edit, options, page, font, style) with the ruler and a letter in two fonts and the Calculator desk accessory open over it, and `geos-paint`, geoPaint with its tool palette (the pencil chosen), a drawing in black and white, the current pattern and the pattern palette; the pack's example-site page MUST show `geos-desktop` and `geos-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette of C3 for each appearance, the core icons `trash`, `doc`, `app`, `archivebox`, `printer`, `pencil`, `square`, `circle`, `number`, `checkmark` and the chevrons and arrows drawn as its own glyphs, other icons as their words (a picture button growing to hold the word), and pictures dithered to black and white; every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6). |
| C13 | The pack MUST draw the Commodore logo as its glyph `commodore-logo` (ADR-16), shown by `GeosInfo` and on the GEOS system file's icon (`geos-boot`), and declare the notice "Commodore, the Commodore logo and Commodore 64 are trademarks of Commodore Corporation B.V.; GEOS is a trademark of Berkeley Softworks." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-024 — RISC OS pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** RISC OS pack (F-3.C13, SRC-18#refs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.


**As built (#69).** The pack draws mode 20, 640 × 512 pixels one point each, in the sixteen Wimp colours of
the RISC OS 3 desktop palette, read from screenshots of RISC OS 3: the work area and title bar colours the
requirement first named (`#FFFFC0`, `#99BBEE`) are not Wimp colours, and the scroll bars' wells are mid grey,
so the tokens are the palette's cream `#EEEEBB` and grey `#999999`. RISC OS 3 had one look, so the dark tokens
repeat the light ones. The icons — the discs (`floppy`, `harddisc`, `ramdisc`, `apps`), the `palette`, the
Filer's `directory`, `application` and file types (`file-text`, `file-obey`, `file-basic`, `file-sprite`,
`file-draw`, `file-data`), the applications (`edit`, `draw`, `paint`, `calc`, `alarm`, `help`, `configure`,
`printer`), the white `arrow-*`, the menu `tick`, Draw's nine tools and `acorn-logo` — are the pack's glyphs,
drawn in the Wimp colours; the window furniture is drawn in the stylesheet. An unpositioned `IconBar` falls to
the bottom of the `Desktop`; device icons (`DiscIcon`, `kind` "device") stay at its left and the first
application icon after them starts the right-hand group. A check icon that is on shows RISC OS 3's dark blue
star rather than a tick, as the screenshots do, and a switch is drawn as one. The pack's examples are the
desktop (`riscos-desktop`, also the conformance case `riscos-screen`), Edit, its menus and the Task Manager
(`riscos-running`) and Draw with its save box (`riscos-draw`). The Task Manager's icon is the Acorn logo,
drawn in the pack's own glyph, so the pack carries a trademark notice. The shared examples needed no variant
and no omission: the period rules reduce them to the sixteen colours, the pack's icons and its controls.

**As built (#213).** RISC OS has no badges; the shared `admin-console` puts one on its bell. The pack's border is square and its icon
fills the button, so a badge over the corner, as other packs draw it, covered the icon's edge (C14).

**The badge of a text button (#216).** C14's rule for a picture button also moved the badge of a button with a word: it stood
over the button's top edge. A badge now stands after the word or beside the picture, inside the button, which widens for it (C14).

**R-PACK-024.TC-1 — The riscos pack, automated**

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

**R-PACK-024.TC-M1 — The riscos pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside RISC OS 3 screenshots, for example the RISC OS pages of the GUI Gallery (toastytech.com/guis, its "RISC OS 3" page: the desktop and its Filer windows, the icon bar, Edit's menus and submenus, the !Configure screen dialogue, Paint and the windows' furniture), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `riscos-desktop`, `riscos-running`, `riscos-draw` and the shared calendar, chat, dashboard, admin console and product page with the same screenshots, and confirm nothing appears that the sixteen-colour desktop could not show (C11, C12);
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `riscos` MUST imitate the Acorn RISC OS 3.11 desktop (1992), with `framework` naming it, `version` "RISC OS 3.11", and the import modules `RISCOS`, `Acorn`, `Archimedes` and `Wimp`, listed in the Retro group after `nextstep` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 640 × 512 points showing the mode 20 screen (640 × 512 pixels, one point each), chrome `none`, with the monitor's bezel drawn as an outline outside the screen (R-DEV-001.C4); the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with chrome `window`, drawn as a RISC OS title bar. |
| C3 | Its light tokens MUST use the RISC OS 3 Wimp colours: work areas and the icon bar light grey `#DDDDDD` (the tokens `workarea` and `iconbar`), the title bar of the window with the input focus cream `#EEEEBB` (`title-focus`), other title bars and the window furniture light grey `#BBBBBB` (`title-bg`, `furniture`) with black outlines, scroll bar sliders light grey `#DDDDDD` (`slider`) in mid grey wells `#999999` (`well`), the desktop mid grey `#777777` (`desktop`), and the red caret `#DD0000` (`caret`); its dark tokens MUST repeat the light ones, as RISC OS 3 had one look, and neither appearance's tokens name a colour outside the sixteen Wimp colours. |
| C4 | The icon bar MUST run along the bottom of the screen in light grey below a black rule, 68 points tall when left unpositioned, holding the disc and filing system icons (`DiscIcon`, `kind` "device": for example `:0`, `HardDisc4`, `Apps`) at the left and the applications' icons (`IconBarIcon`) at the right, the Acorn logo (`TaskManagerIcon`, the Task Manager's icon) last. |
| C5 | A window MUST show, from the left of its 21-point title bar, the back icon and the close icon, the title centred between them and the toggle-size icon at the right; scroll bars 21 points wide on the right and bottom with arrows at both ends and a light grey slider in a mid grey well, and the adjust-size icon at the bottom right; `.focused()` MUST give it the cream title bar of the input focus, and `.variant("document")` a white work area. |
| C6 | Menus MUST pop up where they are placed (the pointer, for the middle mouse button) with their title in a light grey bar above the items, items in black on white, a separator as a dashed rule, a tick before a chosen item (`checked: true`), a white right-pointing arrow on items that open a submenu or a dialogue box (`.submenu()`, or an item holding items), and the highlighted item (`.highlighted()`) inverted; a closed menu is a menu button. |
| C7 | A `SaveBox` MUST show the save dialogue — its title "Save as:" in a cream title bar, the file's icon to drag, the writable name (its first argument) and an OK button — 250 points wide; buttons MUST be light grey boxes with black borders, the default action button with an extra black outline; option icons MUST be drawn as diamonds with a green centre when chosen, check icons (and switches) as small white squares starred in dark blue when on, bump icons as light blue boxes with white arrows, and a focused writable icon with a red caret. |
| C8 | The pack MUST define at least `Desktop`, `IconBar`, `IconBarIcon`, `DiscIcon`, `TaskManagerIcon`, `FilerWindow`, `FilerIcon`, `Window`, `Menu`, `MenuItem`, `SaveBox`, `Dialogue`, `ActionButton`, `DefaultActionButton`, `BumpIcon`, `OptionIcon`, `CheckIcon`, `WritableIcon`, `Slider`, `TaskManager` (the Task Manager's window: each task a `ProgressView` with its size and a red bar), `ErrorBox` and `Toolbox` (Draw's); its icons MUST be the pack's glyphs drawn in the Wimp colours, a Filer or icon bar icon 34 points tall above its name, a selected icon's name inverted. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `riscos-desktop` of `shared/patterns/` with `"packs": ["riscos"]`, device `desktop` and chrome `none` (R-WEB-004.C14), the hard disc's root directory (`ADFS::HardDisc4.$`) and the Apps directory (`Resources:$.Apps`, !Paint selected) in Filer windows, two icons pinned on the desktop, and the icon bar with `:0`, `HardDisc4` and `Apps`, !Help and the palette, and the Acorn. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `riscos-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `riscos-desktop`, the pack's desktop with applications running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["riscos"]`, device `desktop` and chrome `none`: `riscos-running`, Edit with a letter open and the input focus, the Task Manager's window, and Edit's menu popped up with its Display submenu, and `riscos-draw`, Draw with its toolbox (the rectangle tool in use), a drawing in the Wimp colours and the save box; the pack's example-site page MUST show `riscos-desktop` and `riscos-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the sixteen Wimp colours as its palette, the core icons for documents, folders, applications, discs, the printer, editing, painting, the palette, pictures, the calculator, the bell (without the red ringing marks of !Alarm's `alarm`), settings, help, the chevrons and arrows, minus and plus (a stepper's bump icons), the tick and the shapes drawn as its own glyphs, other icons as their words (a picture button growing to hold the word), and pictures dithered to the palette; every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6). |
| C13 | The pack MUST draw the Acorn logo as its glyph `acorn-logo` (ADR-16), shown by `TaskManagerIcon` at the right end of the icon bar, and declare the notice "Acorn, the Acorn logo and Archimedes are trademarks of Acorn Computers Ltd; RISC OS is a trademark of RISC OS Developments Ltd." (R-PACK-008.C11). |
| C14 | The badge of a button MUST stand beside its picture or after its word, inside the button's border, which widens for it, and MUST NOT cover any of the picture or the word. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-025 — BeOS pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** BeOS pack (F-3.C13, SRC-18#refs). As built (#70): the 1024 × 768 screen in 32-bit colour with
the blue desktop, the Deskbar at the top right with the real BeOS logo (Be on blue, OS on red) on its Be menu and
the tray with the clock below it, as the R5 Deskbar shows them; windows with the yellow tab of the focus; the
Tracker's list and icon views; the Interface Kit's controls; three examples (the desktop, NetPositive and
StyledEdit with the Be menu open, MediaPlayer with Pulse).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-025.TC-1 — The beos pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_beos.py` (`BeosPackTests`): `beos`'s `pack.json` has
   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (1024 × 768 for
   `desktop`, `wide`, `tablet` and `phone` with chrome `none`, 480 × 300 with chrome `window` for `window`), the
   light tokens of C3 (`desktop` `#336698`, `tab-focus` `#ffcb00`, `tab-bg` `#e8e8e8`, `panel` `#d8d8d8`,
   `selection` `#b8b8b8`, `mark` `#1b528c`, `navigation` `#0000e5`, `status-bar` `#3296ff`, `menu-bg` `#dbdbdb`,
   `menu-sel` `#989898`, the logo's `be-blue` `#0000b5` and `be-red` `#e70000`), the font `Swis721 BT` ending in
   `sans-serif`, dark tokens equal to the light ones, and every element C8 names with its role; the `Window` sample
   is focused; the `Deskbar` sample holds the Be menu, then the tray with the clock, then the items; the `BeMenu`
   sample is open with a divider, `data-kind="submenu"` and the folder glyph; the `TrackerWindow` sample has the
   headers Name, Size and Modified and a count; `BAlert` draws each of the four alert glyphs with its severity;
   `BButton(…).defaultButton()` renders `data-variant="default"`; the stylesheet holds the parts of C3 to C7; the
   pack is placed after `win95`, followed by `cde` and `macos9` in year order (R-PACK-012.C9) (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-beos.spec.mjs` (test "TC-1: beos shows the BeOS R5 desktop, the Deskbar and
   the yellow tab …", in a viewport 1600 wide) renders the pack's gallery examples and its element samples and
   asserts, through computed styles and element geometry: the screen's client size is 1024 × 768 inside an
   outline; the `Desktop` background is `rgb(51, 102, 152)`; the `Deskbar` is at the top right, at most 160 wide,
   the BeOS logo on top, the tray below it with the clock at its right, the Tracker's item below the tray; the
   desktop icons' names are white; every window's tab is narrower than the window at its top left above the
   frame, the close box at the tab's left and the zoom box (square) at its right, the focused tab
   `rgb(255, 203, 0)` and the others `rgb(232, 232, 232)`, a window's frame `rgb(216, 216, 216)` and a Tracker
   window's view white; the home window's headers are Name, Size and Modified with its count at the bottom left;
   a button is rounded on the panel grey, the default one outlined; a check box that is on shows
   `rgb(27, 82, 140)`, a chosen radio button's centre is that colour; a text control is white, a menu field grey
   with its down arrow; the scroll bar's knob carries three grip lines; the status bar is `rgb(50, 150, 255)`; the
   alert's strip differs from its panel with the icon at its left and the buttons at its bottom right; a list is
   white with its selection `rgb(184, 184, 184)`; the Be menu is `rgb(219, 219, 219)` with at least three items
   leading on, their arrows drawn, and the highlighted item `rgb(152, 152, 152)`; in dark the desktop and the
   focused tab keep their colours (C2–C7).
4. The conformance case `beos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["beos"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_beos.py` (`BeosPackTests`): the pack's own examples are, in index order,
   `beos-desktop`, `beos-running` and `beos-mediaplayer`, each with `packs: ["beos"]`, device `desktop`, chrome
   `none` and a title starting "BeOS R5: " (the mimics naming NetPositive and MediaPlayer), holding the parts C9 and
   C11 name and rendering light and dark without a diagnostic; each Deskbar lists the Be menu, the tray and then the
   Tracker; the period of C12 (`truecolor`, the mapped icons, no magnifier, text fallback, `photo`); the
   `beos-logo` glyph, `BeMenu` drawing it, and the notice of C13; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `beos` in its built and running packs (R-PACK-008.TC-2); `test_period.py` no longer
   counts `beos` pending; `TrademarkTests` finds `beos` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-beos.spec.mjs` (test "TC-1: beos shows applications running …"): NetPositive's
   window has the focus and the yellow tab, StyledEdit's tab is grey; the open Be menu lies left of the Deskbar on
   the menu grey; the Deskbar lists Tracker, NetPositive and StyledEdit; MediaPlayer's window is focused beside
   Pulse with at least two status bars, and the Deskbar lists MediaPlayer. `period.spec.mjs` checks `beos` light and
   dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).

**R-PACK-025.TC-M1 — The beos pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside BeOS R5 screenshots, for example the GUI Gallery's "BeOS 5.0 Personal Edition"
pages (toastytech.com/guis: the default desktop and the Deskbar, Tracker windows in the icon and list views, the Be
menu, NetPositive, MediaPlayer, the Screen, Backgrounds and Workspaces preferences, the Menu and Scroll Bar
preferences and DriveSetup), and confirm each part C4, C5, C6, C7 describes is recognisable; compare
`beos-desktop`, `beos-running`, `beos-mediaplayer` and the shared calendar, chat and dashboard with the same
screenshots (C11, C12); record any difference in the issue as a finding (fixed in the same issue, or a follow-up
bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `beos` MUST imitate BeOS R5 (2000) with the Tracker and the Deskbar, with `framework` naming it, `version` "BeOS R5", and the import modules `BeOS`, `BeAPI`, `InterfaceKit` and `Tracker`, listed in the Retro group after `win95` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 1024 × 768 points showing the whole screen, chrome `none`, with the monitor's bezel drawn as an outline outside the screen (R-DEV-001.C4); the devices `wide`, `tablet` and `phone` MUST be the same screen, and the device `window` MUST be 480 × 300 points with chrome `window`, drawn as the yellow tab over the desktop. |
| C3 | Its light tokens MUST use the BeOS defaults: the focused window's tab yellow `#FFCB00` (`tab-focus`), unfocused tabs light grey `#E8E8E8` (`tab-bg`), window panels and controls grey `#D8D8D8` (`panel`) with white (`bevel-light`) and dark grey (`bevel-dark` `#989898`) bevels, the desktop blue `#336698` (`desktop`), list selection a darker grey `#B8B8B8` (`selection`), menus light grey `#DBDBDB` (`menu-bg`) with the highlighted item `#989898` (`menu-sel`), the controls' blue-grey mark `#1B528C` (`mark`), the keyboard navigation blue `#0000E5` (`navigation`), status bars blue `#3296FF` (`status-bar`), and text black in a Swiss-style sans font (`Swis721 BT` with sans-serif fallbacks); its dark tokens MUST repeat the light ones, as BeOS R5 had one look. |
| C4 | A window's title MUST sit in a tab only as wide as the title plus its boxes, at the top left of the window above its grey frame: the close box at the tab's left, the zoom box at its right, the tab yellow when the window has the focus (`.focused()`) and light grey otherwise; `.variant("document")` MUST give the window a white text area with a vertical scroll bar, and a window's `MenuBar` of `MenuTitle`s MUST span the top of its frame. |
| C5 | The Deskbar MUST sit at the top right of the screen when left unpositioned, above the windows: the Be menu (`BeMenu`, the BeOS logo, "Be" on blue and "OS" on red) on top, the replicant tray (`DeskbarTray`) with its icons and the clock (`DeskbarClock`) below it, then one `DeskbarItem` per running application; the Be menu, open, MUST drop its items to the left of the Deskbar, level with the logo. |
| C6 | Controls MUST be drawn with the BeOS 3-D bevels: buttons rounded at their corners with the default button (`.defaultButton()`) outlined in a darker frame, check boxes crossed and radio buttons centred with the blue-grey mark, scroll bars with arrows at both ends and a knob carrying three grip lines, pop-up menu fields with a down arrow, text controls white and sunken with their label at the left, sliders a sunken bar with a bevelled knob, and status bars filled in blue below their label and text. |
| C7 | Tracker windows MUST show their files in the list view with the column headers Name, Size and Modified (a `Table`), or as `TrackerIcon`s, with their count of items (`subtitle:`) at the bottom left beside the horizontal scroll bar and a vertical scroll bar down the right; `BAlert` MUST show the info, idea, warning or stop icon (`alert-info`, `alert-idea`, `alert-warning`, `alert-stop`) at the left on a darker strip, with its buttons at the bottom right. |
| C8 | The pack MUST define at least `Desktop`, `Deskbar`, `DeskbarItem`, `DeskbarTray`, `DeskbarClock`, `BeMenu`, `Window` (with the tab), `TrackerWindow`, `TrackerIcon`, `DesktopIcon`, `MenuBar`, `MenuTitle`, `BButton`, `BCheckBox`, `BRadioButton`, `BTextControl`, `BMenuField`, `BSlider`, `BStatusBar`, `BAlert`, `BTabView`, `BListView`, `BOutlineListView`, `BScrollBar`, `BColorControl`, `BBox` and `Workspaces`; its icons MUST be the pack's glyphs in BeOS's full colours with black outlines, a desktop or Tracker icon 32 points tall above its name, a desktop icon's name white. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `beos-desktop` of `shared/patterns/` with `"packs": ["beos"]`, device `desktop` and chrome `none` (R-WEB-004.C14): the boot volume, home, two bookmarks and the Trash on the desktop, the home folder in a Tracker window's list view with the focus, the Applications folder in the icon view, and the Deskbar with the Be menu, the tray with the clock, and the Tracker. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `beos-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `beos-desktop`, the pack's desktop with applications running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["beos"]`, device `desktop` and chrome `none`: `beos-running`, NetPositive with a web page and the focus, StyledEdit with a document behind it and the Be menu open, the Deskbar listing the three applications, and `beos-mediaplayer`, MediaPlayer playing a clip with its position slider and transport buttons beside the Pulse processor monitor; the pack's example-site page MUST show `beos-desktop` and `beos-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): `"truecolor"` as its palette, the core icons for documents, folders, applications, volumes, the Trash, home, the web, mail, settings, the alerts, people, the terminal, editing, media, the clock, books, the chevrons and arrows, minus and plus, and the check mark drawn as its own glyphs, no magnifier (a search field is a plain text control), other icons as their words, and pictures shown as they are (`photo`); every shared example of `shared/patterns/` MUST be shown in the pack's own forms, with no variant or omission (R-PACK-031.C6). |
| C13 | The pack MUST draw the BeOS logo as its glyph `beos-logo` (ADR-16), shown by `BeMenu` at the top of the Deskbar, and declare the notice "Be, BeOS and the BeOS logo are trademarks of ACCESS Co., Ltd." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-026 — Apple Newton pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Apple Newton pack (F-3.C14, SRC-18#mobile). As built (#71): the MessagePad 2100's upright 320 × 480 greyscale screen in its case, ink on the grey-green LCD and the backlit screen in dark; the button bar along the bottom; the Extras drawer, the Notepad with dated notes, typed text and ink, Dates, slips with the close box, pickers after a diamond and the keyboard slip; the Newton light-bulb logo on the About slip; three examples (the Extras drawer, the Notepad with the keyboard, Dates with a meeting slip), and six shared examples a 1997 handheld could not show left out.

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-026.TC-1 — The newton pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_newton.py` (`NewtonPackTests`): `newton`'s `pack.json`
   has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 480
   for `phone`, 480 × 320 for `tablet`, `desktop` and `wide`, chrome `none`), the light tokens of C3 (`paper`
   and `bg` `#c8ccbe`, `ink` and `fg` `#1a1a1a`, `lcd-1` to `lcd-4`, `case` `#1a1a1a`), the font `Espy Sans`
   ending in `sans-serif`, the dark tokens of C3, and every element C8 names with its role; the `ButtonBar`
   sample holds the six named items with their glyphs, then the keyboard button, then the clock; the `Notepad`
   sample holds the folder tab "Unfiled Notes", then notes under `NoteRule` "11/23" with `Ink`, then the status
   bar; the `Slip` sample is a dialog with its title, `CloseBox()` renders `data-variant="close"`; the `Picker`
   sample is open with the chosen item selected; `Keyboard()` draws at least 40 keys among them q, p, a, l, z,
   m, return, shift, space and del; the stylesheet holds the parts of C3 to C7; the pack is placed
   in the Retro Mobile group right after `psion` (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-newton.spec.mjs` (test "TC-1: newton shows the MessagePad's screen, the button
   bar, the Extras drawer and its slips …") renders the pack's gallery examples and its element samples and
   asserts, through computed styles and element geometry: the screen's client size is 320 × 480 inside an
   outline; the `MessagePad` background is `rgb(200, 204, 190)` with ink `rgb(26, 26, 26)`; the button bar is
   at the bottom across the screen with the six items in order, each icon above its name, the keyboard and the
   clock at its right; the Extras drawer fills the screen above it, the folder tab at the top right, at least
   twelve icons three in a row, each above its name, the status bar at its bottom with the close box at the
   right; a slip has a border of at least 3 points and rounded corners, its close box square and absolutely
   placed at its bottom right; the close box is round; the picker's diamond is drawn, its list framed, the
   chosen item's check drawn and the others' not; a button is rounded with a one-point border, a check box
   square, a radio button round, an input line transparent; in dark the screen is `rgb(31, 58, 51)` with ink
   `rgb(216, 238, 228)` (C2–C7).
4. The conformance case `newton-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["newton"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_newton.py` (`NewtonPackTests`): the pack's own examples are, in index order,
   `newton-desktop`, `newton-running` and `newton-dates`, each with `packs: ["newton"]`, device `phone`, chrome
   `none` and a title starting "Newton OS 2.1: " (the mimics naming the Notepad and Dates), holding the parts C9
   and C11 name and rendering light and dark without a diagnostic; each ends in the button bar's six items; the
   omitted shared examples of C12; the period of C12 (the palettes, the mapped icons, no magnifier, text
   fallback, `dither-1bit`); the `newton-logo` glyph, `NewtonInfo` drawing it, and the notice of C13; the
   example-site page holds both examples' bodies. `SystemExamplesTests` lists `newton` in its built and running
   packs (R-PACK-008.TC-2); `test_period.py` no longer counts `newton` pending; `TrademarkTests` finds `newton`
   drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-newton.spec.mjs` (test "TC-1: newton shows applications running …"): the
   Notepad fills the 320 × 480 screen above the button bar with the folder tab at the top right, at least two
   note rules the first "11/23", ink in another font than the typed text, the keyboard slip's at least 40
   framed keys above the button bar; Dates' header at the top and its slip's border at least 3 points.
   `period.spec.mjs` checks `newton` light and dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).

**R-PACK-026.TC-M1 — The newton pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside Newton OS 2.1 screenshots on the MessagePad 2000/2100 (the Extras drawer, the
Notepad with ink and the keyboard, Dates' day view and a meeting slip, the button bar, pickers and the About
slip), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `newton-desktop`,
`newton-running`, `newton-dates` and the shared sign-in, settings and calendar with the same screenshots (C11,
C12); record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `newton` MUST imitate Newton OS 2.1 on the MessagePad 2000/2100 (1997), with `framework` naming it, `version` "Newton OS 2.1", and the import modules `Newton`, `NewtonOS` and `NewtonScript`, in the Retro Mobile group after `psion` (R-PACK-008.C9, R-PACK-012.C10, R-PACK-051.C1). |
| C2 | Its default device MUST be `phone` at 320 × 480 points showing the whole upright screen, chrome `none`, with the MessagePad's case drawn as an outline outside the screen (R-DEV-001.C4), so that the generator files it under Mobile; the devices `tablet`, `desktop` and `wide` MUST be the same screen on its side, 480 × 320 points, chrome `none`. |
| C3 | Its light tokens MUST use the MessagePad's greyscale LCD: background and `paper` `#C8CCBE` (the grey-green screen), `ink` `#1A1A1A`, and the four greys between them `lcd-1` `#A5A89D`, `lcd-2` `#82857C`, `lcd-3` `#60615C` and `lcd-4` `#3D3E3B`; its dark tokens MUST show the backlit screen: `paper` `#1F3A33` (dark blue-green), `ink` `#D8EEE4` and the greys `#445E56`, `#69827A`, `#8EA69D` and `#B3CAC1`; the case (`case`) MUST be `#1A1A1A` in both; text MUST be set in the Newton system font (`Espy Sans` with sans-serif fallbacks), and `Ink` in a pen-like hand (`font-ink`). |
| C4 | The screen (`MessagePad`) MUST end in the button bar (`ButtonBar`) along the bottom: the `ButtonBarItem`s Names, Dates, Extras, Undo, Find and Assist, each an icon above its name, then the keyboard button (`KeyboardButton`) and the clock (`ButtonBarClock`) at the right; an unpositioned application MUST fill the screen above it, and slips and the `Keyboard` MUST float over it with `.position(x:y:)`. |
| C5 | The Notepad MUST show a lined note page whose notes (`Note`) are separated by a bar (`NoteRule`) carrying the date at its left ("11/23"), text in the Newton system font and, through `Ink`, handwriting-like ink; a folder tab (`FolderTab`, "Unfiled Notes") MUST sit at the top right over a rule across the screen; an application's `StatusBar` MUST run along its bottom with the clock at the left, its buttons and pickers, and the action and filing buttons and the close box at the right. |
| C6 | A slip (`Slip`, a dialog) MUST be a floating box with a three-point black border with rounded corners and a close box (an X in a circle) at its bottom right; `CloseBox` MUST draw the same X in a circle; a picker MUST be a label preceded by a diamond with its choice after it, opening a list in a one-point border with a check mark on the chosen item. |
| C7 | Buttons (`TextButton`) MUST be rounded rectangles with a one-point border, check boxes squares and radio buttons circles, an input line (`InputLine`) its bold label before a dotted line, and the Extras drawer (`ExtrasDrawer`) a grid of application icons (`AppIcon`) in rows of four with their names, under a folder tab, with its status bar at the bottom; `DateHeader` MUST show Dates' day in bold between the arrows to the previous and next day, and `Keyboard` the typewriter keyboard's keys in five rows in a slip. |
| C8 | The pack MUST define at least `MessagePad`, `Notepad`, `Note`, `NoteRule`, `Ink`, `ButtonBar`, `ButtonBarItem`, `KeyboardButton`, `ButtonBarClock`, `ExtrasDrawer`, `AppIcon`, `FolderTab`, `Slip`, `CloseBox`, `Picker`, `TextButton`, `CheckBox`, `RadioButton`, `InputLine`, `Keyboard`, `StatusBar`, `DateHeader` and `NewtonInfo`; its icons MUST be the pack's glyphs drawn in ink, an `AppIcon` 32 points tall above its name. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `newton-desktop` of `shared/patterns/` with `"packs": ["newton"]`, device `phone` and chrome `none` (R-WEB-004.C14): the Extras drawer open under the folder tab "Unfiled Icons" with eighteen applications, its status bar with the clock, Edit, Info and the close box, and the button bar. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `newton-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `newton-desktop`, the home screen with an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["newton"]`, device `phone` and chrome `none`: `newton-running`, the Notepad full screen above the button bar with three dated notes in typed text and ink and the keyboard slip open, and `newton-dates`, Dates with a day's meetings under its `DateHeader` and the meeting slip open over it (input lines, the Repeat picker, radio buttons and the alarm); the pack's example-site page (`packs/newton.md`, in the Mobile section) MUST show `newton-desktop` and `newton-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette of the LCD's six tones in light (`#1A1A1A`, `#3D3E3B`, `#60615C`, `#82857C`, `#A5A89D`, `#C8CCBE`) and of the backlit screen and the case in dark (`#1A1A1A`, `#1F3A33`, `#445E56`, `#69827A`, `#8EA69D`, `#B3CAC1`, `#D8EEE4`), the core icons for notes, folders, people, the calendar, the clock, undo, settings, mail, the In and Out Boxes, information, help, the keyboard, the telephone, the globe, applications, the calculator, the light bulb, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain input line), other icons as their words, and pictures dithered to ink and screen (`dither-1bit`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table` and `chat` MUST omit the pack (R-PACK-031.C6), as a 1997 handheld had no faithful form of them, and the others MUST be shown in the pack's own forms. |
| C13 | The pack MUST draw the Newton logo, the light bulb of the Newton OS 2 era, as its glyph `newton-logo` (ADR-16), shown by `NewtonInfo`, the About slip of the Extras drawer, and declare the notice "Apple, Newton, the Newton logo and MessagePad are trademarks of Apple Inc." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-027 — Palm OS pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Palm OS pack (F-3.C14, SRC-18#mobile).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-027.TC-1 — The palm pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_palm.py` (`PalmPackTests`): `palm`'s `pack.json` has
   the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 440
   for every form, chrome `none`), the light tokens of C3 (`paper` and `bg` `#b8c4a8`, `ink` and `fg` `#101010`,
   `lcd-1`, `lcd-2`, `case` `#a4a6a4`, `silk`, `silk-ink`), a font ending in `sans-serif`, the dark tokens of C3,
   and every element C8 names with its role; the `FormTitle` sample holds its title and a pop-up
   `CategoryTrigger`; `PopupTrigger`, `SelectorTrigger` and `PushButton` render their variants `popup`,
   `selector` and `push`, the `PushButtonGroup` sample three push buttons one selected; the `MenuBar` sample has
   one open menu and the shortcut "N"; the `Alert` sample is an alert titled "Delete Memo" with the
   `alert-confirm` glyph; the `PalmScreen` sample holds the Launcher before the silkscreen, the battery gauge
   and the application glyphs; `Keyboard()` draws at least 40 keys among them q, p, a, l, z, m, tab, cap, shift
   and space; the stylesheet holds the parts of C3 to C7; the pack is placed after `newton` in the Retro Mobile group
   (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-palm.spec.mjs` (test "TC-1: palm shows the Palm V's screen, the form title
   tab, the Launcher and the silkscreen …") renders the pack's gallery examples and its element samples and
   asserts, through computed styles and element geometry: the face's client size is 320 × 440 inside an
   outline; the `PalmScreen` background is `rgb(184, 196, 168)` with ink `rgb(16, 16, 16)`; the Launcher is
   320 points tall at the top and the silkscreen 120 points below it, its print `rgb(72, 76, 67)` through a
   mask; the title tab is black with white bold text, its top right corner rounded, at the left of a rule
   drawn across the title; the category trigger at the right, its triangle drawn, the battery gauge between
   the tab and the trigger; at least ten icons four to a row, each above its name; a button rounded with a
   two-point (one-pixel) frame; push buttons adjacent, only the selected one inverted; a pop-up trigger
   unframed with its triangle; a selector trigger dotted; a field dotted underneath; a check box square; an
   alert framed, its title bar black across its width, its icon at the left; a scroll bar upright; in dark the
   screen is `rgb(16, 16, 16)` with ink `rgb(184, 196, 168)` and the silkscreen unchanged (C2–C7).
4. The conformance case `palm-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C10).
5. The gallery example for the pack is listed in `shared/patterns/index.json` with `packs: ["palm"]`
   and renders in the Examples tab without a diagnostic (C9).
6. `python/tests/test_retro_palm.py` (`PalmPackTests`): the pack's own examples are, in index order,
   `palm-desktop`, `palm-running` and `palm-datebook`, each with `packs: ["palm"]`, device `phone`, chrome
   `none` and a title starting "Palm OS 3.5: " (the mimics naming Memo Pad and Date Book), holding the parts C9
   and C11 name and rendering light and dark without a diagnostic; each has one silkscreen after its form's
   title; the omitted shared examples of C12; the period of C12 (the palette, the mapped icons, no magnifier,
   text fallback, `dither-1bit`); the `palm-logo` and `hotsync` glyphs, `PalmInfo` drawing the logo, and the
   notice of C13; the example-site page holds both examples' bodies. `SystemExamplesTests` lists `palm` in its
   built and running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `palm` pending;
   `TrademarkTests` finds `palm` drawing a logo (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-palm.spec.mjs` (test "TC-1: palm shows applications running …"): Memo Pad
   fills the 320 × 320 screen; the menu bar sits at the top left of the screen, the open title inverted, the
   menu below the bar with the shortcut at its right; the memo's lines drawn by a gradient, the scroll bar
   upright, the buttons at the bottom of the form; Date Book holds at least sixteen table cells, a selected
   push button inverted and its buttons at the bottom. `period.spec.mjs` checks `palm` light and dark like
   every pack with a period (R-PACK-031.TC-1) (C11, C12).

**R-PACK-027.TC-M1 — The palm pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside Palm OS 3.5 screenshots on the Palm V and the Palm OS emulator (POSE) skins
(the Launcher, Memo Pad with its menu, Date Book's day view, an alert, the keyboard and the silkscreen), and
confirm each part C4, C5, C6, C7 describes is recognisable; compare `palm-desktop`, `palm-running`,
`palm-datebook` and the shared sign-in, settings and wizard with the same screenshots (C11, C12); record any
difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `palm` MUST imitate Palm OS 3.5 on the Palm V (1999, 160 × 160 greyscale), with `framework` naming it, `version` "Palm OS 3.5", and the import modules `PalmOS`, `Palm` and `PalmPilot`, listed in the Retro Mobile group after `newton` (R-PACK-008.C9, R-PACK-012.C10). |
| C2 | Its default device MUST be `phone` at 320 × 440 points showing the whole face: the 160 × 160 screen at two points per pixel (320 × 320) above the 120-point silkscreen, chrome `none`, with the Palm V's case drawn as an outline outside the face (R-DEV-001.C4); the devices `tablet`, `desktop` and `wide` MUST be the same face. |
| C3 | Its light tokens MUST use the Palm V screen: background and `paper` `#B8C4A8` (grey-green LCD), `ink` `#101010`, and the two greys between them `lcd-1` `#808875` and `lcd-2` `#484C43`; its dark tokens MUST show the backlit screen, the inverted look of the Palm V backlight: `paper` `#101010`, `ink` `#B8C4A8`, `lcd-1` `#484C43` and `lcd-2` `#808875`; in both, the case (`case`) MUST be `#A4A6A4`, the silkscreen (`silk`) `#B8C4A8` and its print (`silk-ink`) `#484C43`, and text MUST be set in a sans-serif font standing for the Palm system font, 16 points on a 22-point line. |
| C4 | A form (`Form`) MUST start with its title (`FormTitle`): the title in white bold in a black-filled tab with rounded top corners at the top left, a black rule continuing across the rest of the top, and the title's other children (a `CategoryTrigger`, the `BatteryGauge`, `PushButton`s) at the right above the rule; the form's content follows below. |
| C5 | The silkscreen area (`SilkscreenArea`, below the screen of the `PalmScreen`) MUST show the Applications, Menu, Calc and Find icons at its corners and the Graffiti writing area with its letter and number halves, drawn as printed in dark grey (`silk-ink`) on the silkscreen; it MUST keep its look in the dark appearance, as the backlight lights only the screen. |
| C6 | Buttons MUST be rounded rectangles with a one-pixel frame, push buttons (`PushButton`, in a `PushButtonGroup`) adjacent square boxes with the selected one inverted, pop-up triggers (`PopupTrigger`, `CategoryTrigger`) a down triangle followed by the choice, without a frame, selector triggers (`SelectorTrigger`) dotted grey boxes, and fields (`Field`) written on a dotted grey line, a multi-line field on a dotted line under every row; menus MUST drop from the top over the title as a framed menu bar (`MenuBar`) of `MenuTitle`s, one open with its title inverted, its `MenuItem`s each with its command stroke and letter at the right; a scroll bar (`ScrollBar`) MUST stand upright, a grey track with the up and down arrows at its ends and a black car; an `Alert` MUST be a modal form at the bottom of the screen with its title centred in a black bar across its top, its icon at the left of the message and its buttons along the bottom. |
| C7 | The Launcher MUST show application icons (`AppIcon`, 44 points) in a grid of four columns with names below, the category pop-up ("All") at the top right and the battery gauge in the title beside the time. |
| C8 | The pack MUST define at least `PalmScreen`, `Form`, `FormTitle`, `Launcher`, `AppIcon`, `CategoryTrigger`, `BatteryGauge`, `Button`, `PushButton`, `PushButtonGroup`, `CheckBox`, `PopupTrigger`, `SelectorTrigger`, `Field`, `List`, `Table`, `ScrollBar`, `Alert`, `MenuBar`, `MenuTitle`, `MenuItem`, `SilkscreenArea`, `Keyboard` and `PalmInfo`; its icons MUST be the pack's glyphs drawn in ink. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `palm-desktop` of `shared/patterns/` with `"packs": ["palm"]`, device `phone` and chrome `none` (R-WEB-004.C14): the Applications launcher showing All, the time "10:42 am" in the title tab with the battery gauge and the category trigger, eleven applications in rows of four, and the silkscreen. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `palm-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `palm-desktop`, an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["palm"]`, device `phone` and chrome `none`: `palm-running`, Memo Pad full screen above the silkscreen with a memo on its dotted lines beside the scroll bar, Done and Details..., and the menu bar dropped over the title with the Record menu open, and `palm-datebook`, Date Book's day view with the week's push buttons in the title, the day's hours in a table and the Day, Week, Month and Agenda view buttons beside New, Details... and Go to; the pack's example-site page (`packs/palm.md`, in the Mobile section) MUST show `palm-desktop` and `palm-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette of the four greys and the case in both appearances (`#101010`, `#484C43`, `#808875`, `#B8C4A8`, `#A4A6A4`), the core icons for documents and notes, people, the calendar and clock, checklists, mail, settings, locks and keys, the calculator, money, synchronising, home and applications, the menu, the alert icons, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain field), other icons as their words, and pictures dithered to ink and screen (`dither-1bit`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` MUST omit the pack (R-PACK-031.C6), as a 160-point-wide handheld screen had no faithful form of them, and the others MUST be shown in the pack's own forms. |
| C13 | The pack MUST draw the Palm logo as its glyph `palm-logo` (ADR-16), shown by `PalmInfo`, the Palm OS splash with the version and the copyright, and the HotSync logo as its glyph `hotsync`, and declare the notice "Palm OS, Graffiti and HotSync are trademarks of ACCESS Co., Ltd.; Palm, Palm V and the Palm logo are trademarks of TCL Corporation." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-028 — Windows CE (Pocket PC) pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Windows CE (Pocket PC) pack (F-3.C14, SRC-18#mobile).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-028.TC-1 — The wince pack, automated**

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

**R-PACK-028.TC-M1 — The wince pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside Pocket PC 2002 screenshots and the Pocket PC 2002 emulator of eMbedded Visual
Tools (the Today screen, the Start menu, Pocket Word with the input panel, Calendar's day view, a reminder, a
message box and a tabbed settings page), and confirm each part C4, C5, C6, C7 describes is recognisable; compare
`wince-desktop`, `wince-running`, `wince-calendar` and the shared sign-in, settings and wizard with the same
screenshots (C11, C12); record any difference in the issue as a finding (fixed in the same issue, or a
follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `wince` MUST imitate Pocket PC 2002 on Windows CE 3.0 (2001, 240 × 320 colour), with `framework` naming it, `version` "Pocket PC 2002", and the import modules `WindowsCE`, `PocketPC`, `WinCE` and `WindowsMobile`, listed in the Retro Mobile group after `palm` (R-PACK-008.C9, R-PACK-012.C10). |
| C2 | Its default device MUST be `phone` at 480 × 640 points showing the whole screen: the 240 × 320 screen at two points per pixel, chrome `none`, with the device's case (`case` `#2E3138`) drawn as an outline outside the screen (R-DEV-001.C4); the devices `tablet`, `desktop` and `wide` MUST be the same screen. |
| C3 | Its light tokens MUST use the Pocket PC 2002 default theme: the navigation bar a dark blue gradient from `nav-1` `#0A246A` to `nav-2` `#3A6EA5` with white text (`nav-fg`), the command bar light grey (`cmd-bg` `#D6D3CE`), content white (`bg`), the selection `sel` `#0A246A` with white text (`on-sel`), button faces `face` `#D6D3CE` with the `shadow` `#808080`, and text set in `Tahoma` with sans-serif fallbacks, 22 points on a 28-point line; its dark tokens MUST repeat the light ones, as Pocket PC 2002 had no dark theme. |
| C4 | The navigation bar (`NavigationBar`, 52 points tall) MUST run across the top: the Windows flag (the glyph `windows-logo`) and the title in white bold at its left, then its children at its right: the connectivity and speaker icons, the time and, for dialogs and settings, the `OkButton`, "ok" in white in a circle (with `kind: "close"` the X). |
| C5 | The Start menu (`StartMenu`) MUST drop from the Start flag, below the navigation bar at the left, as a white framed list: the `RecentPrograms` row of recently used program icons first, the program names with their icons, and Programs, Settings, Find and Help below a separator. |
| C6 | The Today screen (`TodayScreen`) MUST show, on white, the date row (`TodayItem` with `kind: "date"`, the Windows flag as its icon) and the owner's row, then the Calendar, Inbox and Tasks summary rows, each a `TodayItem` with its icon at the left of its text and a rule below it. |
| C7 | The command bar (`CommandBar`, 52 points tall) MUST run along the bottom with New and its up arrow (`NewMenu`) at its left, the menu names (`CommandBarMenu`, opening upwards with its name inverted), the program's buttons (`CommandBarButton`, sunken when selected) and the input-panel button (`InputPanelButton`, the keyboard and its up arrow) at its right; in a font wider than Tahoma the 8 points beside New and the menu names MUST give way before a button is cut; the input panel (`InputPanel`) MUST stand above the command bar, 160 points tall, its 60 keys in five rows; tabbed forms (`TabControl`) MUST show their tabs at the bottom of the form, above the command bar, the selected tab white and joined to its page, the others grey. |
| C8 | The pack MUST define at least `PocketPC` (the screen: the navigation bar, the program or the Today screen, the input panel and the command bar), `NavigationBar`, `OkButton`, `StartMenu`, `RecentPrograms`, `TodayScreen`, `TodayItem`, `CommandBar`, `CommandBarMenu`, `NewMenu`, `CommandBarButton`, `InputPanelButton`, `InputPanel`, `TabControl`, `ListView`, `TreeView`, `MessageBox` (a framed box, its title in a blue bar, the icon at the left of the message), `Notification` (a white bubble below the navigation bar pointing up at it), `Button` (a word on grey in a one-pixel black frame, in a `VStack` or a card no wider than it, a longer text ending in an ellipsis), `CheckBox`, `RadioButton`, `Edit` (white in a one-pixel black frame; `.variant("document")` a program's borderless document area), `ComboBox` and `DateTimePicker` (the arrow button at the right), `ScrollBar` (upright, the arrow buttons at its ends) and `DayStrip` (Calendar's date and week letters); its icons MUST be the pack's own full-colour glyphs. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern `wince-desktop` of `shared/patterns/` with `"packs": ["wince"]`, device `phone` and chrome `none` (R-WEB-004.C14): the Today screen with the date, the owner, the next appointment, the unread messages and the tasks, the Start menu dropped from the flag with six recent program icons, nine programs and Programs, Settings, Find and Help, and the command bar with New and the input-panel button. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `wince-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `wince-desktop`, an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["wince"]`, device `phone` and chrome `none`: `wince-running`, Pocket Word full screen under the navigation bar with a letter in its borderless document area, the input panel up and the command bar with the Edit, Format and Tools menus, its buttons and the input-panel button pressed, and `wince-calendar`, Calendar's day view with the day strip under the navigation bar, the hours in a table, a reminder `Notification` below the bar and the Agenda, Day, Week and Month buttons in the command bar; the pack's example-site page (`packs/wince.md`, in the Mobile section) MUST show `wince-desktop` and `wince-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette `truecolor` (the 16-bit colour screen), the core icons for documents and notes, people, the calendar, clocks and alarms, checklists, mail, settings, the web, folders, programs, media, messaging, pictures, the calculator, synchronising, text formatting, the keyboard, the alert icons, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain edit box), other icons as their words, and photographs shown (`photo`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` MUST omit the pack (R-PACK-031.C6), as a 240-pixel-wide handheld screen had no faithful form of them, and the others MUST be shown in the pack's own controls. |
| C13 | The pack MUST draw the Windows flag as its glyph `windows-logo` (ADR-16), shown by the `NavigationBar` as its Start flag, and declare the notice "Microsoft, Windows, Windows CE, Pocket PC, ActiveSync, Outlook and the Windows logo are trademarks of the Microsoft group of companies." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-029 — BlackBerry pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** BlackBerry pack (F-3.C14, SRC-18#mobile).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**R-PACK-029.TC-1 — The blackberry pack, automated**

New tests, written by the issue that builds the pack:

1. `python/tests/test_retro_blackberry.py` (`BlackberryPackTests`): `blackberry`'s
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
   C3 to C7; the pack is placed after `wince`, last in the Retro Mobile group (C1–C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in
   its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-blackberry.spec.mjs` (test "TC-1: blackberry shows the Home screen, the banner,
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
6. `python/tests/test_retro_blackberry.py` (`BlackberryPackTests`): the pack's own examples are, in index order,
   `blackberry-desktop`, `blackberry-running`, `blackberry-messenger` and `blackberry-calendar`, each with
   `packs: ["blackberry"]`, device `phone`, chrome `none` and a title starting "BlackBerry OS 5: " (the mimics
   naming Messages, BlackBerry Messenger and Calendar), holding the parts C9 and C11 name and rendering light and
   dark without a diagnostic; each screen starts with its one banner; the omitted shared examples of C12; the
   period of C12 (`truecolor`, the mapped icons, each a glyph of the pack, no magnifier, text fallback,
   `photo`); the seven-path `blackberry-logo` glyph, its pebbles inside the `bbm` and `app-world` glyphs, and the
   notice of C13; the example-site page holds both desktops' bodies. `SystemExamplesTests` lists `blackberry` in
   its built and running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `blackberry` pending;
   `TrademarkTests` finds `blackberry` drawing a logo with its notice (R-PACK-008.TC-3) (C11–C13).
7. `typescript/tests/browser/retro-blackberry.spec.mjs` (test "TC-1: blackberry shows applications running …"):
   BlackBerry Messenger's title bar lies directly under the banner, its five conversation lines below it, each
   sender's name bold, the contact's `rgb(26, 79, 139)`, and the edit field at the bottom of the screen;
   Calendar's table holds at least sixteen cells and its reminder dialog is centred in the screen with its three
   buttons stacked. `period.spec.mjs` checks `blackberry` light and dark like every pack with a period
   (R-PACK-031.TC-1) (C11, C12).

**R-PACK-029.TC-M1 — The blackberry pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside BlackBerry OS 5.0 screenshots of the Bold 9700 in the Precision theme and the
BlackBerry Smartphone Simulator (the Home screen with its banner, dock and application grid, Messages with the
BlackBerry menu, a BlackBerry Messenger chat, Calendar's day view, a reminder and a dialog), and confirm each
part C4, C5, C6, C7 describes is recognisable; compare `blackberry-desktop`, `blackberry-running`,
`blackberry-messenger`, `blackberry-calendar` and the shared sign-in, settings and wizard with the same
screenshots (C11, C12); record any difference in the issue as a finding (fixed in the same issue, or a
follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `blackberry` MUST imitate BlackBerry OS 5.0 on the BlackBerry Bold 9700 (2009) with its default Precision theme, with `framework` naming it, `version` "BlackBerry OS 5.0", and the import modules `BlackBerry`, `BlackBerryOS` and `RIM`, listed in the Retro Mobile group after `wince` (R-PACK-008.C9, R-PACK-012.C10). |
| C2 | Its default device MUST be `phone` at 480 × 360 points showing the whole screen: the Bold's landscape screen at one point per pixel, chrome `none`, with the device's case (`case` `#1C1C1C`) drawn as an outline outside the screen (R-DEV-001.C4); the devices `tablet`, `desktop` and `wide` MUST be the same screen. |
| C3 | Its light tokens MUST use the Precision theme: the banner and the Home screen dark, a gradient from `dark-2` `#3A3A3A` to `dark-1` `#1B1B1B` with white text (`on-dark`), lists white (`bg`) with black text and thin `divider` `#D4D4D4` rules, the focus highlight a gradient from `hl-1` `#2F7BC9` to `hl-2` `#1A4F8B` with white text (`on-hl`), title bars a light grey gradient from `title-1` `#F4F4F4` to `title-2` `#D2D2D2`, date separators `date-bg` `#E6E6E6`, buttons a gradient from `btn-1` `#FBFBFB` to `btn-2` `#CFCFCF`, and text set in `BBAlpha Sans` with sans-serif fallbacks, 20 points on a 24-point line; its dark tokens MUST repeat the light ones, as the Precision theme had no dark variant. |
| C4 | The status banner (`Banner`, 28 points tall; `kind: "home"` 60 points with the time in large type) MUST run across the top of every screen: the time, the date and the carrier (`Text`) at its left, then after a `Spacer` the `Indicator`s (a glyph and its count, `kind: "signal"` the network type before the bars) with the battery at its right; the Home screen (`HomeScreen`) MUST show the dark wallpaper with the full grid of the applications (`IconGrid`, rows of six `AppIcon`s on a dark translucent panel) or the dock row (`Dock`) along the bottom, the focused icon (`.selected()`) framed by the highlight and only its name shown, above the icons. |
| C5 | Lists (`ListField`) MUST show one row per item (`ListRow`: its glyph at the left, the title in bold over the subtitle, the detail at the right) with a thin rule below it, grey date separators (`kind: "date"`), and the focused row (`.selected()`) in the blue highlight with white text; there is no touch: focus is shown by the highlight alone. An application's screen (`MainScreen`) MUST show the banner, its title bar (`TitleBar`: the application's glyph and its title in bold, a subtitle below it, its children at the right) and its fields on white. |
| C6 | The menu of the BlackBerry key (`MenuPopup`, open) MUST open at the right of a `MainScreen`, the full height of it, as a white list 230 points wide, its items (`MenuItem`) with their glyphs, the focused one in the highlight; dialogs (`Dialog`) MUST be rounded grey boxes in the middle of the screen with the glyph at the left of the message and a vertical stack of buttons below it, the first focused. |
| C7 | Choice fields (`ObjectChoiceField`) MUST show their label at the left and the value at the right with a small down arrow, check boxes (`CheckboxField`) square boxes with a tick, radio buttons (`RadioButtonField`) circles, edit fields (`EditField`) their label and the text on a thin underline, and buttons (`ButtonField`) a word on a light grey gradient in a thin rounded frame, in the highlight when focused. |
| C8 | The pack MUST define at least `HomeScreen`, `MainScreen`, `Banner`, `Indicator`, `Dock`, `AppIcon`, `IconGrid`, `TitleBar`, `ListField`, `ListRow`, `MenuPopup`, `MenuItem`, `Dialog`, `ButtonField`, `CheckboxField`, `RadioButtonField`, `ObjectChoiceField`, `EditField`, `LabelField` (a line of text, a sender's name in bold), `SeparatorField`, `ActivityIndicator` (a ring in the highlight) and `GaugeField` (a sunken track filled with the highlight); its icons MUST be the pack's own full-colour glyphs. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements, and the gallery MUST show at least one complete example of the system: the pattern `blackberry-desktop` of `shared/patterns/` with `"packs": ["blackberry"]`, device `phone` and chrome `none` (R-WEB-004.C14): the Home screen with the home banner (the time, the date, the carrier, the new-message, BlackBerry Messenger, signal and battery indicators) and the grid of eighteen applications, BlackBerry Messenger focused. |
| C10 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `blackberry-screen` rendering the example of the previous clause with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| C11 | The gallery MUST show, after `blackberry-desktop`, an application running and two more application mimics (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["blackberry"]`, device `phone` and chrome `none`: `blackberry-running`, Messages full screen under the banner with its messages under date separators, the newest focused, and the BlackBerry menu open at the right with Reply focused; `blackberry-messenger`, a BlackBerry Messenger chat with the contact's picture, name and status in the title bar, the conversation and the message being typed in an edit field at the bottom; and `blackberry-calendar`, Calendar's day view with the hours in a table and a reminder `Dialog` with Open, Snooze and Dismiss; the pack's example-site page (`packs/blackberry.md`, in the Mobile section) MUST show `blackberry-desktop` and `blackberry-running`. |
| C12 | The pack MUST declare its period (R-PACK-031): the palette `truecolor` (the Bold's colour screen), the core icons for documents and notes, people, contacts, the calendar, clocks and alarms, checklists, mail, messaging, settings, the web, folders, media, pictures, the camera, the phone, maps, the calculator, keys, deleting, replying and forwarding, connections, the alert icons, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain edit field), other icons as their words, and photographs shown (`photo`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` MUST omit the pack (R-PACK-031.C6), as a 480 × 360 handheld screen had no faithful form of them, and the others MUST be shown in the pack's own controls. |
| C13 | The pack MUST draw the BlackBerry logo, its seven pebbles, as its glyph `blackberry-logo` (ADR-16), also inside the `bbm` (BlackBerry Messenger) and `app-world` (BlackBerry App World) glyphs, and declare the notice "BlackBerry, BlackBerry Bold, BlackBerry Messenger, BlackBerry App World, BrickBreaker and the BlackBerry logo are trademarks of BlackBerry Limited." (R-PACK-008.C11). |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, and its key colours and parts are present. |

---

### R-PACK-033 — SGI IRIX pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001

**Requirement.** SGI IRIX pack (F-3.C13, SRC-26).

**Rationale.** IRIX 6.5 with the IRIX Interactive Desktop (the Indigo Magic desktop under its 6.5 name) is
the look SGI workstations are remembered by: the Toolchest, the vector desktop icons, 4Dwm's windows and
SGI's Motif with the thumbwheel. The plain 4Dwm and Motif desktop of IRIX 4 is the alternative; it was not
chosen because it has no Toolchest or desktop icons and is hard to tell apart from the `cde` pack
(SRC-26#version). The pack follows every rule of the operating-system packs: its own full desktop and the
desktop with running applications, application mimics, period rules (ADR-25, R-PACK-031), the real logo
with a trademark notice (ADR-16 as revised), and a screen exactly its device size (R-DEV-001.C4).

The colour values of C3 are taken from the reference screenshots when the pack is built and recorded as
built, rather than fixed here from memory. As built (#133) they are the default
scheme's khaki active frame, grey inactive one, blue desktop and grey Motif panels, read from the GUI Gallery's
screenshots. The trademark notice names Hewlett Packard Enterprise, which holds SGI's marks: they passed to
Silicon Graphics International with SGI's assets in 2009 and to Hewlett Packard Enterprise when it acquired that
company in 2016. The import module is `SGIMotif`, not `Motif`, which already selects the `cde` pack.

Built in two issues: #133 the pack and `irix-desktop` (C1–C8, C10–C12 and C9's first example), #134
`irix-running` and the application mimics (the rest of C9). The examples' application content (a build in
winterm, the hardware inventory of an Octane, a week's notes in jot, System Manager's hardware tasks) is invented
in the style of the period (R-PACK-031.C7); the System Manager's colours were read from the reference's About This
System screenshot.

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
period, logo and notice, conformance, key colours and parts), TC-M1 (visual comparison with the real
system).

**R-PACK-033.TC-1 — The irix pack, automated**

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

**R-PACK-033.TC-M1 — The irix pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside the IRIX 6.5 screenshots of SRC-26#refs (toastytech.com/guis/irix.html and
irix2.html), and confirm that each part C3, C4, C5, C6, C7, C9 and C11 describes is recognisable — the desktop's
colours, the 4Dwm windows, the Toolchest and the desktop icons, the Motif controls and thumbwheel, the Directory
View, the examples and the logo; record any difference in the issue as a finding (fixed in the same issue, or a
follow-up bug citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-25

| | Statement |
|---|---|
| C1 | The pack `irix` MUST imitate SGI IRIX 6.5 (1998) with the IRIX Interactive Desktop, the Indigo Magic look (SRC-26#version), with `framework` naming it, `version` "IRIX 6.5", and the import modules `IRIX`, `IndigoMagic`, `SGIMotif` and `SGI` (`Motif` is already the `cde` pack's module, and a module selects one pack), listed in the Retro group after `win31` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 1280 × 1024 points, the whole workstation screen, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 1280 × 1024: the desktop draws its own windows), the screen content exactly that size with the monitor's bezel a 12-point `bezel` (`#2b2b2b`) outline outside it (R-DEV-001.C4), and chrome `window` on a `window` device of 640 × 480 points drawn as a 4Dwm window (the frame and title bar of C4 around the screen). |
| C3 | Its light tokens MUST take their values from the IRIX 6.5 default colour scheme as the reference of SRC-26#refs shows it, read from its screenshots: `desktop` `#4c719e`, `bg` `#c1c1c1` (window and control background), `bevel-light` `#e8e8e8` and `bevel-dark` `#707070` (the Motif edges), `title-bg` `#a59f80` (the active 4Dwm frame and title bar, with `title-light` `#dad7ca` and `title-dark` `#5b5746` its bevels), `title-fg` `#000000`, `title-inactive-bg` `#808080` (bevels `#aaaaaa`, `#555555`), `title-inactive-fg` `#000000`, `menu-bg` `#c1c1c1`, `menu-fg` `#000000`, `hilite-bg` `#c1c1c1` and `hilite-fg` `#000000` (a highlighted Motif item is raised, not recoloured), `field-bg` `#c1c1c1`, `select-bg` `#e8e8e8`, `icon-label-fg` `#ffffff` and `icon-label-file` `#ffffbf`, `button-bg` `#aaaaaa`, `path-bg` `#b98e8e` (the Directory View's path field), `view-bg` `#729c9c` (its icon view), `list-bg` `#608189`, `viewer-bg` `#5f5f5f` (the Content Viewer), `trough` `#999999`, `radio-on` `#0000ff` and `check-mark` `#dd0000`; text MUST use a Helvetica-style sans font (`font` starting with `Helvetica` and ending in sans-serif fallbacks), italic in title bars, menus and icon names, and its dark tokens MUST repeat the light ones, since the desktop had no dark appearance. |
| C4 | A window (`Window`, the `window` device chrome, and the windows of the pack's tools) MUST be drawn as 4Dwm draws it: a 5-point bevelled frame in the title colour with a groove across it 24 points from each corner (the resize corners), a 22-point title bar holding the window-menu button at its left, the italic title at its left after that button (as the reference shows), and the minimise and maximise buttons at its right; the active window's frame and title bar in `title-bg` and an inactive one's (`.inactive()`) in `title-inactive-bg`; a minimised application (`MinimizedIcon`) MUST be a square grey tile holding its picture, its name in a sunken bar below. |
| C5 | The desktop (`IrixDesktop`) MUST show the `Toolchest` at its top left when it is not positioned — a title bar over a vertical menu of raised titles (Desktop, Selected, Find, System, Help and the user's applications), each with its drawer at the right, an open one (`ToolchestMenu(open: true)`) dropping its submenu at its right — and MUST line up the desktop icons it holds without `.position(x:y:)` down its right edge: the home folder (`HomeIcon`, named for the user), `CdromIcon`, `DumpsterIcon` and the media tools `CameraIcon` and `MicIcon`; desktop icons MUST be drawn as scalable vector shapes (the IRIX icons were vector images, SRC-26#refs), 56 points by default and at the size `.iconSize(_:)` gives (16, 24, 32, 40, 48, 56, 64, 72, 80, 96 or 128), with the italic name below, bold white for devices and tools and pale yellow (`icon-label-file`) for the home folder, folders, files and the dumpster. |
| C6 | Controls MUST be SGI's Motif with its Schemes: bevelled push buttons in `button-bg`, check boxes as bevelled boxes with the red check (`check-mark`) when on, radio buttons as diamonds filled with `radio-on` when chosen, option menus (`OptionMenu`) as raised buttons with the small bar of an option menu, text fields sunken, scroll bars with bevelled arrows and slider in the `trough`, and the SGI `Thumbwheel` (a ribbed wheel seen edge on, shaded at its ends, with its home button, horizontal or vertical, `showValue: true` writing its value) that the desktop settings and the Directory View use. |
| C7 | A `DirectoryView` (the file manager) MUST show a 4Dwm window with its `MenuBar`, the path field (a `TextField` in `path-bg` beside the drop pocket), the icon-size roller (a vertical `Thumbwheel`) at the left of the `IconView` (icons in rows on `view-bg`), an optional `ContentViewer` pane at its bottom showing a preview of the selected file on `viewer-bg`, and its `subtitle` (the count of files shown) along the bottom of the window; `DesktopOverview` MUST show its `MenuBar` (Overview, Desk, Window, Help), when it holds one, across its top and the desks (`Desk`) below it as small labelled rectangles in a row, holding their windows' outlines (`DeskWindow`), the current desk (`.selected()`) outlined in yellow (`desk-current` `#ffff00`). |
| C8 | The pack MUST define at least `IrixDesktop`, `Toolchest`, `ToolchestMenu`, `Window`, `MinimizedIcon`, `HomeIcon`, `FolderIcon`, `FileIcon`, `CdromIcon`, `DumpsterIcon`, `CameraIcon`, `MicIcon`, `DirectoryView`, `IconView`, `ContentViewer`, `DesktopOverview`, `Desk`, `DeskWindow`, `Thumbwheel`, `OptionMenu`, `MenuBar`, `MenuTitle`, `WinTerm` (a winterm terminal window), `JotWindow` (the jot text editor's window, with its menu bar), `SystemManager` (the System Manager window: its `MenuBar` across the top, the categories on `manager-bg` `#3e7188` at the left, each a link with a round bullet in `bullet-off` `#555555`, the chosen one's (`.selected()`) in `bullet-on` `#00aa55`, the chosen category's page of tasks on `page-bg` `#ffffe7` at the right, and its `subtitle` as the status line along the bottom of the window), `AboutIrix` (the About This System window: the machine, its processor and memory, the IRIX version and the SGI logo), `SgiLogo` and `Alert`, and the modifiers `.inactive()`, `.iconSize(_:)`, `.submenu()` and `.highlighted()`. |
| C9 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and, as an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["irix"]`, device `desktop` and chrome `none` (R-WEB-004.C14): `irix-desktop` (the full desktop: the Toolchest, the icons of C5 down the right edge and a Directory View of the home folder), `irix-running` (the same desktop with the Desks Overview showing two desks, the first current, jot inactive behind the active winterm, and an application minimised below the desktop icons), and the application mimics `irix-winterm` (a shell session in winterm: `uname -a` and the hardware inventory `hinv` of an Octane), `irix-jot` (a document open in jot, its menu bar File, Edit, Search, Format and Help, in front of the inactive Directory View it was opened from) and `irix-system-manager` (System Manager with Hardware and Devices chosen) (SRC-26#apps); in each, exactly one window is active and on top, every window lies inside the screen, and colours come from the pack's tokens; the example site's IRIX page MUST show `irix-desktop` and `irix-running` (as built it also shows `irix-system-manager`). |
| C10 | The pack MUST declare its period (R-PACK-031): `palette` `"truecolor"` (the workstations showed 24-bit colour), `icons` mapping the shared icons the desktop had a counterpart for to the pack's own vector icons (documents, folders, home, trash, discs, camera, microphone, terminal, editor, settings, applications, printer, mail, help, information, warning, error, check, the chevrons and arrows, pictures and films), `iconFallback` `"text"` and `imagery` `"photo"` (IRIX showed photographs in full colour); every shared example MUST be shown in `irix` in its Motif controls of C6 and the period rules of R-PACK-031.C5, with no variant or omission (ADR-25). |
| C11 | The SGI logo — the cube of the IRIX 6.5 era, its twelve edges as tubes, two passing under the others — MUST be drawn from SVG in the pack's own stylesheet (`--mkd-sgi-logo`, masking the glyph `sgiLogo` and the About window, painted in `logo-1` to `logo-2`), never fetched (ADR-16.D4), on `AboutIrix` and at the top of the `Toolchest`'s System menu (`SgiLogo()` first in its submenu), and the pack MUST declare the `trademarks` notice "Silicon Graphics, SGI, IRIX and the SGI cube logo are trademarks of Hewlett Packard Enterprise Development LP." (SGI's marks passed to Silicon Graphics International in 2009 and with it to Hewlett Packard Enterprise in 2016) (R-PACK-008.C11). |
| C12 | Rules the pack shares with another pack's stylesheet (for example the Motif bevels of `cde`) MUST come from a stylesheet partial (R-PACK-018.C9) — as built the pack's rules are its own and include none — and the conformance corpus MUST hold a case `irix-screen` rendering `irix-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its key colours, parts and logo are present, and its examples are faithful to IRIX 6.5. |

---

### R-PACK-034 — Salesforce Lightning Design System 2 pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Salesforce Lightning Design System 2 pack (F-3.C2, SRC-28).

**Rationale.** SLDS is the design system of Salesforce's Lightning Experience; SLDS 2, with its Cosmos theme,
moves its styling to global styling hooks (CSS custom properties), which name the
same roles as a pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
(global header and navigation bar), its record pages and its list views; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). The icons are CC BY-ND 4.0 (`License-for-icons.txt` of
`@salesforce-ux/icons` 10.18.1): the pack copies the ones it needs unchanged, with the licence's attribution beside
them, and a test keeps the copied files byte-identical to the originals. The token values are the pack's own
approximations (ADR-26.D5): the packages that publish the SLDS 2 hooks ship Salesforce's Terms of Use, not the BSD
licence of SLDS 1, and the developer chose on 2026-12-14 (#154) to approximate them.

**The values** and the rule that makes them are on the implementation page *Salesforce Lightning (slds)*. The
comparison with SLDS 2 that C3 needs is made once, while building, and only its result is recorded: a list of the
originals in a test would publish them again.

**Not in scope.** The Salesforce mobile app's own screens beyond its frame, Experience Cloud themes and the
older SLDS 1 (Salesforce Lightning) look; Salesforce Sans is not bundled.

Built in two issues: #140 the pack and `slds-record-page` (C1–C9, C11, C12 and C10's first example), #141
`slds-list-view`, `slds-home` and the twelve shared examples looked at in light and dark (the rest of C10).

**R-PACK-034.TC-1 — The slds pack, automated**

1. `python/tests/test_web_packs.py` (`SldsPackTests`): `slds`'s `pack.json` has the `framework`, `version` and
   modules of C1, the device and chrome of C2, the tokens C3 names in light and dark with the Salesforce Sans
   font stack first, every element C5 names with its role, a sample for each element of C6 that needs one, and
   the `trademarks` notice of C8 (C1, C2, C3, C5, C6, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name
   puts it (R-PACK-008.TC-1, R-PACK-012.TC-3) and the example site has its page (C6, C9, C11).
3. `SldsIconTests`: every file in `shared/packs/slds/icons/` is listed in `icons/SOURCES.json` with its path in
   the Salesforce icon set and the SHA-256 of the original, and its own SHA-256 matches; `icons/LICENSE.md`
   names the icon set, Salesforce, Inc., "Creative Commons Attribution-NoDerivatives 4.0" with its URL and
   "unmodified"; each icon the pack maps exists (C7).
4. The gallery's `slds` Examples tab lists `slds-record-page`, `slds-list-view` and `slds-home` before the shared
   examples, each rendering without a diagnostic, and every shared example renders in `slds` without one;
   `SldsPackTests` checks each example's index entry and the parts it must show (C10).
5. `typescript/tests/browser/web-packs.spec.mjs` (test "TC-1: slds …"), light and dark: `slds-record-page`
   shows the global header with the logo drawn from the pack's stylesheet and no network request, the
   navigation bar with the current tab underlined in the brand colour, the page header, the Path with its
   current stage, and cards on the Cosmos background; icons are masks of the pack's files; the conformance case
   `slds-record-page` exists and both variants match it (C3, C4, C7, C8, C12).
6. The same file (the second test "TC-1: slds …"), light and dark: the three own examples come first in the
   Examples tab; `slds-list-view` shows its switcher, actions, six list controls and twelve sorted rows, two of them
   selected, each with its row action; `slds-home` shows its five cards with the two charts, the records and the four
   tasks, and neither page overflows its screen; in `product-page` and `settings` the stars, the named text colours,
   the breadcrumb, the picture placeholders and the stepper have the colours and shape of C10 (C10).
7. `SldsPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
   gives from its base hues, and its stylesheet holds no other colour but white and the logo's; text on each surface and the
   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples, its tests or its
   reference names a styling hook (`--slds-g-`) (C3).
8. `web-packs.spec.mjs` (the third test "TC-1: slds …"), light and dark: every text of every element and of the fifteen
   examples, as rendered, has 4.5:1 with the ground behind it, large text 3:1, disabled parts excepted (C3, C10).

**R-PACK-034.TC-M1 — The slds pack looks like Lightning Experience in SLDS 2**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside SLDS 2's component documentation (https://www.lightningdesignsystem.com/)
and screenshots of Lightning Experience in the Cosmos theme, and confirm that the colours, the page shell,
the components and the examples are recognisable (close, not equal: C3); record any difference in the issue as a finding (fixed in
the same issue, or a follow-up bug citing the clause).
The issue that sets or changes the colours also compares each with the original's for the same role, outside the
repository, and records only that none is equal (C3).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `slds` MUST imitate the Salesforce Lightning Design System 2 (SLDS 2) with its Cosmos theme, as Lightning Experience shows it, with `framework` naming "Salesforce Lightning Design System 2 · Cosmos theme (approximated)", `version` "2", the import modules `SLDS` and `Lightning`, and MUST be listed in the Web group where its name puts it (R-PACK-008.C1, C9; R-PACK-012.C9). |
| C2 | Its default device MUST be `desktop` with chrome `browser`, like the other web kits, and `phone` MUST show the Salesforce mobile app's frame: chrome `ios`, with `GlobalHeader` reduced to the logo, the search, the notifications and the user, and `PageHeader`'s actions on a line of their own. |
| C3 | Its light and dark tokens MUST approximate the look of SLDS 2's Cosmos theme with values of the pack's own (ADR-26.D5) — at least the brand blue, the surface and container colours, the borders, the text colours, the error, warning and success colours, the radii and the shadow. Every value MUST be the pack's own choice: a colour computed from the pack's few base hues by the rule recorded on its implementation page, a size from the pack's own scale. A colour MUST NOT equal the one SLDS 2 gives the same role, except pure white, pure black and transparent; a plain size that any design system uses (a 4-point step, a 1-point border) MAY be the same. The pack's files, its tests and its pages MUST NOT name a styling hook (`--slds-g-*`), and no table maps its values to SLDS 2's. Text and controls MUST keep the contrast WCAG 2.2 AA asks for (4.5:1 for text, 3:1 for large text and for a control's outline) in light and dark, except where disabled. Text MUST use `"Salesforce Sans"` first with system sans-serif fallbacks; the font is not bundled (ADR-16.C1). |
| C4 | The page shell MUST be drawn as Lightning Experience draws it: `GlobalHeader` (the logo at the left, the global search in the centre, the favourites, help, setup, notifications and user avatar at the right) over `NavigationBar` (the App Launcher's waffle, the app's name and its tabs, the current tab underlined in the brand colour); a page sits on the Cosmos background below them. |
| C5 | The pack MUST offer SLDS's components as its own elements over existing roles, at least: `GlobalHeader`, `NavigationBar`, `AppLauncher`, `PageHeader` (record, object-home and related-list variants, with its icon, title, fields and actions), `Card` (header with icon and actions, body, footer), `RecordLayout` and `RecordField` (label over value, read-only and edit), `Highlights` (the compact layout), `Path` (the sales path chevrons with its current and complete stages), `DataTable` (with row selection, sortable headers and row actions), `ListView` (the list view's header, filters and table), `Activity` and `ActivityItem` (the timeline), `Tabs` (default and scoped), `Badge`, `Pill`, `Avatar`, `Button` (neutral, brand, outline-brand, destructive, success; stateful; icon buttons), `ButtonGroup`, `Input`, `Combobox`, `Checkbox`, `Toggle`, `Radio`, `Textarea`, `DatePicker`, `Modal`, `Toast`, `Spinner`, `ProgressBar`, `Tooltip`, `Tree` and `VerticalNavigation`, each with its SLDS name and its role; and, as parts of these, `HeaderAction`, `NavigationTab`, `AppTile`, `PageBody`, `ExpandableSection`, `MediaObject`, `RowActions`, `ListViewFilters`, `ScopedTabs`, `VerticalNavigationSection`, `NavigationItem`, `StandardIcon`, `Link`, `ButtonIcon`, `ButtonMenu`, `SearchInput` and `ScopedNotification`. |
| C6 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and every element it lists MUST render without a diagnostic. |
| C7 | Icons MUST be SLDS's own (ADR-26.D2): the utility icons, and the standard object icons on their coloured tiles, that the pack maps — at least those the core icon vocabulary names and those its elements and examples use (account, contact, opportunity, lead, case, task, event, home, search, settings, notification, help, add, close, edit, delete, chevrondown, chevronright, filter, refresh, apps) — each copied unchanged from the Salesforce icon set (`@salesforce-ux/icons` 10.18.1) into `shared/packs/slds/icons/utility/` and `icons/standard/` and drawn as a CSS mask, coloured and sized by the stylesheet, from the partial `_partials/slds-icons.css`, which `python/tools/gen_slds_icons.py` writes from the files' own bytes; the core names SLDS has no icon for (`battery`, `cellularbars`, `circle`, `square`, `sun`, `moon`, `apple.logo`) MUST keep the shared glyph; the folder MUST hold `LICENSE.md` with the CC BY-ND 4.0 attribution (the icon set, Salesforce, Inc., the licence's name and URL, "unmodified"), and a test MUST check that every file there is listed in `icons/SOURCES.json` with its source path and SHA-256 of the original. Both packages MUST carry `LICENSE.md` with the pack, and the rendered stylesheet MUST carry the attribution (`--mkd-slds-icons-licence`). |
| C8 | The Salesforce cloud logo MUST be drawn from SVG in the pack's own stylesheet (`--mkd-salesforce-logo`), never fetched (ADR-16.D4), at the left of `GlobalHeader`, and the pack MUST declare the `trademarks` notice "Salesforce, the Salesforce logo, Lightning and Salesforce Lightning Design System are trademarks of Salesforce, Inc." (R-PACK-008.C11, C13). |
| C9 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9). |
| C10 | The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["slds"]`, device `desktop` and chrome `browser`: `slds-record-page` (an Opportunity record page: the global header and navigation bar, the record's page header with its Highlights fields and actions, the Path, a Details card beside an Activity timeline and related-list cards), `slds-list-view` (an Accounts list view: the global header and navigation bar, the list view's header with its switcher, item count and actions, its search and list controls over a data table of twelve accounts with two rows selected, a sorted column and row actions) and `slds-home` (the Sales app's home page with cards: the quarter's performance as a line chart, the open pipeline as a bar chart, recent records, today's events and a task list); application content is invented (ADR-16.C2), and the example site's SLDS page MUST show `slds-record-page` and `slds-list-view`. Every shared example MUST render in `slds` without a diagnostic, its controls in SLDS's style, with no variant or omission; in both appearances a text, label, symbol or button in a named colour MUST take the pack's ink token of that hue, and a rating's stars the star token, because the palette's shades are made for areas; text in the accent colour MUST take the link token unless the author tinted it, so that they keep C3's contrast. |
| C11 | The example site MUST have a page for the pack in the Web section, where its name puts it (R-PACK-012.C9), and the reference page and `shared/reference/slds.json` MUST be generated (R-PACK-012). |
| C12 | The conformance corpus MUST hold the pack's own-element cases (R-REPO-004.C2) and a case `slds-record-page` rendering that pattern, generated by `python/tools/gen_conformance.py`. |
| V1 | The pack's elements render without a diagnostic, its reference page and gallery entry exist, its record page is recognisably Lightning Experience in colours of its own close to SLDS 2's Cosmos theme, its icons are SLDS's unmodified files with their attribution, and its logo and notice are present. |

---

### R-PACK-035 — Atlassian Design System pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Atlassian Design System pack (F-3.C2, SRC-28).

**Rationale.** The Atlassian Design System is the design language of Jira, Confluence and the other Atlassian
Cloud products, published as design tokens and the Atlaskit React components; its current visual refresh
changes the colours, the typography (Atlassian Sans) and the icons. Mockups of Atlassian apps, and of apps
that sit beside them in a team's tools, need its top and side navigation, the Jira board and issue view and the
Confluence page; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). The npm packages declare Apache-2.0, but the Atlassian Design System's
own licence restricts its use to Atlassian add-ons and forbids distribution and derivative works. mockitdown
is not an add-on, so the pack copies no ADS file: its icons and logos are drawn anew, and its token values are its
own approximations (ADR-26.D5), because the licence may cover the documented values too (the developer's answer of
2026-12-14 to #155). The comparison with ADS that C3 needs is made once, while building, and only its result is
recorded: a list of the originals in a test would publish them again. Fidelity of the icons is checked by eye
(TC-M1).

**Not in scope.** The legacy (pre-refresh) ADS look, Trello and Bitbucket screens; Atlassian Sans is not
bundled.

Built in two issues: #142 the pack and `atlassian-board` (C1–C9, C11, C12 and C10's first example), #143
`atlassian-page`, `atlassian-issue`, the comments and the table they need (C13), and the twelve shared examples looked
at again in light and dark (the rest of C10).

**R-PACK-035.TC-1 — The atlassian pack, automated**

1. `python/tests/test_web_packs.py` (`AtlassianPackTests`): `atlassian`'s `pack.json` has the `framework`,
   `version` and modules of C1, the device and chrome of C2, the tokens C3 names in light and dark with the
   Atlassian Sans font stack first, every element C5 names with its role, a sample for each element of C6 that
   needs one, and the `trademarks` notice of C8 (C1, C2, C3, C5, C6, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name
   puts it (R-PACK-008.TC-1, R-PACK-012.TC-3) and the example site has its page (C6, C9, C11).
3. `AtlassianArtworkTests`: `shared/packs/atlassian/` holds only `pack.json` and `pack.css` (no copied icon or
   logo file), the glyphs and logo masks are SVG written in those files, and each icon C7 names is drawn by the
   pack (C7, C8).
4. The gallery's `atlassian` Examples tab lists `atlassian-board`, `atlassian-page` and `atlassian-issue` before
   the shared examples, each rendering without a diagnostic, and every shared example renders in `atlassian`
   without one; `AtlassianPackTests` checks each example's index entry and the parts it must show (C10).
5. `typescript/tests/browser/web-packs.spec.mjs` (test "TC-1: atlassian …"), light and dark: `atlassian-board`
   shows the top navigation with the Jira logo drawn from the pack's stylesheet and no network request, the
   side navigation with its selected item, four board columns holding issue cards with type icons, keys and
   avatars, on the default surface in the theme's colours; the conformance case `atlassian-board` exists and
   both variants match it (C3, C4, C7, C8, C12).
6. The same file (the second test "TC-1: atlassian …"), light and dark: the three own examples come first in the
   Examples tab; `atlassian-page` shows Confluence's logo, the page selected in the page tree, and the title, headings,
   panel, ruled table and comments below one another in a column beside the side navigation; `atlassian-issue` shows its
   key with the story's mark, its summary, child work items and activity left of the status button and the details panel,
   whose values line up; neither is wider than its screen, and the
   screen's lower edge cuts off no more than the empty padding below the content, as where a wider font wraps the summary;
   every comment, those of `product-page` too, has no bubble, and the
   examples' comments have C13's avatar, line of author and time, and dotted actions. The test runs a second time in a Linux reader's wider
   letters (R-WEB-005.C7), with the same result (C10, C13).
7. `AtlassianPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
   gives from its base hues, and its stylesheet and glyphs hold no other colour but white and the logos'; text on each
   surface, the outline of each field and box and each status icon reach C3's contrast in light and dark; no file of the
   pack, its examples, its tests or its reference
   names an ADS token (`color.text.`, `color.background.`, `color.border.`, `color.icon.`, `elevation.surface.`) (C3).
8. `web-packs.spec.mjs` (the third test "TC-1: atlassian …"), light and dark: every text of every element and of the fifteen
   examples, as rendered, has 4.5:1 with the ground behind it, large text 3:1, disabled parts excepted (C3, C10).

**R-PACK-035.TC-M1 — The atlassian pack looks like the refreshed Jira and Confluence**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside the Atlassian Design System's component documentation
(https://atlassian.design/components) and screenshots of Jira and Confluence Cloud after the visual refresh,
and confirm that the colours, the navigation, the components, the icons and the examples are recognisable (close, not equal: C3);
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
The issue that sets or changes the colours also compares each with the original's for the same role, outside the
repository, and records only that none is equal (C3).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `atlassian` MUST imitate the Atlassian Design System (ADS) in its current visual refresh — its design tokens, its Atlaskit React components and the refreshed typography and iconography — as Jira and Confluence Cloud show it, with `framework` naming "Atlassian Design System · Atlaskit, visual refresh (approximated)", `version` naming the refresh, the import modules `Atlassian` and `Atlaskit`, and MUST be listed in the Web group where its name puts it (R-PACK-008.C1, C9; R-PACK-012.C9). |
| C2 | Its default device MUST be `desktop` with chrome `browser`, like the other web kits; on a `phone` (chrome `ios`) `TopNavigation` MUST keep its toggle, logo, search, create, notifications and avatar, `SideNavigation` inside a `PageLayout` MUST be hidden (it is behind the toggle), and a board column MUST keep a fixed width. |
| C3 | Its light and dark tokens MUST approximate the look of ADS's light and dark themes with values of the pack's own (ADR-26.D5) — at least the brand and selected blues, the neutral surfaces and their raised and overlay elevations, the text and subtle text, the borders, and the danger, warning, success, discovery and information accents. Every value MUST be the pack's own choice: a colour computed from the pack's few base hues by the rule recorded on its implementation page, a size from the pack's own scale. A colour MUST NOT equal the one ADS gives the same role, except pure white, pure black and transparent; a plain size that any design system uses (a 4-point step, a 1-point border) MAY be the same. The pack's files, its tests and its pages MUST NOT name an ADS token (`color.background.*` and the like), and no table maps its values to ADS's. Text and controls MUST keep the contrast WCAG 2.2 AA asks for (4.5:1 for text, 3:1 for large text, for the outline of a field, a checkbox and a radio button, and for a status icon) in light and dark, except where disabled; the outline of a button, a segmented control or a stepper MAY be fainter, as ADS draws it, because its label or icon shows the control. No ADS package or token file is read (ADR-26.D3). Text MUST use `"Atlassian Sans"` first, then `"Charlie Text"`, then system sans-serif fallbacks; fonts are not bundled (ADR-16.C1). |
| C4 | The page shell MUST be drawn as the refreshed Jira and Confluence draw it: `TopNavigation` (the side navigation's toggle, the app switcher, the product logo and name, the search field in the centre with the primary create button beside it, then notifications, help, settings and the profile avatar) beside or over `SideNavigation` (the space or project header, its sections and items, the current item selected in the selected colour, nested items and an expandable page tree), the content on the default surface. |
| C5 | The pack MUST offer ADS components as its own elements over existing roles, at least: `TopNavigation`, `SideNavigation`, `NavigationItem`, `PageHeader` (breadcrumbs, title, actions), `Breadcrumbs`, `Button` (default, primary, subtle, warning, danger, discovery; icon buttons; split buttons), `ButtonGroup`, `Textfield`, `TextArea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `DatePicker`, `Avatar` and `AvatarGroup`, `Lozenge` (default, success, removed, in progress, new, moved; subtle and bold), `Badge`, `Tag`, `Banner`, `SectionMessage`, `Flag` (the toast), `InlineMessage`, `Modal`, `Popup`, `DropdownMenu`, `Tabs`, `DynamicTable`, `ProgressBar`, `Spinner`, `Tooltip`, `EmptyState`, the Jira board's `Board`, `BoardColumn` and `IssueCard` (summary, issue type icon, key, priority, assignee avatar, story points) and Confluence's `PageTree` and `PageTreeItem`, each with its ADS name and its role; and, as parts of these, `EndItem`, `PageLayout`, `Main`, `NavigationSection`, `IconButton`, `SplitButton`, `SearchField`, `DropdownItem` and `Link`. |
| C6 | The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and every element it lists MUST render without a diagnostic. |
| C7 | Icons MUST be the pack's own drawings in ADS's refreshed icon style (16-point grid, 1.5-point strokes with rounded joins and square ends, as ADS's iconography guidance describes them), drawn as SVG in the pack's own files (ADR-26.D3): at least those the core icon vocabulary names and those its elements and examples use (the issue types story, task, bug, epic and subtask; the priorities highest to lowest; add, search, notification, help, settings, app switcher, chevrons, more, edit, delete, star, watch, link, attachment, comment, page, space, filter); `apple.logo` MUST keep the shared glyph; an `IssueCard` MUST draw its type's and priority's marks as CSS masks of the same drawings as the glyphs of those names; no file is copied from `@atlaskit/icon` or atlassian.design. |
| C8 | The Atlassian, Jira and Confluence logos MUST be drawn from SVG in the pack's own stylesheet (`--mkd-atlassian-logo`, `--mkd-jira-logo`, `--mkd-confluence-logo`), drawn anew rather than copied from `@atlaskit/logo` (ADR-26.D3), never fetched (ADR-16.D4), shown by `TopNavigation` for its product, and the pack MUST declare the `trademarks` notice "Atlassian, Jira, Confluence and their logos are trademarks of Atlassian Pty Ltd." (R-PACK-008.C11, C13). |
| C9 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9). |
| C10 | The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["atlassian"]`, device `desktop` and chrome `browser`: `atlassian-board` (a Jira-like Scrum board: the top navigation, the project's side navigation, the board's header with sprint, filters and avatars, and columns To do, In progress, In review and Done holding issue cards), `atlassian-page` (a Confluence-like page: the top navigation, the space's side navigation with its page tree and the page selected in it, breadcrumbs and the page's actions, then in a centred column the page title, byline, headings, an information panel, a ruled table, a comment with its reply and the field for a new one) and `atlassian-issue` (a Jira-like issue view: the issue's key at the end of its breadcrumbs, its summary, description, child work items and activity with comments, beside its status button over the details panel of assignee, reporter, labels, priority, parent, due date, sprint and story points); application content is invented (ADR-16.C2), and the example site's Atlassian page MUST show `atlassian-board` and `atlassian-page`. Every shared example MUST render in `atlassian` without a diagnostic, its controls in ADS's style, with no variant or omission; in both appearances a text, label or button in a named colour MUST take the pack's ink token of that hue, and a rating's stars the star token, because the palette's shades are made for areas; text in the accent colour MUST take the link token unless the author tinted it, so that they keep C3's contrast. |
| C11 | The example site MUST have a page for the pack in the Web section, where its name puts it (R-PACK-012.C9), and the reference page and `shared/reference/atlassian.json` MUST be generated (R-PACK-012). |
| C12 | The conformance corpus MUST hold the pack's own-element cases (R-REPO-004.C2) and a case `atlassian-board` rendering that pattern, generated by `python/tools/gen_conformance.py`. |
| C13 | The pack MUST draw a `Comment` as ADS's comment — the 32-point avatar, the author and the time on one line, the text without a bubble, then its actions (a `ButtonGroup` of `subtle-link` buttons) with dots between them, a `Comment` inside another indented as its reply — and a `DynamicTable` with `variant: "bordered"` as the table of a Confluence page, its cells ruled and its header row filled. |
| V1 | The pack's elements render without a diagnostic, its reference page and gallery entry exist, its board is recognisably Jira in colours of its own close to ADS's refresh, no ADS file is copied, and its logos and notice are present. |

---

### R-PACK-040 — Classic AppKit pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-DEV-009

**Requirement.** Classic AppKit pack (F-3.C21, SRC-31).

**Rationale.** Many Mac applications still support macOS 13 to 15, and AppKit has controls SwiftUI has no name for:
sortable table views, outline views, source lists, token fields, rule editors, the browser. The `swiftui` pack draws
macOS 26 only.

**Why Sonoma.** It is the middle release of the three; Ventura and Sequoia differ from it in details a mockup seldom
shows.

Built in two issues: the pack with `appkit-desktop`, then `appkit-running`, the mimics and the shared examples.

**As built.** The window's title bar is 28 points; a window whose first child is an `NSToolbar` unifies them into one
52-point bar, the traffic lights over a source list where one leads. The desktop's canvas, menu bar, Dock and file
icons are one partial, `mac-desktop.css`, that `swiftui` (macOS 26) imports too; each pack's own stylesheet then sets
what differs between the releases (the menu bar's height and colours, the Dock's corners). The desktop picture is
drawn as SVG hills, green by day and blue in the evening for dark appearance. `import AppKit` selected no pack
before; it now selects this one (R-EVAL-011.C3).

**As built (#172).** `appkit-running` puts TextEdit (its format bar of pop-up buttons with `.labelsHidden()`, a letter in
an `NSTextView` filling the window) in front of Music's library and a Finder window. `appkit-mail` draws the message list
with a struct of its own per row, so a row's `.selected()` now selects it. `appkit-xcode` uses `CodeEditor` for the
editor with its tabs, `NSPathControl` as the jump bar and `NSInspector` for the File inspector. `appkit-settings` needed
System Settings' look for a grouped `Form` and twenty pane icons, drawn anew as coloured rounded squares
(`appkit.settings.wifi`, `.bluetooth`, `.network`, …). Looking at every shared example in both appearances showed
pop-up labels above their controls and check boxes far from their labels, now laid out as macOS does, and some text
too faint to read: macOS's tertiary label (26 % black) and system green as text; the pack draws them darker (C15).
The menu bar clock keeps the two spaces between the date and the time (`white-space: pre` in `mac-desktop.css`).

**R-PACK-040.TC-1 — The pack, automated**

1. `AppKitClassicPackTests` (`python/tests/test_appkit_classic.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it; `import AppKit`, `Cocoa` and `AppKitClassic` select the
   pack; the desktop's rules come from `mac-desktop.css`, imported by `swiftui` too.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Desktop group directly after `fluent` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`typescript/tests/browser/appkit-classic.spec.mjs`, also in a Linux reader's wider letters), light and dark: `appkit-desktop` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `appkit-desktop` exists and both variants match it.

**R-PACK-040.TC-2 — The pack's examples**

The gallery's Examples tab for the pack lists `appkit-desktop`, `appkit-running`, `appkit-mail`, `appkit-xcode` and `appkit-settings` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.

As built (#172): `AppKitClassicPackTests` (`python/tests/test_appkit_classic.py`: `test_own_examples`, `test_running_example`,
`test_application_mimics`, `test_site_page_nav_and_roadmap`) checks the five entries, their imports and rendering without
a diagnostic in both appearances, one active window each, and the page showing the first two; `SystemExamplesTests`
(`test_retro_packs.py`) holds the pack to R-PACK-008.C10. The browser test "TC-2: appkit-classic shows the desktop, the
running applications, Mail, Xcode and System Settings…" (`typescript/tests/browser/appkit-classic.spec.mjs`, also in
wider letters) renders the gallery in light and dark: no diagnostic on any example, the own examples 1280 × 800 without
overflow, every window inside the screen below the menu bar with exactly one active and in front, Mail's three columns
under one toolbar, Xcode's navigator, editor and inspector left to right, System Settings' sidebar with sliders,
pop-up buttons and switches trailing (C13), nothing fetched, and every text of every example at least 3:1 (C15).
C14 is seen in `data-table`, `dashboard`, `settings` and `appkit-running` (TC-M1).

**R-PACK-040.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside screenshots of macOS 14 and the macOS sections of the Human Interface Guidelines, and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `appkit-classic` MUST imitate macOS before Liquid Glass, as macOS 14 Sonoma draws it, with `framework` naming "AppKit · macOS 13 to 15", `version` "macOS 14", and the import modules `AppKit`, `Cocoa` and `AppKitClassic`, listed in the Desktop group (R-PACK-012.C5). |
| C2 | Its default device MUST be `desktop` with chrome `macos`, drawn as macOS 14's window: corners of 10 points, the traffic lights, a title bar 28 points tall with the title centred, unified with a first `NSToolbar` into one 52-point bar whose items are plain icons without capsules (the selected one on a faint rounded fill), a hairline below it, and the translucent 24-point menu bar (R-DEV-009) when asked for; no Liquid Glass anywhere. |
| C3 | Its tokens MUST give macOS 14's system colours, its control sizes (a 22-point regular control, 13-point body text in the system font) and its materials (sidebar, menu, popover) in light and dark; the accent colour MUST be the system blue (#007aff light, #0a84ff dark) and the selection blue #0063e1 light, #0059d1 dark, and a control MUST have a filled, inactive-window form (`.inactive()`, state `inactive`). |
| C4 | The pack MUST offer AppKit's controls under their class names over existing roles, at least: `NSWindow`, `NSToolbar`, `NSToolbarItem`, `NSSplitView`, `NSSourceList`, `NSOutlineView`, `NSOutlineItem`, `NSTableView`, `NSTableColumn`, `NSTableRow`, `NSBox`, `NSTabView`, `NSTabViewItem`, `NSButton` (push, default, help, disclosure, gradient, bevel), `NSSwitch`, `NSPopUpButton`, `NSPullDownButton`, `NSComboBox`, `NSSegmentedControl`, `NSSearchField`, `NSTokenField`, `NSSecureTextField`, `NSTextField`, `NSTextView`, `NSStepper`, `NSSlider` (linear, with ticks, circular), `NSLevelIndicator`, `NSProgressIndicator`, `NSColorWell`, `NSDatePicker`, `NSPathControl`, `NSRuleEditor`, `NSBrowser`, `NSPopover`, `NSAlert`, `NSSheet`, `NSPanel`, `NSInspector`, `NSMenu`, `NSMenuItem`, `NSStatusItem`, `NSImageView`, `NSVisualEffectView`, `NSScroller`. |
| C5 | `NSTableView` MUST show sortable column headers with the sort indicator on the column `sortColumn:` names, alternating rows when asked for (`.variant(.alternating)` or `.alternatingRows()`), and the rows `selectedRows:` names in the selection blue with white text; `NSOutlineView` MUST show disclosure triangles and indented levels; `NSSourceList` MUST show grey section titles over rows with tinted icons and a rounded selection. |
| C6 | `NSSheet` MUST hang over its dimmed window from below the title bar with the Sonoma sheet's 10-point corners and no grabber (alone at `fit` it keeps one, R-DEV-008.C4), `NSAlert` MUST be the narrow centred alert, 260 points wide, with the application's icon, and `NSInspector` MUST be a trailing column separated by a hairline. |
| C7 | The pack MUST be an operating-system pack (R-PACK-008.C10, C12): its examples, each a pattern with `"packs": ["appkit-classic"]`, MUST be `appkit-desktop` (the Sonoma desktop: menu bar, drawn wallpaper, Dock, a disk and a Finder window in list view), `appkit-running` (the same desktop with a text editor and a music library window, one active), and the application mimics `appkit-mail` (a three-column mail window with its toolbar), `appkit-xcode` (a code editor with navigator, editor and inspector) and `appkit-settings` (System Settings with its sidebar); application content is invented (ADR-16.C2), and its example-site page MUST show the first two. |
| C8 | Icons of the system and its applications MUST be drawn in the repository (ADR-16.D4, SRC-31#licences), the Apple logo on the Apple menu, and the pack MUST declare a `trademarks` notice naming every mark it draws. |
| C9 | Rules shared with `swiftui`, `aqua` or another pack MUST come from a stylesheet partial (R-PACK-018.C9); the macOS desktop (its canvas, icons, menu bar, Dock and file icons) MUST come from the partial `mac-desktop.css` that `swiftui` imports too. |
| C10 | Every element of C4 and C11 whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `appkit-desktop`. |
| C11 | The pack MUST offer the elements of the macOS desktop under the names `swiftui` gives them: `Desktop`, `DesktopIcon`, `MenuBar`, `AppleMenu`, `AppMenu`, `MenuBarMenu`, `MenuBarExtra`, `MenuBarClock`, `AppleLogo`, `Dock`, `DockItem` (`.running()`), `DockSeparator`, `FileIcon` and `Window`, `WindowToolbar`; and `NSBrowserColumn` and `NSBrowserCell` for the columns of an `NSBrowser`. |
| C12 | `import AppKit`, `import Cocoa` and `import AppKitClassic` MUST select the pack (the first import that names a pack wins, R-EVAL-011.C3). |
| C13 | In the pack a `Form` with `.formStyle(.grouped)` MUST be drawn as a System Settings pane: each section a rounded box on the window background under its title, its rows divided by hairlines, each row's label leading and its control (switch, slider, pop-up button, stepper) trailing; a source list's sections without a title MUST stand apart by a gap. |
| C14 | In the pack a labelled pop-up button in a row MUST show its label before it, sized to its choice unless given a width; `.labelsHidden()` MUST hide a pop-up button's, date picker's, text field's or toggle's label; a check box MUST stand beside its label; and a row of a `List` that is a view of its own (a struct) MUST show the selection when `.selected()` is given to it. |
| C15 | Text in the pack's examples MUST keep at least 3:1 contrast against its ground in light and dark, except placeholders, the greyed title and toolbar of a window behind and text the mockup colours itself; to that end the tertiary text is 45 % black (42 % white in dark), a source list's section titles 48 % black, and the success colour light #248a3d (Apple's increased-contrast green). |
| V1 | The same mockup in `appkit-classic` and in `swiftui` at `desktop` shows Sonoma's window and controls in the first and macOS 26's in the second. |

---

### R-PACK-036 — Xerox Alto pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001

**Requirement.** Xerox Alto pack (F-3.C13, SRC-29).

**Rationale.** The Alto is where the bitmapped, mouse-driven interface began, but it had no desktop: every program
took the whole screen. The pack therefore treats Neptune, the Alto's own file manager, as its desktop and Bravo,
the first WYSIWYG editor, as its running application, as the operating-system pack rules ask (R-PACK-008.C10),
and mimics the Executive and Smalltalk-76, whose overlapping windows with name tabs are the Alto look most
people know (SRC-29#versions). Fonts are named after the Alto's own (TimesRoman, Helvetica, Gacha) with
fallbacks, since the originals are bitmaps the pack cannot ship. No logo is drawn: the Alto's software showed
none (ADR-16).

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's SALTO pages and Ken Shirriff's Smalltalk-76 article (SRC-29#refs)).

Built in two issues: #144 the pack and `xerox-alto-desktop` (every clause but C10), #145 `xerox-alto-running`
and the application mimics (C10). The examples' content (file names, documents, figures) is invented in the
period's manner.

As built (#144, #145): the rules for the core elements of a black-and-white screen are the partial `one-bit`, written
for the later 1-bit packs to include. #144 drew Smalltalk-76 as C7 then asked, with a black name tab and five panes; #145
corrected C7 to the pictures of Ken Shirriff's article (SRC-29#refs). This applies the developer's standing rule that
all examples are faithful to the original (SRC-23), as the session running the queue read it; it is not a new
statement by the developer. The article shows the chosen items in two ways: inverted in the pictures where the
browser is the active window (its scroll bar or its pop-up menu showing), shaded grey in those where another window
stands in front of it. C7 asks for both.

**R-PACK-036.TC-1 — The xerox-alto pack and its desktop, automated**

Built by #144, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_xerox_alto.py` (`XeroxAltoPackTests`): `xerox-alto`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C8
   names, the `period` keys of C11 with its glyphs, and the notice of C12 (C1, C2, C3, C8, C11, C12).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `nls` (R-PACK-008.TC-1 step 6) (C1, C8).
3. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-1: xerox-alto …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 606 × 808 (R-DEV-001.TC-2); in `xerox-alto-desktop`,
   Neptune's Start, Quit, Clear and Type buttons framed in black, two panels with their header lines, the selected files inverted (white on black), nothing but black and white painted; in the element samples, the Executive sample's lines in the top 16 lines of the screen; a `BravoWindow`'s name bar black the full width with white text; a Smalltalk window's name in bold black in a white, black-framed tab above its top-left corner on the 50 % grey screen; the browser's four panes side by side over the code pane, a wavy rule at both ends of each list, one item inverted in each, the method's name in bold; the pop-up menu's highlighted item inverted (C4, C5, C6, C7, C9).
4. `XeroxAltoPackTests` checks `xerox-alto-desktop`'s index entry (`packs: ["xerox-alto"]`, device `desktop`, chrome `none`, title
   starting as C9 says), the parts C9 names, and no colour written in the pattern; no logo glyph or mask in the pack; the notice "Xerox is a trademark of XRX Brandco LLC. The Alto was a computer of Xerox Corporation; Xerox's current trademark list does not include Alto.", and the pack page citing Xerox's website terms (C9, C12).
5. `period.spec.mjs` and `test_period.py` run for `xerox-alto`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.TC-1) (C11).
6. The conformance case `xerox-alto-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C13).

**R-PACK-036.TC-2 — The xerox-alto pack's running applications and mimics, automated**

Built by #145:

1. `python/tests/test_retro_xerox_alto.py` (`XeroxAltoPackTests`): the pack's own examples are, in index order, those C9 and
   C10 name, each with `packs: ["xerox-alto"]`, device `desktop`, chrome `none` and its title, holding the parts C10
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `xerox-alto` in its built and
   running packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-xerox-alto.spec.mjs` (test "TC-2: xerox-alto …"), light and dark: each example fills the
   606 × 808 screen and paints only black and white; `xerox-alto-running` shows the command and status lines at the top and two Bravo windows, each under a black name bar, the first holding a bold heading and three paragraphs; `xerox-alto-executive` shows the `>` prompt and the `*.run` listing inside the top 16 lines with nothing below; `xerox-alto-smalltalk` shows the browser's four panes over the code pane, one item inverted in each (the browser is the active window), the code pane opening with the chosen message's name, over a workspace window, and the pop-up menu open with `compile` inverted; with another window put after the browser, the chosen items are shaded behind black text and not inverted; every icon is a pack glyph or its words
   (C6, C7, C10, C11).

**R-PACK-036.TC-M1 — The xerox-alto pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples,
light and dark) beside the GUI Gallery's SALTO pages and Ken Shirriff's Smalltalk-76 article (SRC-29#refs), and confirm that each part the clauses verified here describe is
recognisable — the screen, its windows or panels, menus and command lines, the examples and, through the period
rules, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1); record
any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-25

| | Statement |
|---|---|
| C1 | The pack `xerox-alto` MUST imitate the Xerox Alto (1973) and its standard software as the Alto disks preserve it — the Executive, the Neptune file manager, the Bravo editor and Smalltalk-76 (SRC-29#versions) — with `framework` naming it, `version` "Alto, Executive/11", and the import modules `XeroxAlto`, `Alto`, `Bravo` and `Neptune` (`Xerox` is already the `xerox-star` pack's module), listed in the Retro group after `nls` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 606 × 808 points, the Alto's portrait display with each Alto pixel one point, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 606 × 808: an Alto program owns the whole screen and draws no window frame), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 606 × 404 points. |
| C3 | Its light tokens MUST paint only black `#000000` and white `#ffffff` (the display was one bit deep, black on white): `desktop`, `bg`, `fg`, `frame`, `title-bg` and `title-fg` (a Bravo window's name bar, black with white text), `menu-bg`, `menu-fg`, `hilite-bg` and `hilite-fg` (a selection inverted, white on black), `field-bg`, `field-border`, `button-bg`, `button-fg` and `cursor`, and every colour token base sets; text MUST use the Alto's fonts as read from the reference screenshots (`font` starting with `TimesRoman` and ending in serif fallbacks, `font-mono` starting with `Gacha` and ending in monospace fallbacks; the `fonts` aliases `timesroman`, `helvetica` and `gacha`); its dark tokens MUST repeat the light ones, since the Alto had no dark appearance. |
| C4 | The Executive (`Executive`) MUST be drawn as its 16-line window across the top of a white screen: its banner line (the Executive's version, the disk's name and the date), the lines it holds (`ExecutiveLine`, a command typed after the `>` prompt or its output, a file listing laid out in columns) and the `>` prompt with the caret on its last line, nothing drawn below it. |
| C5 | Neptune (`Neptune`) MUST be drawn as the Alto file manager of the reference: at its top the square `Start` button (`NeptuneButton`, a frame of black and white pixels, the 50 % pattern, 8 points wide and 4 on the smaller buttons, round its centred bold label), the message box beside it (`NeptuneMessage`: `Ready:` and the instructions for the Red, Yellow and Blue mouse buttons), and the `Quit`, `Clear` and `Type` buttons stacked at the right; below them two disk panels (`NeptunePanel`), each with its header lines (`PanelHeader` of `PanelCount`, `DirectoryPath`: the disk's name, Pages, Files listed and selected, Delete and Copy counts, the `DP:` directory path with its `Log` button) over its file list (`FileList` of `FileEntry`, `~~ BEGINNING ~~` above the first name and `~~~~~ END ~~~~~` after the last), a selected file (`.selected()`) inverted, and the scroll area at each list's left showing the double-headed scroll cursor beside the `FileEntry` whose `scrollCursor: true` places it. |
| C6 | Bravo (`Bravo`) MUST be drawn as the Bravo editor of the reference: its command line (`READY: Select operand or type command` by default) and status line (the bytes read from the document's file) at the top of the screen, then one or more windows (`BravoWindow`), each opened by its name bar — a black band the screen's width with the document's name in white at its left — over the document's formatted text (headings in bold, paragraphs in `TimesRoman`, the selection underlined by `.selected()` or inverted by `.highlighted()`), the left margin left white as the line-selection bar; the windows sharing the screen equally, save one given a height, which keeps it. |
| C7 | Smalltalk-76 (`SmalltalkScreen`) MUST be drawn as its overlapping windows (`SmalltalkWindow`) on a grey screen (a 50 % dither of black and white), each window a black-framed white rectangle with its name in bold black text in a white, black-framed tab above its top-left corner, the active window drawn last, and a `SmalltalkBrowser` (the system browser: four panes — class categories, classes, message categories and messages — above the code pane, each pane's list closed at both ends by a short rule of wavy marks, the chosen item in each pane inverted while the browser is the active window and shaded with a 25 % dither behind black text while another window follows it on the screen, the method's name in bold opening the code pane) and a `PopUpMenu` (a black-framed white column of centred commands, the highlighted one inverted) among its parts. |
| C8 | The pack MUST define at least `AltoScreen`, `Executive`, `ExecutiveLine`, `Neptune`, `NeptuneButton`, `NeptunePanel`, `FileList`, `FileEntry`, `Bravo`, `BravoWindow`, `SmalltalkScreen`, `SmalltalkWindow`, `SmalltalkBrowser`, `PopUpMenu` and `MenuItem`, with their parts `NeptuneMessage`, `PanelHeader`, `PanelCount`, `DirectoryPath`, `BravoHeading`, `BravoParagraph`, `BrowserPane`, `BrowserItem` and `CodePane`, and the modifiers `.selected()` and `.highlighted()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job. |
| C9 | As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["xerox-alto"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "Xerox Alto: " and naming the program it shows: `xerox-alto-desktop` (Neptune, the Alto's file manager, standing for the desktop the Alto did not have: the left panel listing a disk's files, among them `Bravo.run`, `Neptune.run`, `Executive.run` and `Laurel.run`, two of them selected, and the right panel a second directory). |
| C10 | The gallery MUST show, after `xerox-alto-desktop`, `xerox-alto-running` (Bravo editing a document in two windows, the first with a heading and three paragraphs) and the application mimics `xerox-alto-executive` (the Executive listing the runnable programs with `*.run`) and `xerox-alto-smalltalk` (Smalltalk-76 with the system browser open on a class over a workspace, a pop-up menu open) (SRC-29#versions); in each, colours come from the pack's tokens; the example site's Xerox Alto page MUST show `xerox-alto-desktop` and `xerox-alto-running`. |
| C11 | The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons the Alto drew a counterpart for (the arrows and chevrons, and the names `cursorarrow` and `character.cursor.ibeam` for the pointer and the caret) to the pack's own 16 × 16 pixel glyphs (`pointer`, `scrollCursor`, `arrowRight`, `arrowLeft`, `arrowUp`, `arrowDown` and `caret`), filled with the current colour; `iconFallback` `"text"` (the Alto had no icons); `imagery` `"dither-1bit"`; and every shared example of `shared/patterns/` shown in the Alto's own forms with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6): a segmented control as framed words, each after a small square mark (R-PACK-031.C5), with the chosen one inverted, a switch as a framed box inverted when on, a search field as a framed field, a toast as a black-framed white box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as black-framed white boxes (mine inverted), and an icon-only button whose icon is written as its word as a framed button as wide as the word. |
| C12 | No logo MUST be drawn, since the Alto's software showed none (ADR-16), and the pack MUST declare the `trademarks` notice "Xerox is a trademark of XRX Brandco LLC. The Alto was a computer of Xerox Corporation; Xerox's current trademark list does not include Alto.", naming the owner as Xerox's website terms state it, and the pack page MUST cite the Xerox pages it was checked on (R-PACK-008.C11, C13). |
| C13 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9; the core elements of a 1-bit screen from `one-bit`), and the conformance corpus MUST hold a case `xerox-alto-screen` rendering `xerox-alto-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only black and white, and they are faithful to the Alto's Neptune, Bravo, Executive and Smalltalk-76. |

---

### R-PACK-041 — Mac Catalyst pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-003, R-DEV-010

**Requirement.** Mac Catalyst pack (F-3.C20, SRC-31).

**Rationale.** A team that ships its iPad app on the Mac must choose between the two idioms, and the choice changes every
control and size. The pack shows both from one source.

**The scale.** Apple documents 77 % for the iPad idiom (SRC-31#refs).

Built in one issue: most of the drawing is the `swiftui` pack's.

**What the Mac elements of `swiftui` change here (#195).** The Mac idiom is swiftui's `desktop` form, so its sheets are cards, its
`TabView` is a segmented control and its unstyled SwiftUI buttons are push buttons; the iPad idiom is the `tablet` form and did not change.

**The stepper (#213).** `UIStepper` was drawn with minus and plus in both idioms. A Catalyst app run on macOS 27 draws `UIStepper` and
SwiftUI's `Stepper` alike: up and down arrows in the Mac idiom, the capsule of minus and plus in the iPad idiom (C3).

**The colour well and the spinner (#216).** Measured on a Catalyst app on macOS 27.2: `UIColorWell` is a capsule of 48 × 24 points
of its colour in a light rim in both idioms (it was a disc of the colour inside a ring of every hue), and `UIActivityIndicatorView` is 16 points in the Mac
idiom and 20 in the iPad idiom (it was swiftui's larger spinner in both). The iPad idiom is drawn at 77 %, so its sizes are written larger to show these (C3).

**R-PACK-041.TC-1 — The pack, automated**

1. `CatalystPackTests` (`python/tests/test_catalyst.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Desktop group directly after `appkit-classic` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`typescript/tests/browser/catalyst.spec.mjs`), light and dark, also in wider letters: `catalyst-mac-idiom` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `catalyst-mac-idiom` exists and both variants match it.
4. Browser test: one screen in both idioms has C3's sizes and controls, and C5's toolbar placement with and without
   `NSToolbar`.
5. Browser test, light and dark: `UIDatePicker` `.wheels` and `.compact` are the date field (22 points high, 13-point
   text) in the Mac idiom; in the iPad idiom the first is the wheels and the second the date and time capsules (C3).
6. Browser test, light and dark: `UIButton` `.gray` and `.tinted` have a grey and a tinted fill, each different from the
   plain and the `.filled` button's, in both idioms (C4).

7. Browser test (`typescript/tests/browser/swiftui-details.spec.mjs`), in both letters: `UIStepper` and `Stepper` are the Mac's 20 × 24
   points of two arrows in the Mac idiom, and minus and plus beside each other in the iPad idiom (C3).

8. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, in both letters: the `UIColorWell` 48 × 24 points, rounded, its rim an inset shadow, and the
   `UIActivityIndicatorView` 16 points in the Mac idiom; 48 × 24 and 20 points on screen in the iPad idiom (C3).
9. `typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters: in a centred `VStack` the `UIColorWell`'s centre is within
   1.5 points of the `UIActivityIndicatorView`'s, in the Mac and the iPad idiom (C8); `test_swiftui_small_faults.py` `PackRules` (its rule's `align-self: auto`).

**R-PACK-041.TC-2 — The pack's examples**

The gallery's Examples tab for the pack lists `catalyst-mac-idiom`, `catalyst-ipad-idiom` and `catalyst-settings` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable (at least 3:1, C7). Tested in `typescript/tests/browser/catalyst.spec.mjs` and `test_own_examples` of `python/tests/test_catalyst.py`.

**R-PACK-041.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside the *Mac Catalyst* page of the Human Interface Guidelines and its pictures of both idioms, and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16

| | Statement |
|---|---|
| C1 | The pack `catalyst` MUST extend `swiftui` and imitate apps built with Mac Catalyst on macOS 26, with `framework` naming "Mac Catalyst · UIKit on macOS 26", `version` "macOS 26", and the import modules `MacCatalyst`, `Catalyst` and `UIKit` (`UIKit` selecting it only when no other import or directive selects a pack, R-EVAL-011.C3), listed in the Desktop group directly after `appkit-classic` as a toolkit, not an operating system (R-PACK-008.C12). |
| C2 | Its default device MUST be `desktop` with chrome `macos`, offering the forms `phone` to `wide` but not swiftui's `watch`, `vision` and `tv`, and it MUST offer the same source in both idioms (`pack.json` `idioms` and `idiom`, R-PACK-002.C12): the Mac idiom by default, drawn as swiftui's `desktop` form, and the iPad idiom for the screen whose root view carries `.userInterfaceIdiom(.pad)`, drawn as its `tablet` form; either is drawn inside the device's own frame, size and chrome, the frame carrying `data-idiom` (`mac` or `pad`), and an unknown idiom MUST warn (code `modifier`) and draw the Mac idiom. |
| C3 | In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points; a `UIColorWell` shown at 48 × 24 points, as in the Mac idiom, and a `UIActivityIndicatorView` at 20), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels, a `UIStepper` the two arrows one above the other that `Stepper` has, a `UIColorWell` a capsule of 48 × 24 points of its colour in a rim, a `UIActivityIndicatorView` 16 points), sheets, tabs, alerts and SwiftUI's own controls as swiftui draws them on a Mac (R-PACK-048.C11, C16 to C18), and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom. |
| C4 | The pack MUST add UIKit's names over existing roles (with `UIBarButtonItem` and `UIAction` besides), UIKit's names of a style mapped onto those swiftui draws (`pack.json` `variantNames`, R-PACK-002.C13: `.filled` as `.borderedProminent`, `.roundedRect` as `.roundedBorder`, `.inline` as `.graphical`, `.wheels` as `.wheel`, `.actionSheet` as `action-sheet`) and a `UIButton` of style `.gray` or `.tinted` drawn in either idiom as a capsule of its own fill (grey; the tint at 15 %, the danger colour for a destructive one), its title in the tint but in the label colour on the grey one in the Mac idiom, where both have the push button's size, at least: `UINavigationController`, `UINavigationBar`, `UISplitViewController`, `UITabBarController`, `UITableView` (plain, grouped, inset grouped), `UITableViewCell`, `UICollectionView`, `UICollectionViewCell`, `UIButton`, `UISwitch`, `UISlider`, `UIStepper`, `UISegmentedControl`, `UIPageControl`, `UITextField`, `UITextView`, `UISearchBar`, `UILabel`, `UIImageView`, `UIStackView`, `UIProgressView`, `UIActivityIndicatorView`, `UIDatePicker`, `UIPickerView`, `UIColorWell`, `UIAlertController` (alert and action sheet), `UIMenu`, `UIToolbar` and `NSToolbar`. |
| C5 | With `NSToolbar` in the window — `NSToolbar()` written first in the screen, before the root view (`pack.json` `windowToolbar`, R-PACK-002.C14), which the title bar consumes — the navigation bar's title and items MUST move to the Mac's unified toolbar; without it the navigation bar MUST stay inside the window below the title bar, as a Catalyst app without a toolbar shows it; an `NSToolbar` there with content MUST warn (code `chrome`) that its items come from the navigation bar; on its own `NSToolbar` MUST be drawn as a bar. |
| C6 | The gallery MUST show the pack's own examples before the shared ones, each a pattern with `"packs": ["catalyst"]`: `catalyst-mac-idiom` (a recipes app with a sidebar, a list and a detail in the Mac idiom), `catalyst-ipad-idiom` (the same app and data in the iPad idiom) and `catalyst-settings` (a Mac preferences window of a Catalyst app); content is invented, and the example-site page MUST show the first two one after the other and say how they differ. |
| C7 | The pack's rules MUST add to the inherited ones without repeating them (R-PACK-018.C9; its figures carry swiftui's class, R-PACK-003.C7, and swiftui's check box rules name the Mac idiom), it MUST extend the `trademarks` notice of `swiftui` with Mac Catalyst and UIKit, every new element whose generic sample would show nothing of its job MUST have a `sample`, the conformance corpus MUST hold the cases `catalyst-mac-idiom` and `catalyst-ipad-idiom`, and text in its examples MUST keep at least 3:1 contrast against its ground in light and dark (the tertiary text 45 % black, 42 % white in dark, the success colour light #248a3d). |
| C8 | A `UIColorWell` MUST take its stack's alignment as any control does, so that in a centred stack it stands in the middle as a `UIActivityIndicatorView` does, in both idioms. |
| V1 | The same screen carrying and not carrying `.userInterfaceIdiom(.pad)` shows a switch at 77 % in the first and a check box at 100 % in the second. |

---

### R-PACK-037 — PERQ pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001

**Requirement.** PERQ pack (F-3.C13, SRC-29).

**Rationale.** The PERQ (1980) was the first commercial graphical workstation, loosely after the Alto. POS F.1 is
chosen because the GUI Gallery shows it under PERQemu, so the pack can be compared with real screens; Accent
with the Sapphire window manager was richer but has no reference to compare against (SRC-29#versions). POS is
single-tasking and text based on a bitmapped screen: the pack's desktop is its command screen with the pop-up
menu, its running application DP, the Drawing Package, the one POS program with overlapping, resizable windows.

**As built (#146).** The pictures of PERQemu decided where the first reading differed from them. The face is named
`Fix13`, 9 × 13 pixels, as the Font Editor's panels give its width and height. A DP window is bordered by a band of the
50 % pattern with boxes in three corners, not by a black line, while every other POS program draws a black title band
over a hairline frame, so the pack has both `PerqWindow` and `PosWindow`. The confirmation is one of the Font
Editor's panels, CONFIRM over YES and NO, always on its screen. The buttons' legend has no frame. No picture shows
a check mark, so none is drawn, and none shows a selection in Pepper: it is inverted as DP, the Font Editor and the
directory tree invert theirs. The marks' holder is named after the machine's makers; no page stating the
trademark was found.

**As built (#147).** The pictures corrected C9 too: in DP's picture the window behind, not the one in front, is the
magnified one (the gallery's "top one" is the upper one on the screen), `CONFIRM` is a panel that is always there, not a
box over the letter, and the font's characters are a table, not a row. DP's crossings and corners have a white point
because it draws by inverting, and so does the pack. PERQemu garbles curves, so gates and the rings of inverted pins are
drawn as their whole shapes, and the strip of labels above the font, unreadable in the picture, is read as characters
with their octal codes; both are assumptions, like the inverted selection in Pepper.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's PERQ and PERQemu (POS F.1) pages (SRC-29#refs)).

Built in two issues: #146 the pack and `perq-desktop` (every clause but C9), #147 `perq-running`
and the application mimics (C9). The examples' content (file names, documents, figures) is invented in the
period's manner.

**R-PACK-037.TC-1 — The perq pack and its desktop, automated**

Built by #146, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_perq.py` (`PerqPackTests`): `perq`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C7
   names, the `period` keys of C10 with its glyphs, and the notice of C11 (C1, C2, C3, C7, C10, C11).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `xerox-alto` (R-PACK-008.TC-1 step 6) (C1, C7).
3. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-1: perq …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 768 × 1024 (R-DEV-001.TC-2); in `perq-desktop`,
   the title line a black band across the top with the path, `POS F.1` and the time in white at their
   columns; the log's lines below it, 13 points apart, the prompt an arrowhead of the 50 % pattern; the `Pick a command:`
   menu with its title band, fifteen commands centred, none inverted, the list cut off at the black foot with the scroll
   bar, the scroll cursor on it; nothing but black and white painted; in the element samples, a `PerqWindow` in a
   10-point border of the 50 % pattern with the close, resize and divided boxes in its corners, the later one on top; the
   `ButtonLegend`, unframed, at the bottom left and the status lines right of it; the `ConfirmBox` with YES over NO under
   its band; `OptionBox`, `Pepper` and the Font Editor's grid and table, what is chosen inverted (C4, C5, C6, C7, C8).
4. `PerqPackTests` checks `perq-desktop`'s index entry (`packs: ["perq"]`, device `desktop`, chrome `none`, title
   starting as C8 says), the parts C8 names, and no colour written in the pattern; no logo glyph or mask in the pack; a `trademarks` notice naming PERQ (C8, C11).
5. `period.spec.mjs` and `test_period.py` run for `perq`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C10).
6. The conformance case `perq-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).

**R-PACK-037.TC-2 — The perq pack's running applications and mimics, automated**

Built by #147:

1. `python/tests/test_retro_perq.py` (`PerqPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["perq"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; both DP windows name one file; the Pascal program fits the text's
   width and height; the Font Editor's panel lists its thirteen commands in order, and `ORD` is the octal code of the
   letter `ASC` names, which is its place in the table; `SystemExamplesTests` lists `perq` in its built and
   running packs (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-perq.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
   768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on one drawing, the one in front drawn last,
   the one behind with its pins 24 points apart where the front's are 12 and its chips twice as wide, each with its resize
   box; the front holds at least five chips with their pin names, a gate and 40 wires one point thick, at least three at
   every chip, and a selected name inverted; the button legend at the bottom left and the status lines right of it, below
   the windows; `perq-pepper` shows the title line, the mode, the four held texts and a Pascal program inside the text's
   area, one line inverted and one with the caret; `perq-font-editor` shows the letter's pixels on whole squares of the
   8-point grid and the same letter at an eighth of the size under `CHAR`, the panels right of the grid under their black
   bands, `CONFIRM` between `FIXED WIDTH` and `FONT HT` with nothing picked, the width line as many squares from the
   grid's left side as `WIDTH` says, and the font 15 characters to a row, 45 points a row, the one `ASC` names inverted;
   every icon is a pack glyph or its words (C6, C7, C9, C10).

**R-PACK-037.TC-M1 — The perq pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples,
light and dark) beside the GUI Gallery's PERQ and PERQemu (POS F.1) pages (SRC-29#refs), and confirm that each part the clauses verified here describe is
recognisable — the screen, its windows or panels, menus and command lines, the examples and, through the period
rules, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1); record
any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-25

| | Statement |
|---|---|
| C1 | The pack `perq` MUST imitate the Three Rivers (ICL) PERQ (1980) running the PERQ Operating System, POS F.1, as the reference shows it under PERQemu (SRC-29#versions), with `framework` naming it, `version` "POS F.1", and the import modules `PERQ` and `POS` (an import ignores case, so `Perq` selects the pack too), listed in the Retro group after `xerox-alto` and before `xerox-star` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 768 × 1024 points, the PERQ's portrait display with each pixel one point, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 768 × 1024: a POS program owns the screen), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 768 × 512 points. |
| C3 | Its light tokens MUST paint only black `#000000` and white `#ffffff` (the display was one bit deep, black on white): `desktop`, `bg`, `fg`, `frame`, `title-bg` and `title-fg` (the title line, black with white text), `menu-bg`, `menu-fg`, `hilite-bg` and `hilite-fg` (a highlighted item inverted), `field-bg`, `field-border`, `button-bg`, `button-fg` and `cursor`, and every colour token base sets; text MUST use POS's 9 × 13 fixed-width face (`Fix13`, with `Monaco` first of the monospace fallbacks of `font` and `font-mono`), DP's drawings a face 6 points wide; its dark tokens MUST repeat the light ones, since POS had no dark appearance. |
| C4 | The POS screen (`PerqScreen`) MUST show, inside a hairline black frame 2 points from the screen's edge, the title line (`TitleLine`) across its top — a black band with the current path (`sys:User>Guest>` by default) at its left, `POS F.1` and the boot name from the 40th of its 84 columns and the date and time from the 60th, in white — over the shell's log (`ShellLog`, lines of `ShellLine` 13 points apart: the boot and login messages, commands typed after the prompt, an arrowhead of the 50 % pattern, and their output, a directory listing in columns of 20 characters), the prompt on the last line, followed by an underline caret where the shell waits for typing (`caret: true`; none while the pop-up menu is open). |
| C5 | The pop-up menu (`PopUpMenu`) MUST be drawn as POS draws it: a white column with 2-point black sides, its title (`Pick a command:` by default) in a black band at its top, a wavy rule where the list begins, its commands (`MenuItem`) centred one per line 17 points apart, the highlighted one (`.highlighted()`) inverted, and a black band at its foot with the small scroll bar (a scale in a white box between a down and an up arrow) at the left; given a height, the list is cut off at the foot; it opens where it is placed, over the log, and `scrollCursor: true` hangs the scroll-shaped cursor on the scroll bar. |
| C6 | A window of DP (`PerqWindow`) MUST be a white rectangle in a 10-point border of the 50 % pattern, with the close box (a cross) at its upper left corner, the resize box (a small box within a box) at its upper right, a divided box at its lower left, and the drawing's file name and grid (`grid=3`) in white gaps of the lower border; windows overlap in the order they are written; a window may show its drawing at twice the size, its letters unchanged (`variant: .magnified`); the legend of the tablet puck's four buttons (`ButtonLegend`, unframed: four actions joined by lines to a diamond of dots) sits at the bottom left of the screen and the program's status lines (`StatusLine`) along the bottom. A window of any other POS program (`PosWindow`) MUST be a white rectangle with a hairline black frame under a black band with its title in white at the left; an option of the Font Editor (`OptionBox`) and the confirmation (`ConfirmBox`, titled `CONFIRM` by default, with `YES` over `NO`) MUST be such boxes, the choice in force or picked inverted. |
| C7 | The pack MUST define at least `PerqScreen`, `TitleLine`, `ShellLog`, `ShellLine`, `PopUpMenu`, `MenuItem`, `PosWindow`, `OptionBox`, `ConfirmBox`, `PerqWindow`, `ButtonLegend`, `StatusLine`, `DrawingPackage` (DP's screen: its windows of a drawing, the legend and the status lines) with `CircuitChip` and `PinRow`, `LogicGate` (`.and`, `.nand`, `.or`, `.nor`), `CircuitSymbol` (`.ground`, `.ring`, `.connector`, `.handle`), `SignalName` and `Wire` (one point thick and drawn by inverting, as DP draws, so that the point where two wires cross is white), `Pepper` (the Pepper editor: the title line, `PepperStatus` with the mode and the texts held to search for, replace, killed and selected (`PepperField`), and `PepperFile`, the file's name and a black bar on a band of the 50 % pattern over the text beside its margin, `PepperLine`, the mouse's selection inverted) and `FontEditor` (the Font Editor: `FontGrid`, one character enlarged as `FontPixels` on a grid of 8-point squares, `FontWidthLine`, the dotted line of its width with a round handle at its foot, its option boxes and menu of commands, `ArrowPad`, the four arrows that move the character, and `FontLabels`, a strip of small labels, over `FontTable`, the font's characters (`FontChar`) 15 to a row, the one being edited inverted), and the modifiers `.highlighted()` and `.selected()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job. |
| C8 | As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["perq"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "PERQ POS: " and naming the program it shows: `perq-desktop` (the POS screen after logging in: the title line, the disk mounting and login log, a `DIRECTORY` listing, and the `Pick a command:` pop-up menu open with ?, COMPILE, FORTRAN, COPY, DELETE, DETAILS, DIRECTORY, HELP, DISMOUNT, EDIT, FLOPPY, LINK, LOGIN, MOUNT and PATH, in that order, the list cut off at the last, none highlighted, the cursor standing on the scroll bar as a scroll). |
| C9 | The gallery MUST show, after `perq-desktop`, `perq-running` (DP, the Drawing Package, with two overlapping windows on one drawing, a logic circuit — chips as boxes with their pin names, a gate, and the wires between them — the window behind showing a part of it at twice the size with its letters unchanged, the one in front the whole, a selected wire's name inverted, the button legend at the bottom left and the status lines) and the application mimics `perq-pepper` (a Pascal program open in Pepper, one line selected and inverted, held by `Select`, the caret a black triangle after another) and `perq-font-editor` (the Font Editor: a capital letter enlarged on its grid beside the dotted line of its width, the command panel and the option panels at the right with `CONFIRM` between `FIXED WIDTH` and `FONT HT`, neither answer picked, the letter at its own size under `CHAR`, and below a strip of labels the font's characters 15 to a row from the code 0, the letter being edited inverted) (SRC-29#versions); in each, colours come from the pack's tokens; the example site's PERQ page MUST show `perq-desktop` and `perq-running`. |
| C10 | The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons POS drew a counterpart for (the pointer, the scroll cursor and the arrows) to the pack's own 16 × 16 pixel glyphs (`pointer`, `scrollCursor`, `arrowRight`, `arrowLeft`, `arrowUp` and `arrowDown`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; and every shared example of `shared/patterns/` shown in the POS forms with no variant or omission (R-PACK-031.C6): a segmented control as framed words with the chosen one inverted, a switch as a framed box inverted when on, a search field as a framed field, a toast as a framed box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as black-framed white boxes (mine inverted), and an icon-only button whose icon is written as its word as a framed button as wide as the word. |
| C11 | No logo MUST be drawn: the command screen, DP, Pepper and the Font Editor show none (the PERQ wordmark appears only in the slides of POS's demonstration, which the pack does not imitate; ADR-16), and the pack MUST declare a `trademarks` notice naming PERQ and its makers, Three Rivers Computer Corporation, later PERQ Systems Corporation (R-PACK-008.C11, C13). |
| C12 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `perq-screen` rendering `perq-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only black and white, and they are faithful to POS F.1 and its programs. |

---

### R-PACK-042 — Fluent UI React v9 pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Fluent UI React v9 pack (F-3.C20, SRC-31).

**Rationale.** Office add-ins and Teams apps are web pages built with Fluent UI React, whose density, radii and themes
differ from WinUI's, which the `fluent` pack draws. It extends `base`, not `fluent`: the component names and nearly all rules
differ.

Built in two issues: the pack with `fluent-web-teams-tab` (#174), then the Office add-in, the administration page and the shared examples looked at in light, dark and wide letters (#175).

**R-PACK-042.TC-1 — The pack, automated**

1. `FluentWebPackTests` and `FluentWebIconTests` (`python/tests/test_fluent_web.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`typescript/tests/browser/fluent-web.spec.mjs`), light and dark: `fluent-web-teams-tab` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `fluent-web-teams-tab` exists and both variants match it. The same file renders `Button`, a focused `Input` and a `TabList` in `fluent-web` and their counterparts (`TextBox`, `SelectorBar`) in `fluent` and finds C9's differences (V1).

**R-PACK-042.TC-2 — The pack's examples**

The gallery's Examples tab for the pack lists `fluent-web-teams-tab`, `fluent-web-office-addin` and `fluent-web-admin` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.

Automated in `typescript/tests/browser/fluent-web.spec.mjs` ("TC-2", twice: the fonts of the machine and wide letters):
the order, no diagnostic, every figure in the pack and its primary buttons in the brand fill, no text cut and no
scrolling in the three own examples, the Office add-in's Word title bar and mark, ribbon, the sheet 24 points below the
ribbon on the canvas and the task pane from the ribbon to the window's foot and edge, the administration page's drawer,
breadcrumb, two message bars, toolbar and five users with their presence, every example's text at AA (the contrast
helper, nothing skipped) and nothing fetched; and in `python/tests/test_fluent_web.py` (`test_own_examples`,
`test_office_page_on_its_canvas`, `test_shared_views_readable_in_dark`, `test_site_page_and_roadmap`): each own
example's parts and clean render in both appearances, the rules behind them, and the example site page with the first
two.

**R-PACK-042.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Fluent UI React's component documentation (https://react.fluentui.dev), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `fluent-web` MUST imitate Microsoft's Fluent UI React v9, the web form of Fluent 2, with `framework` naming it, `version` "9", and the import modules `FluentWeb`, `FluentUIReact` and `FluentReactComponents` (`FluentUI` stays the `fluent` pack's), listed in the Web group. |
| C2 | Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`. |
| C3 | Its tokens MUST be Fluent UI's web light and web dark themes (neutral, brand and status colours, radii of 2, 4, 6 and 8 points, the six shadows, the type ramp with a 14-point body in the Segoe UI stack), taken from `@fluentui/tokens`; the modifier `.theme(.teams)` on the screen (or `FluentProvider(theme: .teams)`) MUST switch to the Teams light or dark theme, its brand ramp and its neutrals, as tokens `teams-*` the stylesheet puts in place of the web ones. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records (Fluent's dark red text on the dark surface, 4.2:1; the away presence's yellow in light and the busy presence's red in dark, below 3:1 though told apart by their icons' shapes); the colours the kit does not set (annotation callouts, a chart's text on its slices, the Office applications' colours, and in the shared views the kit has no component for, a calendar's selected day heading and a stat's fall, drawn in the brand's text colour and the palette's red text) MUST be chosen to keep AA. |
| C4 | The pack MUST offer the kit's components under their own names over existing roles, at least: `FluentProvider`, `Button` (primary, outline, subtle, transparent; small, medium, large), `CompoundButton`, `SplitButton`, `MenuButton`, `ToggleButton`, `Toolbar`, `ToolbarButton`, `Input`, `SearchBox`, `Textarea`, `Field`, `Combobox`, `Dropdown`, `Option`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`, `Slider`, `SpinButton`, `DatePicker`, `TagPicker`, `Tag`, `InteractionTag`, `Avatar`, `AvatarGroup`, `Persona`, `PresenceBadge`, `Badge`, `CounterBadge`, `Card`, `CardHeader`, `CardFooter`, `DataGrid`, `Table`, `List`, `Tree`, `TreeItem`, `Accordion`, `AccordionItem`, `TabList`, `Tab`, `Nav`, `NavItem`, `NavDrawer`, `Drawer`, `Breadcrumb`, `Dialog`, `Popover`, `TeachingPopover`, `Menu`, `MenuItem`, `MessageBar`, `Toast`, `Tooltip`, `ProgressBar`, `Spinner`, `Skeleton`, `Divider`, `Link`, `Image`, `Rating`, `Carousel`, and the surfaces `TeamsShell` (the Teams application's rail and title bar), `OfficeShell` (an Office application's ribbon and document) and `TaskPane`; each whose generic sample would show nothing of its job MUST have a `sample`; it MAY add more of the kit's names (`ToolbarDivider`, `TagPickerInput`, `CardPreview`, `NavCategory`, `NavSectionHeader`, `MenuDivider`, `MenuGroupHeader`, `CarouselSlide`, the typography presets `Display` to `Caption2`) and, for the hosts, `RailItem`, `ChannelHeader` and `Page` (the document inside `OfficeShell`); a `Persona` MUST show an avatar of its own name with its `presence:` (the list item role draws `avatar: true` as the initials of the item's title). |
| C5 | The icons the core vocabulary and the pack's examples name MUST be Fluent System Icons (regular and filled), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet, through a partial generated from the files and a record of each file's path in the package and SHA-256; the pack's own names (Fluent's, such as `people_team` or `chat_filled`) MUST resolve to the same files, and a person's presence MUST be drawn by Fluent's presence icons; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4). |
| C6 | `TeamsShell` and `OfficeShell` MUST draw the application's mark (Teams; Word, Excel or PowerPoint), drawn anew in the pack's stylesheet, and the pack MUST declare a `trademarks` notice naming Microsoft, Fluent, Teams, Office and the applications whose marks it draws. |
| C7 | The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["fluent-web"]`: `fluent-web-teams-tab` (a project tab inside Teams: the rail, the channel header and tabs, a data grid with presence badges), `fluent-web-office-addin` (a task pane add-in beside a document) and `fluent-web-admin` (an administration page with a navigation drawer, a command toolbar, message bars and a data grid); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style. |
| C8 | Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9). |
| C9 | A control MUST keep Fluent's web forms where they differ from WinUI's (`fluent`): the darker bottom stroke of a focused input as a 2-point brand underline, a selected tab's brand underline, a 32-point medium control; and the conformance corpus MUST hold the case `fluent-web-teams-tab`. |
| V1 | The same `Button`, `Input` and `TabList` in `fluent-web` and their counterparts in `fluent` differ as C9 says. |

---

### R-PACK-038 — Visi On pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001

**Requirement.** Visi On pack (F-3.C13, SRC-29).

**Rationale.** Visi On was the first GUI for the IBM PC, shown in 1982 and released at the end of 1983 just before
the Macintosh. Its look is its own: a striped desktop, a global command line along the bottom instead of menus,
windows whose interiors are black with white text under white title bars and command lines, the VisiCorp V on
every application's window, and closed windows kept as boxes in the upper right. The CGA's 640 × 200 screen is shown 640 ×
400, each pixel two points tall, as the GUI Gallery shows it (SRC-29#versions). The V is VisiCorp's logo and is
drawn from SVG with a trademark notice (ADR-16 as revised); no source was found for
the holder of the marks after VisiCorp, which merged with Paladin Software in 1985, so the notice says so.

**As built (#148).** The GUI Gallery's pictures decided where the first reading differed from them. A vertical rule
is two pixels wide, so rules are equally thick both ways. The V belongs to applications only: Services, Archives,
Help and windows the user has named carry none. A closed window is one line; what looked like a kind below the name
is a second closed window. The prompt and command lines are black on white like the title bar, and Word's status
fields the reverse, white on black. The global commands follow one another four characters apart from the left edge.
A chosen Calc cell inverts its headings too. The V is one shape at every size; the small V of the pictures has
gaps in its strokes from the CGA's coarse pixels, which are not imitated.

**As built (#149).** Archives is nearly as wide as the screen, as the GUI Gallery's picture has it, so that all its
commands can be read; the Services window behind it is the one cut off. Cutting at a window's edge stays. Visi On Graph
marked a line's points with symbols: the pictures show the cross and the star of two series, and the third's slanted
cross (and those after it) are made up in the same manner. Word wraps at the ruler's `R`, not at the window's right
margin. Calc's layout follows the brochure of Visi On Calc, with the commands of `Enter`; no picture shows a formula on the
entry line, so its form, `Value:   D3+D4+D5`, is a reading.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's Visi On pages (SRC-29#refs)).

Built in two issues: #148 the pack and `visi-on-desktop` (every clause but C9), #149 `visi-on-running`
and the application mimics (C9). The examples' content (file names, documents, figures) is invented in the
period's manner.

**R-PACK-038.TC-1 — The visi-on pack and its desktop, automated**

Built by #148, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): `visi-on`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C7
   names, the `period` keys of C11 with its glyphs, and the notice of C10 (C1, C2, C3, C7, C11, C10).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `lisa` (R-PACK-008.TC-1 step 6) (C1, C7).
3. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-1: visi-on …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 640 × 400 (R-DEV-001.TC-2); in `visi-on-desktop`,
   the desktop's
   vertical black and white stripes; the global command line along the bottom under its rule, its eight commands black on
   white at their places; the Services window, inactive, and Archives over it with its frame doubled, both at the picture's places, every command of Archives inside its window, each with a white
   title bar without the V, a black interior, and the prompt and command lines black on white below; the applications
   after the V, 16 points apart, then `Archives` after a blank line, without it; Archives' path and its one selected line
   inverted; nothing but black and white painted; in the element samples, two `ClosedWindow`s stacked in the upper right,
   sharing a rule; a chosen command inverted; Word's status fields, ruler and text between its margins; Calc's lettered and
   numbered grid with one cell and its headings inverted; Graph's hatched areas and legend; the V drawn through the
   `--mkd-visi-logo` mask at least 12 points tall, and nothing fetched (C2, C3, C4, C5, C6, C7, C8, C10).
4. `VisiOnPackTests` checks `visi-on-desktop`'s index entry (`packs: ["visi-on"]`, device `desktop`, chrome `none`, title
   starting as C8 says), the parts C8 names, and no colour written in the pattern; the V of C10 drawn from the pack's own SVG mask with no network request, on an application's title bar, Services item and closed window; a `trademarks` notice naming Visi On, VisiCorp and the V logo (C8, C10).
5. `period.spec.mjs` and `test_period.py` run for `visi-on`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.TC-1) (C11).
6. The conformance case `visi-on-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).

**R-PACK-038.TC-2 — The visi-on pack's running applications and mimics, automated**

Built by #149:

1. `python/tests/test_retro_visi_on.py` (`VisiOnPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["visi-on"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, every window but the last `.inactive()`, rendering light and dark without a diagnostic and writing no colour;
   the graph has three named series of as many points as labels; the budget's totals, its last line and the selected
   cell are the sums the rows and the formula give; the example site's page for the pack holds the bodies of the
   desktop and the running example; `SystemExamplesTests` lists `visi-on` in its built and running packs
   (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-visi-on.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
   640 × 400 screen and paints only black and white, with every window inside the screen above the global command line
   and the active one, alone, drawn last; every icon is a pack glyph or its words; `visi-on-running` shows Word, Graph
   and Services overlapping with Services active, Calc closed in the upper right, three white lines whose points carry
   their series' own symbol, the same three on the legend's keys, the value axis with its ticks, the lines clear of
   Services and the legend inside the window; `visi-on-word` shows the status fields, the ruler and the text filling the
   screen above the global command line, wrapped at 65 characters, the caret on the line the fields name;
   `visi-on-calc` shows the selected cell, column D and row 6 inverted, the formula on the entry line, no row cut off and
   every command inside the window, with Word and Services closed beside it (C9, C11).

**R-PACK-038.TC-M1 — The visi-on pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples,
light and dark) beside the GUI Gallery's Visi On pages (SRC-29#refs), and confirm that each part the clauses verified here describe is
recognisable — the screen, its windows or panels, menus and command lines, the examples and, through the period
rules, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1); record
any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-25

| | Statement |
|---|---|
| C1 | The pack `visi-on` MUST imitate VisiCorp Visi On 1.0 (1983) with its Applications Manager (SRC-29#versions), with `framework` naming it, `version` "Visi On 1.0", and the import modules `VisiOn`, `VisiCorp` and `ApplicationsManager`, listed in the Retro group after `lisa` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 640 × 400 points, showing the IBM PC's 640 × 200 CGA screen with each pixel one point wide and two points tall (rules two points thick either way: Visi On drew a horizontal one one pixel and a vertical one two pixels thick), with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 640 × 400), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 640 × 400 points. |
| C3 | Its light tokens MUST paint only black `#000000` and white `#ffffff` (the CGA's high-resolution mode was one bit deep): `desktop` (the striped desktop: vertical black and white lines, one point each), `bg` and `fg` (a window's interior, white text on black), `frame`, `title-bg` and `title-fg` (the title bar, black text on white), `menu-bg` and `menu-fg` (a command line, black on white), `hilite-bg` and `hilite-fg` (a chosen command inverted), `field-bg`, `field-border` and `cursor`, and every colour token base sets; text MUST use a fixed-width font of the CGA's 8-point advance (`font` and `font-mono`, `Menlo` first, ending in monospace fallbacks), stretched to the CGA's height, a character standing in a cell of 8 × 16 points, in the pack's own elements; its dark tokens MUST repeat the light ones, since Visi On had no dark appearance. |
| C4 | The screen (`VisiOnScreen`) MUST show the striped desktop with the global command line (`GlobalCommands`) along its bottom — a 2-point black rule over 20 points of white with `HELP`, `CLOSE`, `OPEN`, `FULL`, `FRAME`, `OPTIONS`, `TRANSFER` and `STOP` in black, the first 8 points from the left edge and each four characters after the one before; a command picked is inverted, and `message:` adds the line above it in which Visi On asks for the next step — and MUST stack the closed windows it holds (`ClosedWindow`: a framed white box of one line, 94 × 24 points, with the window's name, after the V if it is an application's, cut off at the box's edge) without `.offset(x:y:)` down the upper right corner, each sharing the rule of the one above. |
| C5 | A window (`VisiOnWindow`) MUST be drawn as Visi On draws it: a 2-point black frame with a 2-point white border inside it, the title bar (white, 20 points, the title in black at its left, after the V of C10 if the window is an application's: the default, left out with `variant: .system`), the interior black with its content in white, and below the interior, black on white, 20 points each with a 2-point rule between them, the window's prompt line (`prompt:`) and its command line (`commands:`, given as a closure of `Command`s: two characters apart, cut off at the window's edge, the chosen one inverted, `.highlighted()`; without it, the commands of the application the window imitates), the active window drawn last with its frame and border doubled and every other one `.inactive()`; `variant: .full` (the command FULL) fills the screen above the global command line without frame or title bar; windows overlap in the order they are written, or are framed side by side as `FRAME` tiles them. |
| C6 | The Services window (`ServicesWindow`) MUST list the installed applications (`ServiceItem`), one per 16-point line, each after the V, then, after a blank line and without the V, `Archives` (`variant: .system`), with the prompt `Services` and the commands `start install remove Printing Drives messages exit`; `Archives` (the file manager) MUST show under its title the path, inverted (`[ARCHIVES]/` by default), and list `[ NEW ]`, folders and documents with their names, kinds and dates in columns (the kind from the 15th character, the date from the 29th), the selected one inverted across the window, with the commands `new-folder copy move rename split discard External quit.`; Visi On Word's window MUST show its status fields (Overtype, Page, Line, Text and Document, each white on a black box in a white line) above a ruler, black on white, of dots, digits and tab stops (`T`) from `L` to `R`, and the text on 22-point lines wrapped at the ruler's `R` (65 characters) or the window's edge, between two white margins with a mark after each paragraph in the right one, and Visi On Calc's a grid of lettered columns and numbered rows, black on white, the selected cell and its column's and row's headings inverted, a label running on over an empty cell to its right, over the line that names the cell and its value, white on black. |
| C7 | The pack MUST define at least `VisiOnScreen`, `GlobalCommands`, `Command`, `VisiOnWindow`, `ClosedWindow`, `ServicesWindow`, `ServiceItem`, `Archives`, `ArchiveItem`, `HelpTopic` (a subject of the Help window after its triangle), `WordWindow` (Visi On Word: the status fields, the ruler and the text), `WordStatus`, `Ruler`, `WordText` with `WordParagraph`, `CalcWindow` (Visi On Calc) with `CalcSheet` (the grid with its cell entry line), `GraphWindow` (Visi On Graph: a chart in white lines and hatching on black with its legend), `VisiLogo` and `Pointer`, and the modifiers `.highlighted()`, `.selected()` and `.inactive()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job. |
| C8 | As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["visi-on"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "Visi On: " and naming what it shows: `visi-on-desktop` (the striped desktop with the global command line, the Services window, and Archives open on the user's documents, 592 × 234 points at (40, 53) as the GUI Gallery's picture has it, its eight commands readable in full, over the Services window at (10, 122), whose prompt and commands show below it and are cut off at its own edge). |
| C9 | The gallery MUST show, after `visi-on-desktop`, `visi-on-running` (Word with a letter, Graph with a line chart of three series and its legend, and the Services window overlapping, Services active, Calc and its worksheet closed in the upper right) and the application mimics `visi-on-word` (a letter in Visi On Word, `variant: .full`, filling the screen above the global command line, with bold, italic and underlined text and the caret on the line the status fields name) and `visi-on-calc` (a budget in Visi On Calc whose sums are right, one cell selected and its formula on the entry line, with the prompt `Calc/Enter` and the commands `value label name edit blank import replicate goto`, Word and Services closed in the upper right) (SRC-29#versions); in each, exactly one window is active and drawn last, every window lies inside the screen above the global command line, and colours come from the pack's tokens; the example site's Visi On page MUST show `visi-on-desktop` and `visi-on-running`. |
| C10 | The VisiCorp V — the slanted brush-stroke V before every application's name — MUST be drawn from SVG in the pack's own stylesheet (`--mkd-visi-logo`, masking the glyph `visiLogo` painted in the current colour), never fetched (ADR-16.D4), on the title bar, Services item and closed window of every application (Visi On's own windows — Services, Archives and Help — and those the user has named carry none), and `VisiLogo()` drawing it alone; the pack MUST declare a `trademarks` notice naming Visi On, VisiCorp and the V logo and VisiCorp, their original holder, and saying that today's holder is unconfirmed (R-PACK-008.C11, C13). |
| C11 | The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons Visi On drew a counterpart for (the pointer, the help topic's triangle and the arrows) to the pack's own glyphs (`visiLogo`, `pointer`, `triangle`, `arrowRight`, `arrowLeft`, `arrowUp` and `arrowDown`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; charts in white lines and hatching on black, as Visi On Graph drew them: an upright value axis with a short tick at each value and no grid, and each point of a line under its series' symbol, an upright cross for the first and a star for the second, which the legend repeats on a piece of the line; and every shared example of `shared/patterns/` shown in Visi On's forms with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.C6): a segmented control as a command line of framed words, each after a small square mark (R-PACK-031.C5), with the chosen command inverted, a switch as a framed field inverted when on, a search field as a white field, a toast as a framed message line in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed boxes (mine inverted), and an icon-only button whose icon is written as its word as a command. |
| C12 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `visi-on-screen` rendering `visi-on-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only black and white with the V on every window, and they are faithful to Visi On 1.0. |

---

### R-PACK-043 — Ionic pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-DEV-001

**Requirement.** Ionic pack (F-3.C20, SRC-31).

**Rationale.** An Ionic app ships one source that looks native on both phones. Its two modes are chosen by the platform, so
the pack lets the device form choose them, and shows both from one block's text.

**Group.** Its default device is a phone, so it is listed with the mobile packs (R-PACK-012.C5), although the roadmap page
listed it under Web.

Built in two issues: the pack with both `ionic-tabs-*` examples, then `ionic-split-pane` and the shared examples.

**R-PACK-043.TC-1 — The pack, automated**

1. `python/tests/test_ionic.py` `IonicPackTests` and `IonicIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface has the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it, Ionic's own shortfalls named and still short; the Ionicons are the
   package's files byte for byte (SHA-256), outline in the iOS mode and sharp in the Material mode, with their licence.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Mobile group directly after `android` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test `typescript/tests/browser/ionic.spec.mjs`, light and dark: `ionic-tabs-ios` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow, and so does `ionic-tabs-md` in the Material mode; the text of the elements and of
   both examples keeps its contrast; the conformance cases `ionic-tabs-ios` and `ionic-tabs-md` exist and both variants
   match them.
4. Browser test: one source at `phone` and `phone-android` draws the differences C9 names, and `.mode(_:)` overrides the
   form.

**R-PACK-043.TC-2 — The pack's examples**

1. `python/tests/test_ionic.py` `IonicPackTests`: the three own examples in order with their devices, the split pane's
   parts and menu rules, the core's controls, fields, pickers, cards and lists sharing the rules of Ionic's own, the named red and green, the ink of each named colour at AA, and the
   accordion's chevron (down when closed, up when open).
2. Browser test `typescript/tests/browser/ionic.spec.mjs`: the gallery's Examples tab for the pack lists `ionic-tabs-ios`,
   `ionic-tabs-md` and `ionic-split-pane` before the shared examples, each rendering without a diagnostic and without
   overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); the split pane shows the parts C7
   names; every shared example renders in the pack without a diagnostic in its form's mode and, with `.mode(_:)`, in the
   other one, its switches in the mode's form and its text at WCAG 2.2 AA but for Ionic's own
   shortfalls, which only Ionic's elements have (C3).
3. Browser test, light and dark and both modes: a core text field, secure field, editor, picker, date picker, card, group box,
   list and graphical date picker have the computed form of `IonInput`, `IonTextarea`, `IonSelect`, `IonCard`, `IonList` and
   `IonDatetime`; an error is told in the danger colour; text in each of the core's named colours, on the page and on a card,
   reads at AA, and a green fill, shape and `IonBadge` keep Ionic's success.

**R-PACK-043.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Ionic's component documentation in both modes (https://ionicframework.com/docs/components), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `ionic` MUST imitate the Ionic Framework 9 in both its modes, with `framework` naming it, `version` "9", and the import modules `Ionic`, `IonicReact`, `IonicAngular` and `IonicVue`, listed in the Mobile group. |
| C2 | Its default device MUST be `phone` with chrome `ios`, drawing Ionic's `ios` mode, as `phone-landscape`, `tablet` and `tablet-portrait` (chrome `ipados`) do; the device form `phone-android` (412 × 915, chrome `android`), which the pack's `sizes` adds, and `desktop` and `wide` (chrome `browser`) MUST draw its `md` mode; the modifier `.mode(.ios)` or `.mode(.md)` on the screen MUST override the form's mode. |
| C3 | Its tokens MUST be Ionic's default palette (primary, secondary, tertiary, success, warning, danger, light, medium, dark with their shades and tints) in light and dark, taken from `@ionic/core`, with each mode's sizes and fonts. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records. Text an author colours with one of the core's named colours (`.foregroundStyle(.green)`) is not a component of the kit: in each of them, and in `success` and `warning`, it MUST keep that contrast with an ink of its own, as a key figure's rise MUST, while fills, shapes and Ionic's own components keep Ionic's colour. |
| C4 | The pack MUST offer the kit's components under their own names over existing roles, at least: `IonApp`, `IonHeader`, `IonToolbar`, `IonTitle` (small, large), `IonButtons`, `IonBackButton`, `IonMenuButton`, `IonContent`, `IonFooter`, `IonTabs`, `IonTabBar`, `IonTabButton`, `IonMenu`, `IonSplitPane`, `IonGrid`, `IonRow`, `IonCol`, `IonList` (inset), `IonListHeader`, `IonItem`, `IonItemDivider`, `IonItemSliding`, `IonItemOption`, `IonLabel`, `IonNote`, `IonCard`, `IonCardHeader`, `IonCardTitle`, `IonCardSubtitle`, `IonCardContent`, `IonButton` (solid, outline, clear), `IonFab`, `IonFabButton`, `IonInput`, `IonTextarea`, `IonSearchbar`, `IonSelect`, `IonCheckbox`, `IonRadioGroup`, `IonRadio`, `IonToggle`, `IonRange`, `IonSegment`, `IonSegmentButton`, `IonDatetime`, `IonChip`, `IonBadge`, `IonAvatar`, `IonThumbnail`, `IonImg`, `IonIcon`, `IonProgressBar`, `IonSpinner`, `IonSkeletonText`, `IonRefresher`, `IonAccordion`, `IonAccordionGroup`, `IonBreadcrumbs`, `IonAlert`, `IonActionSheet`, `IonModal` (card, sheet), `IonPopover`, `IonToast` and `IonLoading`; each whose generic sample would show nothing of its job MUST have a `sample`. |
| C5 | The icons the core vocabulary and the pack's examples name MUST be Ionicons (outline in `ios` mode, sharp or filled in `md` mode), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4). |
| C6 | The pack MUST declare a `trademarks` notice for each mark it draws, and none when it draws none. |
| C7 | The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["ionic"]`: `ionic-tabs-ios` (a travel app with a large title, a card list and a tab bar, at `phone`), `ionic-tabs-md` (the same source at `phone-android`) and `ionic-split-pane` (a mail app at `tablet` in the iOS mode: the menu with its account, mailboxes and labels at 28 % of the width, at least 270 points, beside the inbox and its toolbar, the selected mailbox in the primary colour, unread messages marked by a dot and no menu button); application content is invented (ADR-16.C2), the example-site page MUST show the first two one after the other, and every shared example MUST render in the pack without a diagnostic in either mode, its controls in the kit's style: the core's buttons, switches, check boxes, radio buttons, sliders, segmented controls, chips, breadcrumbs, accordions, floating buttons, text fields, search fields, pickers, date pickers, cards and lists drawn as Ionic's in both modes, and the named red and green as its danger and success colours where they fill. |
| C8 | Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9). |
| C9 | Every element of C4 MUST draw both modes where Ionic does (the header's centred title and translucent bar against the left title and shadow, the tab bar, buttons, toggles, inputs, alerts, action sheets, segments), and the conformance corpus MUST hold the cases `ionic-tabs-ios` and `ionic-tabs-md`. |
| V1 | One source at `phone` and `phone-android` shows a centred title and an iOS switch in the first and a leading title and a Material switch in the second. |

---

### R-PACK-039 — Sun NeWS pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001

**Requirement.** Sun NeWS pack (F-3.C13, SRC-30).

**Rationale.** NeWS was Sun's window system programmed in PostScript, by James Gosling and David Rosenthal: first
released in October 1986, a year before X11. Its look is spare and its own: white windows with wide plain borders
and italic titles, a circular close control, centred serif menus with `=>` for a submenu and a hard grey shadow,
and a round clock with no window around it, because a NeWS canvas could have any shape. Version 1.1 is imitated, not
the later X11/NeWS server of OpenWindows, whose desktop is OPEN LOOK (SRC-30#version). The colours, borders and
sizes were read from the pixels of a capture of NeWS 1.1 on a Sun 3/60; the palette is that screen's colour map,
without the few greys it adds.

The manuals settle what the capture leaves open. The yellow disc of the fancy clock is a fixed mark at twelve, not a
second hand, and its hands are 35 and 20 of the clock's 100 units long (the source of `roundclock`); the items of the
toolkit are drawn from the manual's figures. The load average is empty in the capture, an idle machine, and so it is
in every example of the pack. A pull-right menu popped up where the mouse was; here it stands at a fixed place, 30 points back
from its parent's right edge.

**As built (#151).** Backgammon is Sun's `gammontool` (`newsdemos(6)`), whose own manual page, `gammontool(6)` of
SunOS 4.1.3 (`https://man.freebsd.org/cgi/man.cgi?query=gammontool&sektion=6&manpath=SunOS+4.1.3`), settles the game:
the two message lines tell whose turn it is and any error, the player's pieces run from the top right to the bottom
right, and scores are kept, so the numbers beside the names are the score and not pieces borne off (the capture has a 1
with all fifteen of its pieces on the board). The page places the dice on the player's half and the doubling cube on the bar, but
neither it nor the capture shows how they look; the examples therefore stand between two rolls, undoubled, with no
piece on the bar. The wording of the message between rolls is not documented either and follows the capture's. The session
in `news-terminal` uses only operators and methods the NeWS manual documents; `/reshape` counts from the lower left corner.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the reference capture and the manuals (SRC-30#refs)).

Built in two issues: #150 the pack and `news-desktop` (every clause but C10), #151 `news-running` and the
application mimics (C10). The examples' content (host names, sessions, scores) is invented in the period's manner,
and the scanned photograph in the reference is not reproduced.

**R-PACK-039.TC-1 — The news pack and its desktop, automated**

Built by #150, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/retro_helpers.py`, and
`SystemExamplesTests` in `python/tests/test_retro_packs.py` for R-PACK-008.TC-2):

1. `python/tests/test_retro_news.py` (`NewsPackTests`): `news`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token base sets
   set, the dark ones the same) and the fonts, every element and modifier C8 names, the `period` keys of C11 with
   its glyphs and exactly the 225 colours, and the notice of C13 (C1, C2, C3, C8, C11, C13).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `geos` (R-PACK-008.TC-1 step 6) (C1, C8).
3. `typescript/tests/browser/retro-news.spec.mjs` (test "TC-1: news …"), light and dark, through computed styles and
   element geometry: the `desktop` frame's content is 1152 × 900 (R-DEV-001.TC-2) on `#3f9fbf`; a LiteWindow's
   14-point white border inside and outside 1-point black outlines, its italic title centred at the top, the close
   control at the top left and the stretch control at the bottom right, with no shadow; the Console's two 16-point
   scroll bars with arrows and a trough; the root menu's seven centred items ending in `=>`, its 2-point outline and
   8-point `#7f7f7f` shadow, the chosen item white on black, its open submenus overlapping it and the pointer on the
   innermost chosen item; the round clock with no window, its hands at the time given
   and the mark at twelve; the Backgammon board's 24 points; the toolkit's items; the icon 64 points square; unpositioned icons along the
   bottom edge (C2, C3, C4, C5, C6, C7, C8).
4. `NewsPackTests` checks `news-desktop`'s index entry (`packs: ["news"]`, device `desktop`, chrome `none`, title
   starting as C9 says), the parts C9 names, and no colour written in the pattern; no Sun logo glyph or mask exists in
   the pack; its `trademarks` notice names Sun, NeWS and SunView (C9, C13).
5. `period.spec.mjs` and `test_period.py` run for `news`: a shared example shown in the pack paints only the palette's
   colours, shows only the pack's own icons or the fallback words, and draws the controls C12 names in their Lite
   forms, with no variant or omission (R-PACK-031.TC-1) (C11, C12).
6. The conformance case `news-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C14).

**R-PACK-039.TC-2 — The news pack's running applications and mimics, automated**

Built by #151:

1. `python/tests/test_retro_news.py` (`NewsPackTests`): the pack's own examples are, in index order, those C9 and C10
   name, each with `packs: ["news"]`, device `desktop`, chrome `none` and its title, holding the parts C10 names,
   rendering light and dark without a diagnostic and writing no colour but a circle's stroke in the text's; the two
   Backgammon boards are those that listed rolls and moves, each checked against the dice and the other side's points,
   give from the starting position; the `psh` session is balanced, prints what its operators give, and the title, place,
   size and circles of its window are the program's; the sizes `df` prints add up; the board's doc speaks of the score; the
   example site's page for the pack holds
   the bodies of the desktop and the running example; `SystemExamplesTests` lists `news` in its built and running
   packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-news.spec.mjs` (test "TC-2: news …"), light and dark: each example fills the
   1152 × 900 screen and paints only the palette; `news-running` shows the terminal overlapping Backgammon and drawn
   after it, with the Color Cube, the Console, the load average and the clock, each where the capture has it; it and
   `news-backgammon` show nine capsule buttons in two rows, the message under them inside the 93-point panel, 24 points,
   the bar and 15 pieces a side; a terminal holds 80 characters of 7 points a line, black, from its left edge; `news-terminal` shows the `psh`
   session in the fixed-width font in front of the window it made, whose twelve circles lie inside it and pass through its
   middle; in each, every window lies inside the screen and
   the window in use is drawn last; every icon is a pack glyph or its words (C10, C11).

**R-PACK-039.TC-M1 — The news pack looks like the real system**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light
and dark) beside the reference capture of NeWS 1.1 and the figures of the NeWS Book (SRC-30#refs), and confirm that
each part the clauses verified here describe is recognisable — the screen, its windows, controls, scroll bars, icons,
menus and clock, the examples and, through the period rules, the shared calendar, chat, dashboard, settings, product
page and kanban board (R-PACK-031.TC-M1); record any difference in the issue as a finding (fixed in the same issue,
or a follow-up bug citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-25

| | Statement |
|---|---|
| C1 | The pack `news` MUST imitate Sun's NeWS 1.1 (1988) with the Lite toolkit (SRC-30#version), with `framework` naming it, `version` "NeWS 1.1", and the import modules `NeWS`, `SunNeWS` and `LiteToolkit`, listed in the Retro group after `geos` (R-PACK-008.C9). |
| C2 | Its default device MUST be `desktop` at 1152 × 900 points, the whole workstation screen, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 1152 × 900), the screen content exactly that size (R-DEV-001.C4), and chrome `window` on a `window` device of 640 × 480 points drawn as a LiteWindow (C4). |
| C3 | Its light tokens MUST take their values from the reference capture (SRC-30#refs): `desktop` `#3f9fbf`, `bg` `#ffffff` and `fg` `#000000` (windows, menus and controls), `frame` `#000000`, `menu-bg` `#ffffff`, `menu-fg` `#000000`, `menu-shadow` `#7f7f7f`, `hilite-bg` `#000000` and `hilite-fg` `#ffffff` (a chosen menu item), `trough` `#bfbfbf`, `clock-rim` `#bfbfbf`, `clock-hand` `#7f9fff`, `clock-mark` `#ffff00`, `board` `#bf9f7f`, `board-point` `#7f3f00`, `piece-light` `#bf7f00` and `piece-dark` `#3f1f00`, and every colour token base sets; text MUST use a Times-style serif font (`font` starting with `Times` and ending in serif fallbacks), italic in window titles, and terminals a Courier-style fixed-width font (`font-mono`); its dark tokens MUST repeat the light ones, since NeWS had no dark appearance. |
| C4 | A window (`LiteWindow`, the `window` device chrome, and the windows of the pack's applications) MUST be drawn as the Lite toolkit draws it: a 1-point black outline, a 14-point white border on all four sides, and the client area inside it in its own 1-point black outline; the title centred in the top border in 12-point italic; the circular close control (two curved arrows) over the top left corner, and the stretch control (a solid 2-point angle with a dotted one inside it) in the bottom right corner; no title bar fill, shadow, or minimise or maximise button; the active window MUST be told only by being drawn last, since the reference shows no other mark. |
| C5 | A scrolling window (`ScrollWindow`) MUST replace the right and the bottom border by a 16-point scroll bar each: a `trough` track between black rules, a white outlined arrow with a heavier shaded edge in a 16-point box ruled off at each end, and a white box 18 points along the track and 16 across as the thumb, meeting at the stretch control; the thumbs MUST stand at the start, and with `variant: .end` (the default of `Console`) the vertical one at the end. |
| C6 | A menu (`LiteMenu`) MUST be a white box with a 2-point black outline and an 8-point solid `menu-shadow` shadow offset to the right and down, its items 17 points high and centred in the 14-point serif font inside a 6-point margin, an item that opens a submenu (`.submenu()`, or one holding a menu) followed by ` =>`, the chosen one (`.highlighted()`) white on black; an open pull-right menu MUST overlap the right end of its parent, its top about level with the chosen item, and the innermost chosen item alone MUST carry the menu's pointer, a black right arrow outlined in white, over its left end. |
| C7 | The screen (`NewsDesktop`) MUST show the plain `desktop` colour with the windows, clocks, icons and menus it holds, and MUST line up the closed windows it holds (`LiteIcon`: a 64-point white square in a 1-point black outline with its picture above a rule and its name below it; also what `.closed()` draws a window as) without `.position(x:y:)` or `.offset(x:y:)` along its bottom edge from the left, as the root menu's Tidy does; everything else it holds MUST be placed from its top left corner by `.offset(x:y:)`; `RootMenu` MUST show by default the items Applications, Demos, All Windows, SunView1, User Interface, Repair and Exit NeWS, each opening a submenu. |
| C8 | The pack MUST define at least `NewsDesktop`, `LiteWindow`, `ScrollWindow`, `LiteIcon`, `LiteMenu`, `MenuItem`, `RootMenu`, `Terminal` (psterm: a LiteWindow titled "sun terminal emulator" by default, its text black in the fixed-width font from the left edge of the client area, 80 characters by 34 lines at 592 × 547 points, the cursor a black block), `Console` (a ScrollWindow titled "Console"), `RoundClock` (the fancy clock: a round white face in a wide `clock-rim` ring directly on the desktop, with no window, two broad pointed `clock-hand` hands set by `hour:` and `minute:`, and a fixed `clock-mark` disc on the rim at twelve; `variant: .plain` the plain clock with twelve ticks and thin hands), `LoadAverage` (a LiteWindow with the load as a graph over its middle rule), `LiteButton` (a capsule in a 1-point black outline), `Backgammon` (its panel of buttons and two message lines over the board, whose left edge names each player with the score), `ColorCube` (32 hues across, 10 saturations down, as the 225 colours show them) and `ItemPanel` (the toolkit's items, their labels bold: `LiteButton`; `CycleItem`, a square check box whose check stands out of it; `ArrayItem`, choices in one frame with the chosen one white on black; `SliderItem`, a thin line with the value over a mark that hangs from it; `TextItem`, the text on a rule; `MessageItem`), and the modifiers `.highlighted()`, `.submenu()` and `.closed()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job. |
| C9 | As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["news"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "NeWS: " and naming what it shows: `news-desktop` (the desktop with the Console, the load average, the fancy clock and a closed terminal's icon, and the root menu open through Applications and Clocks, one clock chosen; the root menu is the launcher NeWS had in place of a file manager). |
| C10 | The gallery MUST show, after `news-desktop`, `news-running` (a terminal with a session in front of Backgammon, with the Color Cube, the Console, the load average and the clock) and the application mimics `news-backgammon` (Sun's Backgammon during a game, its nine buttons, the player's colour and the line telling whose turn it is over the 24 points, the empty bar and the 15 pieces of each side, between two rolls) and `news-terminal` (a shell session in psterm showing the program and output of a short PostScript `psh` session, in front of the window that session made, which has the title, place and size the program gives it and shows what it draws) (SRC-30#refs); both positions on the board MUST be reachable by legal moves; in each, every window lies inside the screen, the window in use is drawn last, and colours come from the pack's tokens; the example site's NeWS page MUST show `news-desktop` and `news-running`. |
| C11 | The pack MUST declare its period (R-PACK-031): `palette` the 225 colours of the reference's colour map, every combination of red and blue from `00`, `3f`, `7f`, `bf` and `ff` with green from `00`, `1f`, `3f`, `5f`, `7f`, `9f`, `bf`, `df` and `ff`, the same in both appearances; `icons` mapping the shared icons NeWS drew a counterpart for to the pack's own glyphs (at least `closeControl`, `stretchControl`, `workstation`, `pointer`, `arrowUp`, `arrowDown`, `arrowLeft` and `arrowRight`); `iconFallback` `"text"`; and `imagery` `"dither-palette"`. |
| C12 | Every shared example of `shared/patterns/` MUST be shown in `news` in the Lite toolkit's forms with no variant or omission (R-PACK-031.C6): buttons as capsules, a segmented control as a framed row of choices each with a radio mark (which `ArrayItem` lacks), the chosen one white on black, a switch as a check box, text and search fields as their text on a rule, a toast as a LiteWindow centred in the screen, and avatars, tags, chips, calendar events, banners and message bubbles as white boxes in 1-point black outlines. |
| C13 | The pack MUST NOT draw a Sun logo, since the reference shows none, and MUST declare a `trademarks` notice naming Sun, NeWS and SunView and their holder, Sun Microsystems, Inc., since 2010 part of Oracle (R-PACK-008.C13). |
| C14 | Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `news-screen` rendering `news-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file. |
| V1 | The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only the palette of C11, and they are faithful to the reference capture of NeWS 1.1. |

---

### R-PACK-044 — Chakra UI v3 pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Chakra UI v3 pack (F-3.C20, SRC-31).

**Rationale.** Product teams that use neither Material UI nor shadcn/ui often use Chakra or Mantine. Version 3 changed the
component names and the theme's semantic tokens, so the pack follows 3 only.

Built in two issues: the pack with `chakra-dashboard`, then the other examples and the shared ones.

**R-PACK-044.TC-1 — The pack, automated**

1. `python/tests/test_chakra.py` `ChakraPackTests` and `ChakraIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples its clauses name, and no notice; each palette's rule and `colorPalette` as an argument, a modifier and on a
   container; text on each surface has the contrast of WCAG 2.2 AA in light and dark, Chakra's own shortfalls named and
   still short; the Lucide icons are the package's files byte for byte (SHA-256), with their licence.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test `typescript/tests/browser/chakra.spec.mjs`, light and dark: `chakra-dashboard` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the text of the elements and of the dashboard keeps its contrast; V1 and the other
   button variants on a container's palette; the sizes `2xs` to `2xl` of a button, an input and an avatar; the conformance
   case `chakra-dashboard` exists and both variants match it.

**R-PACK-044.TC-2 — The pack's examples**

1. `python/tests/test_chakra.py` `ChakraPackTests`: the three own examples in order with their device, chrome and parts,
   nothing fetched; every shared example without a diagnostic, light and dark; a required field's star, a card's addon
   and a text's `fontWeight:` reach the drawing; the example site's page holds the first two.
2. Browser test `typescript/tests/browser/chakra.spec.mjs`, light and dark, also in a Linux reader's wider fonts
   (`wide-fonts.mjs`): the Examples tab lists `chakra-dashboard`, `chakra-checkout` and `chakra-settings` before the
   shared examples, each without a diagnostic and without overflow; the checkout's steps, radio cards, required fields
   and summary; the settings page's tabs, fields, switches and action bar clear of the fields; every shared example
   without a diagnostic, its buttons, fields, switches, check boxes, cards, list titles and steppers in the kit's sizes
   and corners, "Delete account" red on the subtle fill; all text of all examples at WCAG 2.2 AA.

**R-PACK-044.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Chakra UI's component documentation (https://chakra-ui.com/docs), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `chakra` MUST imitate Chakra UI v3 (React), with `framework` naming it, `version` "3", and the import modules `Chakra`, `ChakraUI` and `ChakraReact`, listed in the Web group. |
| C2 | Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`. |
| C3 | Its tokens MUST be Chakra's default theme, taken from `@chakra-ui/react`: its semantic colours (`bg`, `bg.subtle`, `bg.muted`, `fg`, `fg.muted`, `border`, and each palette's solid, subtle, muted, emphasized and contrast roles), radii, shadows and the Inter font stack (not bundled) in light and dark; the modifier `.colorPalette(_:)` MUST recolour a component, or everything below a container, in one of Chakra's palettes (gray, red, orange, yellow, green, teal, blue, cyan, purple, pink). A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records. |
| C4 | The pack MUST offer the kit's components under their own names over existing roles, at least: `Button` (solid, subtle, surface, outline, ghost, plain), `IconButton`, `CloseButton`, `ButtonGroup`, `Input`, `InputGroup`, `Textarea`, `Field`, `Fieldset`, `NumberInput`, `PinInput`, `PasswordInput`, `Select`, `NativeSelect`, `Combobox`, `Checkbox`, `CheckboxCard`, `RadioGroup`, `RadioCard`, `Switch`, `Slider`, `SegmentGroup`, `FileUpload`, `ColorPicker`, `Editable`, `RatingGroup`, `TagsInput`, `Card`, `Table`, `DataList`, `Stat`, `Timeline`, `List`, `Tabs`, `Accordion`, `Collapsible`, `Breadcrumb`, `Pagination`, `Steps`, `TreeView`, `Menu`, `Dialog`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Toast`, `ActionBar`, `Alert`, `EmptyState`, `Progress`, `ProgressCircle`, `Spinner`, `Skeleton`, `Badge`, `Tag`, `Status`, `Avatar`, `AvatarGroup`, `Kbd`, `Code`, `Blockquote`, `Highlight`, `Heading`, `Text`, `Link`, `Separator`, `Stack`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`. |
| C5 | The icons the core vocabulary and the pack's examples name MUST be Lucide's, which Chakra's documentation uses, copied unchanged from its package under its licence (ISC, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4). |
| C6 | The pack MUST draw no logo of Chakra UI and no other mark in its elements, so it needs no `trademarks` notice; one is added if that changes (R-PACK-008.C11). |
| C7 | The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["chakra"]`: `chakra-dashboard` (a product team's dashboard: stats, a table with statuses, a timeline), `chakra-checkout` (a checkout at its delivery step: the steps, the address in required fields, the delivery methods as radio cards with their price in the card's addon, and an order summary) and `chakra-settings` (a workspace's settings: tabs, fields, switches, a radio group and an action bar for the unsaved changes); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style: the core's buttons and fields 40 points high, its switches, check boxes, cards, lists and steppers drawn as Chakra's, and a text colour given to a button readable on its fill. |
| C8 | Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9). |
| C9 | A component's variants and sizes (`xs` to `2xl` where Chakra has them) MUST be told apart as Chakra does, and the conformance corpus MUST hold the case `chakra-dashboard`. |
| V1 | `Button("Save").colorPalette(.teal)` is solid teal with Chakra's contrast colour, and `.variant(.outline)` draws its outline form. |

---

### R-PACK-045 — Mantine pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018

**Requirement.** Mantine pack (F-3.C20, SRC-31).

**Rationale.** As for `chakra` (R-PACK-044): a popular kit with its own application shell, palettes and component names. The
two are separate packs because neither names nor looks agree.

Built in two issues: the pack with `mantine-app-shell`, then the other examples and the shared ones.

Mantine's `Stepper` is a row of steps; the vocabulary's number stepper keeps its drawing in the pack by R-EVAL-004.C13.

**R-PACK-045.TC-1 — The pack, automated**

1. `python/tests/test_mantine.py` `MantinePackTests` and `MantineIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples its clauses name, and no notice; each of the fourteen palettes' ten shades and its rule, `color` as an argument and a
   modifier, `.radius(_:)` from `xs` to `xl`; text on each surface has the contrast of WCAG 2.2 AA in light and dark, Mantine's own
   shortfalls named and still short; an error's message and colour; the Tabler icons are the package's files byte for byte (SHA-256), with their licence.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test `typescript/tests/browser/mantine.spec.mjs`, light and dark: `mantine-app-shell` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the text of the elements and of the app shell keeps its contrast but for pairs of ink and
   ground among the kit's shortfalls; V1, the other button variants and the radii; the sizes `xs` to `xl` of a button, an input, an avatar, a
   switch and a check box; a field in error; the conformance case `mantine-app-shell` exists and both variants match it.

**R-PACK-045.TC-2 — The pack's examples**

1. `python/tests/test_mantine.py` `MantinePackTests`: the three own examples in order with their device, chrome and parts,
   the command palette's shell the app shell's own, nothing fetched; every shared example without a diagnostic, light and
   dark, each `Stepper` in them a number stepper; a month's weeks from Monday; the example site's page holds the first two.
2. Browser test `typescript/tests/browser/mantine.spec.mjs`, light and dark, also in a Linux reader's wider fonts
   (`wide-fonts.mjs`): the Examples tab lists `mantine-app-shell`, `mantine-spotlight` and `mantine-form` before the
   shared examples, each without a diagnostic and without overflow; the command palette centred over the veiled shell
   with its groups, the chosen action filled, its shortcuts and foot; the form's dates in a row, the end date alone in
   error with its message below, its tags and switches; every shared example without a diagnostic, its buttons, fields,
   switches, check boxes, number steppers, steps and cards in the kit's sizes and corners, "Delete account" red on the
   default ground; all text of all examples at WCAG 2.2 AA but for the kit's own shortfalls.

**R-PACK-045.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Mantine's component documentation (https://mantine.dev), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `mantine` MUST imitate Mantine 9 (React), with `framework` naming it, `version` "9", and the import modules `Mantine`, `MantineCore` and `MantineReact`, listed in the Web group. |
| C2 | Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`. |
| C3 | Its tokens MUST be Mantine's default theme, taken from `@mantine/core`: the fourteen ten-shade palettes, blue as the primary colour with shade 6 in light and 8 in dark, the radii, shadows, spacing and the system font stack; the modifier `.color(_:)` MUST recolour a component in one of the palettes and `.radius(_:)` MUST set its radius from `xs` to `xl`. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records. |
| C4 | The pack MUST offer the kit's components under their own names over existing roles, at least: `AppShell`, `AppShellHeader`, `AppShellNavbar`, `AppShellMain`, `Burger`, `NavLink`, `Button` (filled, light, outline, subtle, default, white, transparent, gradient), `ActionIcon`, `CloseButton`, `CopyButton`, `TextInput`, `PasswordInput`, `NumberInput`, `Textarea`, `JsonInput`, `Select`, `MultiSelect`, `Autocomplete`, `TagsInput`, `PillsInput`, `Checkbox`, `Radio`, `Switch`, `Slider`, `RangeSlider`, `SegmentedControl`, `Rating`, `ColorInput`, `FileInput`, `PinInput`, `Chip`, `Fieldset`, `DatePickerInput`, `DatePicker`, `Calendar` (a month's weeks from Monday), `Card`, `Paper`, `Table`, `List`, `Timeline`, `Tabs`, `Accordion`, `Breadcrumbs`, `Pagination`, `Stepper`, `Tree`, `Menu`, `Modal`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Notification`, `Alert`, `Dialog`, `LoadingOverlay`, `Loader`, `Progress`, `RingProgress`, `SemiCircleProgress`, `Skeleton`, `Badge`, `Pill`, `Indicator`, `Avatar`, `ThemeIcon`, `Kbd`, `Code`, `Blockquote`, `Mark`, `Title`, `Text`, `Anchor`, `Divider`, `Spotlight`, `Stack`, `Group`, `SimpleGrid`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`. |
| C5 | The icons the core vocabulary and the pack's examples name MUST be Tabler's, which Mantine's documentation uses, copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4). |
| C6 | The pack MUST draw no logo of Mantine and no other mark in its elements, so it needs no `trademarks` notice; one is added if that changes (R-PACK-008.C11). |
| C7 | The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["mantine"]`: `mantine-app-shell` (an analytics application in an app shell with nested navigation links, ring progress and a table), `mantine-spotlight` (the same shell with the command palette open over it) and `mantine-form` (an event form with date, time, tags and switch inputs, the end date in error); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style: the core's buttons, fields and number steppers (R-EVAL-004.C13) 36 points high, its switches, check boxes, steps and cards drawn as Mantine's. |
| C8 | Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9). |
| C9 | A component's variants, sizes and error state MUST be told apart as Mantine does, and the conformance corpus MUST hold the case `mantine-app-shell`. |
| V1 | `Button("Save").variant(.light).color(.grape)` has Mantine's light grape ground with grape text. |

---

### R-PACK-046 — Flutter pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-003, R-PACK-018, R-DEV-001

**Requirement.** Flutter pack (F-3.C20, SRC-31).

**Rationale.** Flutter draws Material 3 and Cupertino itself, and the `android` and `swiftui` packs already draw both looks.
What a Flutter team misses is its own widget names; the pack adds those and little else.

Built in one issue, the last of SRC-31, which also brings the roadmap page up to date.

**R-PACK-046.TC-1 — The pack, automated**

1. `FlutterPackTests` (`python/tests/test_flutter.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it; the colours Flutter's
   Cupertino widgets set short of it are left out by name. A `Switch` beside a `CupertinoSwitch` keeps its own drawing (V1).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Mobile group directly after `ionic` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`flutter.spec.mjs`), light and dark: `flutter-cupertino` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `flutter-cupertino` exists and both variants match it.
4. `RoadmapPageTests`: the roadmap page says there is no candidate and how a site adds a pack of its own, lists no shipped pack and keeps its three hidden links.

**R-PACK-046.TC-2 — The pack's examples**

The gallery's Examples tab for the pack lists `flutter-counter`, `flutter-material` and `flutter-cupertino` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.

**R-PACK-046.TC-M1 — The pack looks like the original**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Flutter's widget catalogue (https://docs.flutter.dev/ui/widgets), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3 · **Decisions.** ADR-16, ADR-26

| | Statement |
|---|---|
| C1 | The pack `flutter` MUST extend `android` and imitate Flutter's Material 3 and Cupertino widgets, with `framework` naming "Flutter · Material 3 and Cupertino", and the import modules `Flutter`, `FlutterMaterial` and `FlutterCupertino`, listed in the Mobile group. |
| C2 | Its default device MUST be `phone` with chrome `android`; the device form `phone-ios` (393 × 852, chrome `ios`), which its `sizes` adds, MUST draw the same Material widgets in an iPhone's frame, as Flutter does: the widget, not the platform, decides the look; only the `AppBar`'s title is centred there beside fewer than two actions, and `centerTitle:` places it on either form. |
| C3 | The pack MUST be thin: it adds Flutter's widget names over the inherited roles and drawing, and its own rules only where Flutter's widget looks different from Compose's; its Material tokens MUST be the inherited ones but for the default seed colour scheme of Flutter (`Colors.deepPurple`); the Cupertino widgets read iOS's system colours from tokens of their own. |
| C4 | The Material widgets it names MUST be at least those whose name differs from the inherited element's: `AppBar`, `SliverAppBar`, `Drawer`, `NavigationDrawer`, `BottomNavigationBar`, `TabBar`, `TabBarView`, `ListView`, `GridView`, `ListTile`, `SwitchListTile`, `CheckboxListTile`, `RadioListTile`, `ExpansionTile`, `FilledButton`, `TextFormField`, `DropdownMenu`, `DropdownButton`, `SegmentedButton`, `ActionChip`, `ChoiceChip`, `CircleAvatar`, `SnackBar`, `MaterialBanner`, `SimpleDialog`, `BottomSheet`, `Stepper`, `DataTable`, `PopupMenuButton`, `SearchAnchor`, `Padding`, `Center`, `SizedBox`, `Expanded`, `Wrap`, `Stack` (layers its children, as Flutter's does) and `Container`; a `Stepper` given a value and no steps stays the core's number stepper (R-EVAL-004.C13). |
| C5 | The Cupertino widgets MUST be at least `CupertinoPageScaffold`, `CupertinoNavigationBar`, `CupertinoSliverNavigationBar`, `CupertinoTabScaffold`, `CupertinoTabBar`, `CupertinoButton`, `CupertinoTextField`, `CupertinoSearchTextField`, `CupertinoSwitch`, `CupertinoSlider`, `CupertinoSlidingSegmentedControl`, `CupertinoListSection`, `CupertinoListTile`, `CupertinoAlertDialog`, `CupertinoActionSheet`, `CupertinoPicker`, `CupertinoDatePicker`, `CupertinoContextMenu` and `CupertinoActivityIndicator`, drawn as iOS draws them in either device form, their rules shared with `swiftui` through partials (R-PACK-018.C9), which in this pack draw only the elements named `Cupertino…`. |
| C6 | The gallery MUST show the pack's own examples before the shared ones, each a pattern with `"packs": ["flutter"]`: `flutter-counter` (the counter application every new Flutter project starts as, with its own invented text), `flutter-material` (a podcast app at `phone`) and `flutter-cupertino` (a reminders app of Cupertino widgets at `phone-ios`); the example-site page MUST show the last two. |
| C7 | The pack MUST declare a `trademarks` notice naming Flutter with the marks it inherits from `android`, every new element whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `flutter-cupertino`. |
| C8 | When it ships, the example site's roadmap page MUST list no pack that has shipped; while there is no further candidate it MUST say so and how a site adds a pack of its own, and MUST keep its links to the hidden packs. |
| V1 | `CupertinoSwitch` and `Switch` beside each other show iOS's and Material 3's switch at both device forms. |

---

### R-PACK-047 — Platforms of a pack

**Requires:** R-PACK-002, R-PACK-008, R-PACK-012, R-WEB-004, R-DEV-001

**Requirement.** Platforms of a pack (F-3.C22, F-18.C16, SRC-32).

**Rationale.** A pack was listed once, in one group, and its element samples were drawn at `fit`, which for SwiftUI means as
on an iPhone. A framework that spans a Mac, a phone and a watch needs to be found under each and to show each one's controls.

**One pack, not several.** The author's code has one import on every platform, and the device form already decides the look.
Platforms therefore change only how a pack is presented (C3), and the renderer needs only a way to draw a `fit` sample as
another form (C4), which idioms already do for a whole screen (R-PACK-002.C12).

As built (#194): the gallery. The address always names the platform, so a link copied from the default entry stays right
if the pack's default changes; links without it keep working. The entry's facts are the platform's, not the pack's.

As built (#198): the designer. Its one place to choose a pack is the inspector's Mockup tab (R-TOOL-007.C10). The pack is
shown in the toolbar (R-TOOL-003.C10), and it decides what the gallery of elements lists (R-TOOL-004), what Wrap and
Convert suggest (R-EDIT-009.C13) and what a new mockup starts with (R-TOOL-015.C6); all of them read the platform alike.

| Chosen | The mockup's own options afterwards |
|---|---|
| SwiftUI for macOS | `pack: swiftui`, `device: desktop` |
| SwiftUI for iOS and iPadOS | `pack: swiftui`, `device: phone` |
| MUI after SwiftUI for macOS | `pack: mui`; the `device: desktop` that came with macOS goes |

The device already says the platform, so `platform` is not written beside it: a second source of the same fact could
disagree with the first when only the device is changed. It is written only for a pack where two platforms share
a device. `fit` says no platform, so a mockup with `device: fit` and no `platform` counts as the pack's default one, as it
is drawn: choosing `fit` after macOS shows SwiftUI for iOS and iPadOS.

The platform narrows only what is offered. An element it lacks, already in the mockup, pasted, typed or added by name,
renders and is edited as before (C3). The choices of a variant and of a device are not narrowed either.

As built (#211): a shared example on a platform without its device. The six complex layouts name `device: "desktop"`. #194
drew them on the iPhone for iOS and iPadOS, where they were cramped and cut. The named device says how much room a layout
needs, so a platform without it offers the most it has:

| Named by the example | On SwiftUI for iOS and iPadOS | On SwiftUI for macOS |
|---|---|---|
| `desktop` (`mail-client`, `kanban-board`, …) | `tablet`, the widest of its forms | `desktop` |
| none (`sign-in`, `wizard`, …) | the default device, `phone` | the default device, `desktop` |

The platform does not name its wide form: the widths of the pack's forms already say it, so a new platform needs no new key.

**R-PACK-047.TC-1 — The mechanism and the reference, automated**

1. Pack loading in Python and TypeScript: platforms in order, the default one, availability of elements and variants, a child
   pack without its parent's platforms, a pack without platforms unchanged.
2. A `fit` figure with `platform="macos"` has the structure and computed style of the `desktop` form's controls and no frame;
   without the attribute its markup is what it was; an unknown platform warns with the known ones; an element outside its
   platforms renders without a diagnostic.
3. A `platform` without a `device` takes the platform's default device; with a `device` it keeps that device's form.
4. `gen_reference.py --check` passes; `index.json` and the Reference menu list one entry per platform in its group; each page
   lists exactly the elements available there, in the order of C6, names its own platform's version alone, and links to the others.
5. `mockitdown packs` lists the pack once with its platforms. The conformance corpus holds cases for C4 and both variants match.

**R-PACK-047.TC-2 — The gallery and the designer, automated**

1. Browser test: the side panel lists each platform's entry in its group; selecting one shows only its elements, drawn in its
   form, and only its examples; every entry of every pack renders without a diagnostic (R-WEB-004.TC-1).
2. The fragment selects pack and platform and survives a reload; `#pack=<id>` alone selects the default platform.
3. Designer: choosing a platform sets the pack and the default device, and the gallery of elements lists that platform's.

Steps 1 and 2 (#194): `typescript/tests/unit/gallery-platforms.test.ts` (the entry an address opens; each platform's
elements in its Reference page's order, variants, samples and examples; the device of a shared example the platform lacks,
by the forms' widths, #211) and
`typescript/tests/browser/gallery-platforms.spec.mjs` (SwiftUI for macOS in the Desktop group with Mac elements, variants
and examples first; every platform in its group, one entry marked; on iOS the six desktop layouts on `tablet`, with no part
running out sideways, and the other shared examples on `phone`, the source naming the device (#211); the
address, reload and Back; the menu of a narrow window). Every entry without a diagnostic: `gallery-packs.spec.mjs`.

Step 3 (#198): `typescript/tests/unit/designer-platforms.test.ts` (the choices in the groups of `index.json`; what a
choice writes and removes, and its undo; `platform` written only where pack and device would mean another platform; a
`swiftui` mockup with `device="desktop"` counted as macOS and saved as it was; the elements of the gallery, of Wrap and
of Convert; the device of a new mockup) and `typescript/tests/browser/designer-platforms.spec.mjs` (in the designer:
SwiftUI for macOS chosen in the Mockup tab, the gallery's Mac elements drawn with `platform`, undo; the label and the
keyboard; an element the platform lacks kept, and added by name; a Blank mockup on the active one's platform; the flat
list without the index; every choice in its group when the index is read before the packs, #234; the toolbar's pack
on one line in a narrow window).

**Realizes.** F-3, F-18

| | Statement |
|---|---|
| C1 | A `pack.json` MAY name the pack's platforms in `platforms`, an ordered object from a platform's id to its `name`, its `group` (the title of the group it is listed in) and its `devices` (device forms of the pack, the platform's default first), MAY say with `version` what the pack imitates on it (absent: the pack's `version`), MAY give with `samples` the samples of elements, own or inherited, that need one of this platform's own, and MAY say with `sharedExamples: false` that the shared examples are not offered for it (C7); the first platform is the pack's default. A pack without `platforms` MUST be presented as before, and a child pack MUST NOT inherit its parent's. |
| C2 | An element, and a variant of an element, MAY name the platforms it is available on; one that names none is available on all of them. A platform MAY name inherited elements it leaves out. |
| C3 | Availability MUST only decide what a platform's entry presents: an element used on a platform it is not available on MUST render as before, without a diagnostic. |
| C4 | The figure attribute `platform` (in a fence, and on `mockitdown-mockup`) MUST give the mockup the platform's default device when `device` is absent, and MUST draw a `fit` figure as the platform's default form is drawn, without its frame, size or chrome; another `device` written beside it keeps its own form. An id the pack does not name MUST warn, naming the known ones, and be ignored. A mockup without the attribute MUST render exactly as before. |
| C5 | `shared/reference/<pack>.json` MUST carry the pack's platforms, with the `version` of one that names its own and `shared_examples: false` where the shared examples are not offered, each element's and variant's availability and, where it differs, each element's sample on a platform, and `shared/reference/index.json` MUST list, beside each group's `packs`, its entries in display order, each naming its pack and, for a pack with platforms, its platform and name. `mockitdown packs` MUST go on listing the pack once, its platforms named in the text and the JSON output. |
| C6 | The Reference section MUST have one page and one menu entry per platform, in the platform's group, the page listing the elements available on that platform, those available on no other platform first, with its devices, the version it imitates (the framework's name and that platform's own version, no other platform's), and every mockup drawn with that `platform`; the default platform's page keeps the address `reference/<pack>.md`, another's is `reference/<pack>-<platform>.md`. Each page MUST link to the pack's other platforms and say that all share one import. |
| C7 | The gallery's side panel MUST list one entry per platform in the platform's group, and selecting one MUST show that platform's name and devices, the elements available on it in the order of C6 with the variants available there, drawn with that `platform`, and the pack's own examples whose device is one of the platform's, then, unless its `sharedExamples` is false, the shared examples; a shared example that names a device the platform does not have is drawn on the platform's widest device form where the named device is wider than the platform's default one, else on that default one, the widths being those of the pack's device forms. |
| C8 | The selected platform MUST be reflected in the fragment as `platform=<id>` beside `pack=<id>` for every pack with platforms, its default platform included; a fragment without it, or with one the pack does not name, MUST select the pack's default platform. `window.packGallery.select` MUST accept a platform beside the pack, and `renderAll()` MUST render the selected platform's entry. |
| C9 | Where the designer lets its user choose the pack, it MUST offer one choice per platform in the groups of C5 (written `<pack>/<platform>`, a pack without platforms by its id), choosing one setting the pack and the platform's default device; its gallery of elements (R-TOOL-004) MUST list the elements available on the platform of the mockup's device, drawn with that `platform`. |
| C10 | Both renderers MUST give the same result for C1 to C4, in the conformance corpus. |
| C11 | A choice of C9 MUST be one undo step that writes `pack` and `device` to the mockup's own options and no `platform`, except where the pack and the device would mean another platform, when it MUST write `platform` too; a mockup's platform MUST be read from its options and code (its `platform` where that has the mockup's device, else the platform that has the device, else its `platform`, else the pack's default one), so that a mockup saved without `platform` is shown on its platform and saved unchanged. |
| C12 | Choosing a pack without platforms, or any pack by its id alone, MUST set `pack` and remove from the mockup's own options a `platform` the pack does not name, a `device` other than `fit` the pack has no form for, and the `device` that is the default of the platform left. |
| V1 | One mockup of a button, a toggle and a picker at `fit` shows iOS controls without `platform` and macOS controls with `platform="macos"`. |

---

### R-PACK-048 — SwiftUI by platform

**Requires:** R-PACK-047, R-PACK-014, R-DEV-010, R-DEV-011

**Requirement.** SwiftUI by platform (F-3.C23, F-18.C16, SRC-32).

**Rationale.** The pack held the controls of five systems behind one entry under Mobile. Each platform now has an entry that
shows what it offers and nothing it does not (C2), and macOS and watchOS gain the components they lacked (C3, C4).

**Why the shared examples stop at iOS and macOS (C6).** A kanban board or an admin console does not fit a watch, and on a TV
or a headset it would show a layout nobody builds there.

**The Mac look without `platform` (C8, C11).** At `desktop` and `wide` the pack drew some controls as iOS does: a blue label for a
plain button, a switch for a toggle, a bottom sheet and a floating tab bar. No Mac app looks like that, so the Mac's look holds
there with or without `platform`, and mockups drawn at these forms changed with #195.

**The rest of the Mac's controls (C8, C11, C16, C17).** As built (#212). Dates, inline pickers, alerts and a few smaller
controls still looked like an iPhone's. They were compared with what SwiftUI and AppKit themselves draw off screen on macOS
27.2.1, one release after the macOS 26 the pack imitates, in windows that are not active (2026-12-16):

| Element | Drawn until #212 | What the Mac draws |
|---|---|---|
| `DatePicker` | grey capsules; a month as wide as a phone's | a field and a separate small stepper; a month about 140 points wide, with a clock |
| `Picker`, `.inline` and `.radioGroup` in a form | rows with a check mark | radio buttons, the label beside the first |
| `Toggle`, `.switch` in a `.columns` form | a check box | the switch in the controls column, its label in the other |
| `Alert`, `ConfirmationDialog` | a centred glass card | 260 points wide, icon and text leading, a filled default button |
| `Stepper`, `ColorPicker`, `DisclosureGroup`, `HelpLink` | − and +, a disc, a trailing chevron, a link | arrows, a capsule, a leading chevron, a round "?" button |

Mockups at `desktop` and `wide` that hold one of these controls changed, in `swiftui` and, through the
Mac idiom, in `catalyst` (R-PACK-041.C2). Phones and tablets changed only in a `.columns` form, whose button had stood among
the labels.

**Boxes, labels and measures of the Mac (C18).** As built (#215), compared in the same way with real controls of macOS 27.2.1
(2026-12-16). Until then a `.grouped` form and a `GroupBox` stood on the iPhone's grey, the label of a `GroupBox` was inside its
box, labels stood above or at the far edge from their controls, some with a colon, and gauges, progress bars, tags, tips and
calendars had a phone's size. The graphical `DatePicker` now has the Mac's clock, drawn by the date style `monthAndClock`.
Mockups at `desktop` and `wide` that hold one of these changed again, in `swiftui` and in `catalyst`'s Mac idiom.

Found right, or without a counterpart to compare: a Mac's `Gauge` is a thick bar; a `NavigationLink` in a `.grouped` form has a
chevron; a window's `TabView` is a capsule in its title bar; the `.page` style and `Toast` do not exist on a Mac; "Save As:" and
"Tags:" in a file panel are AppKit's own labels and keep their colons. Push buttons stay the capsules of macOS 26.

**`OpenPanel` and `SavePanel` (C3, C10).** SwiftUI has only the modifiers; the pack names the panels so that a mockup can show
them open.

**The watch (C4, C13 to C15).** As built (#196), checked against Apple's documentation and the pictures of the Human Interface
Guidelines on 2026-12-15. Apple's names decide: a notification is `WKNotificationScene`, the scene SwiftUI documents, and
`NowPlayingView` is a view of WatchKit, not of SwiftUI. Sizes and places of the notification, the slider, the date wheels, the
alert, the action sheet and the progress indicators are measured on the pictures. Apple shows no picture of `NowPlayingView`,
`TextFieldLink`, `.carousel`, a watch's text field or stepper; those follow Apple's text and the watch's other controls. The
guidelines' page on steppers says they are not supported in watchOS, while SwiftUI's `Stepper` lists watchOS 9 and later: the
pack goes by the API (C2) and draws it as the slider's platter with the value in the middle.

**What the entry leaves out.** Inherited elements that no watch app shows, such as a strip of tabs, an app bar, a banner or the
elaborate charts, are left out of the entry (C2), not refused: used in a `watch` mockup they render as before (R-PACK-047.C3).
Most inherited elements have a sample in the watch's size and subject (C5), because the pack's own were written for a phone.

**Smaller faults on a Mac (#216).** Compared with SwiftUI on macOS 27.2: a `ControlGroup` in a window's content is one grey box
24 points tall, the icon buttons without titles, not a glass capsule; the core `Accordion` has a `DisclosureGroup`'s chevron before its
label (C16); the selected row of a `List` that is not a sidebar is an accent rounded rectangle with white text, where it was the grey of
a list without focus; a `NavigationLink` in a `.grouped` form was 10 points shorter than the switches beside it and its separator ran
from another inset; and a `Button` in a `GroupBox` was stretched across the box, where the Mac keeps its width and centres it (C18).

**R-PACK-048.TC-1 — The platforms of swiftui, automated**

1. `pack.json` names the five platforms with their names, groups and devices; every element the pack declares is available on at
   least one; a table in the test, taken from Apple's documentation with its date, fixes the availability of the SwiftUI views.
2. Every element of every entry renders from its sample with its `platform` without a diagnostic, and shows its job.
3. The elements and variants of C3 and C4 have the parts their clause names, at their platform's form, light and dark.
4. The entries' examples are those of C6 and render without a diagnostic or an overflow, also in a Linux reader's wider letters.
5. The markup of every existing swiftui and catalyst conformance case without `platform` is unchanged, but for C4's controls.
6. `python/tests/test_swiftui_mac.py` and the conformance cases `swiftui-mac-settings`, `swiftui-mac-panels`, `swiftui-mac-table`
   and `swiftui-mac-documents`, which the TypeScript renderer reproduces: the title, panes and dimmed buttons of `Settings` and
   `UtilityWindow` (C9); the parts and defaults of both file panels, compact and expanded, their texts escaped (C10); the sort
   mark in both directions and the rows of an open, a closed and a nested disclosure row (C12);
   the field and stepper of a date, the radio buttons of an inline picker, and a menu bar's samples, which show the element (C5, C16).
7. `typescript/tests/browser/swiftui-mac.spec.mjs`, in the letters as they are and in a Linux reader's wider ones: at `desktop`,
   `wide` and `platform="macos"` of `swiftui` and at `desktop` of `catalyst`, the sheet, the tabs, the check box and the push
   button; the links, menus and buttons of a form in both styles; a phone's `.columns` form within the screen, its button among
   the controls (C8, C11); the labels and controls of a `.columns` form, the switch and the radio buttons among them (C16); an
   alert and a confirmation dialog with two and three buttons and with a text field (C17); the two
   new examples with every window and text whole (C6).
8. `python/tests/test_swiftui_watch.py` and the conformance cases `swiftui-watch-controls`, `swiftui-watch-screens`,
   `control-list-carousel` and `control-list-elliptical`, which the TypeScript renderer reproduces: the parts, defaults and
   names of `NowPlayingView` and of both looks of a notification, their texts escaped (C13, C14); the wheels of a date and of a
   time; the watch's markup at the `watch` form alone (C8); every sample of the watchOS entry the watch's own (C5).
9. `typescript/tests/browser/swiftui-watch.spec.mjs`, at `device="watch"` and at `fit` with `platform="watchos"`, light and
   dark: the five examples whole within the display and every sample within its width, also in wider letters (C5, C6); the
   slider, the stepper and the date wheels; the size, the parts and the keys of `NowPlayingView` and of both looks (C13 to C15);
   the rows of the list styles, a `.columns` form and a watch face; a sheet's buttons and wheels (C4).
10. `python/tests/test_swiftui_mac_look.py`, the conformance cases `swiftui-mac-dates` and `catalyst-mac-dates`, which the
    TypeScript renderer reproduces, and `typescript/tests/browser/swiftui-mac-look.spec.mjs`, also in wider letters: the month
    and the clock of a graphical date, each alone and both, and the hands at the picker's time; the page and the boxes of a
    grouped form and a `GroupBox` with its label above; the labels beside their controls; the chevron of a `NavigationLink`; the
    measures of C18; the platform's samples (C5, C18).

11. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, at `desktop` and at `fit` on `macos`, in both letters: a `ControlGroup` 24 points tall with a fill, its icon
    buttons without titles and its text buttons with them, whole; an `Accordion`'s chevron before its title as a `DisclosureGroup`'s (C16);
    the selected row of a `List`, with and without a `Section`, filled and rounded 5 points, its title and icon white, the other row
    without a fill; the three rows of a `.grouped` form, a `NavigationLink` among them, of one height of at least 37 points, the
    link's separator inset 10 points at both ends; a `Button` in a `GroupBox` under half its width and centred (C18).

`typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters: a `NavigationLink` with a destination of words in a Mac form,
automatic and `.grouped`, on `desktop`, at `fit` with `platform="macos"` and in `catalyst`, shows its title and none of its
destination's text, while on a phone the destination stays the row's detail (C18); an `Alert` without an icon on `desktop` and at
`fit` with `platform="macos"` draws its tile with an image, the generic application icon (C17).

**R-PACK-048.TC-2 — The example site's pages, automated**

1. The site builds strictly; each platform's page is in its group; the old anchors of `packs/swiftui.md` exist and link on.

**R-PACK-048.TC-M1 — Compared with the platforms**

1. Open the macOS and watchOS entries beside Apple's Human Interface Guidelines pictures or a device: the new components have
   their shape, sizes and colours; note each difference on the issue.

**Realizes.** F-3, F-18 · **Decisions.** ADR-16

| | Statement |
|---|---|
| C1 | The `swiftui` pack MUST name five platforms: `ios`, "SwiftUI for iOS and iPadOS", in the Mobile group (its default; `phone`, `tablet` and their variants); `macos`, "SwiftUI for macOS", in the Desktop group (`desktop`, `wide`); and `watchos`, "SwiftUI for watchOS" (`watch`), `visionos`, "SwiftUI for visionOS" (`vision`), and `tvos`, "SwiftUI for tvOS" (`tv`), in the group "Watch, TV and headset", listed after Mobile. |
| C2 | The availability of its elements and variants MUST follow the platforms Apple's documentation lists for the SwiftUI view or style each one draws; an element that draws a part of a system (the Dock, the menu bar, the Home Screen, a watch face) MUST be available on the platforms that have it. An inherited core element with no counterpart on a platform MUST be left out there. |
| C3 | For macOS the pack MUST add the elements and variants a Mac app needs and the pack lacks, at least: `Settings` (the settings window with its toolbar of panes), `UtilityWindow`, `OpenPanel` and `SavePanel` (names of the pack's own for AppKit's `NSOpenPanel` and `NSSavePanel`, which `.fileImporter` and `.fileExporter` present on a Mac), `DisclosureTableRow`, a `Table` whose column headers show the sort order, and the button styles `.link`, `.accessoryBar` and `.accessoryBarAction`; each drawn as macOS 26 draws it and available on macOS, and on another platform only where Apple documents it: `DisclosureTableRow` also on iOS, iPadOS and visionOS, the others on macOS alone. |
| C4 | For watchOS the pack MUST add the elements and variants a watch app needs and the pack lacks, at least: `TextFieldLink` (a button that asks for text), the `List` styles `.carousel` and `.elliptical`, `NowPlayingView` (WatchKit's), a notification, `WKNotificationScene`, in its long and its short look, and the app's controls and presentations in the watch's own form at `watch` (R-DEV-011.C33 to C39); each drawn as watchOS 26 draws it, the elements and list styles available on watchOS alone. |
| C5 | Every element presented by a platform's entry MUST have a sample that shows it as that platform uses it; where one sample cannot serve them all, an element MAY have a sample per platform. |
| C6 | The macOS entry MUST show at least five examples of its own, the desktop, running applications, a split-view app with its menu bar, a settings window (`swiftui-mac-settings`) and a document app with a table (`swiftui-mac-documents`) among them; the watchOS entry at least five, a watch face (`swiftui-watch-face`), a workout (`swiftui-watch-workout`), a list app (`swiftui-watch-list`), a notification (`swiftui-watch-notification`) and the Now Playing screen (`swiftui-watch-now-playing`) among them. The shared examples MUST be offered for iOS and macOS and MUST NOT be offered for watchOS, visionOS and tvOS. |
| C7 | The example site's User guide MUST have one page per platform in the platform's group, the macOS page starting with the Mac; `packs/swiftui.md` stays the iOS and iPadOS page and keeps the anchors it had for the sections that move, each pointing to the new page. The pages MUST say that the platforms share one import and how to choose one. |
| C8 | Figures without the `platform` attribute MUST stay as they were, except where C4 changes a control at `watch`, where C11 and C16 to C18 give a control, a box or an alert its Mac look at `desktop` and `wide`, and a `Form` with `.formStyle(.columns)` on a phone or a tablet, which MUST keep within the screen's width and have its buttons, links and menus among the controls. |
| C9 | `Settings` MUST be drawn as a window whose `TabView` is a toolbar of panes, an icon over its name each, the open one on a grey ground, and whose title is the open pane's name unless it gives one of its own; the minimise and zoom buttons of it, and the minimise button of a `UtilityWindow`, whose title bar is lower and its title centred, MUST be dimmed. |
| C10 | `OpenPanel` MUST show the folder it opens on (its first value, default Documents), its `message:`, a sidebar of favourite folders, its content as the list of files, its `accessoryView:`, and Cancel beside a default button named by `prompt:` (Open); `SavePanel` MUST show the file's name (its first value, default Untitled) selected in its field, the tags, and Cancel beside Save: without content the compact panel with its `location:` in a pop-up button, with content the expanded one with the sidebar, the files and a New Folder button. |
| C11 | On the forms `desktop` and `wide`, with and without chrome and `platform`, a `Button`, `PhotosPicker` or `Menu` with no style, outside a bar, a list or a menu, MUST be a push button (grey capsule, 24 points tall, 13-point label); a `Toggle` outside a `.grouped` form MUST be a check box before its label unless it is `.switch`, which stays a switch; a `Sheet`, as an element or a modifier, MUST be a card in front of its dimmed window, as large as its content, without a grabber, its buttons at the bottom right; a `TabView` MUST be a segmented control at the top, in the title bar's row when it is a window's root; and in a `Form` a `Link`, `Menu` or `NavigationLink` MUST stand with the controls, as wide as its title (a `NavigationLink` in a `.grouped` form keeps its row and chevron), a button wider than its title centring it. |
| C12 | A `Table` MUST mark the column named by `sortColumn:` with a chevron, pointing down and announced as descending with `sortOrder: .reverse`, up otherwise; a `DisclosureTableRow(cells:, isExpanded:)` in it MUST show a disclosure triangle before its first cell and, only while expanded, the rows in its braces beneath it, indented by level. |
| C13 | `NowPlayingView` MUST show the title (its first value; "Not Playing" without one), the `artist:`, the keys back, play and forward, the middle one largest with the `progress:` (0 to 1) as a ring around it and showing pause while `isPlaying:`, and beneath them the keys for the output and for more; each key MUST carry its name for a screen reader. |
| C14 | `WKNotificationScene` MUST show in its long look (`.longLook`, the default) a platter with the app's round icon (`systemImage:`) over its top edge, the time it came (`date:`, default now), the title and the `body:` or `message:`, beneath it the buttons in its braces and, last, the system's Dismiss, each a capsule as wide as the platter's text; in its short look (`.shortLook`) the icon large in the middle over the title and the text, without buttons. |
| C15 | A `NowPlayingView` and a `WKNotificationScene` MUST be a watch's whole display: 208 × 248 points at `fit`, the display's content area filled at `watch`, black in both appearances. |
| C16 | On the forms `desktop` and `wide`, with and without chrome and `platform`, a `DatePicker` of style `.automatic` or `.compact` MUST be a bordered field with a small stepper beside it, and one of style `.graphical` a month with a clock (C18); a `Picker` of style `.inline` or `.radioGroup` MUST be radio buttons; a `Stepper` MUST show its arrows one above the other, a `ColorPicker` its colour in a capsule, a `DisclosureGroup` and the core `Accordion` their chevron before their label, a `HelpLink` a round button with a question mark, and a `TextField` or `SecureField` without a style, outside a form and a list, a border; and in a form of the style `.columns` (also by default) a switch, a radio group, a segmented control, a slider and a `LabeledContent` MUST have their label in the column of the labels and their control in the other. |
| C17 | On the same forms an `Alert` and a `ConfirmationDialog` MUST be the Mac's alert: a panel 260 points wide, the app's icon (where the alert gives none, a generic application icon, a grey letter A on a grey tile, never an empty tile), the title and the message at its leading edge, the buttons 28 points tall, two beside each other with Cancel first, or one above the other with Cancel last where there are more or their titles need the width, the default one filled with the accent colour; the text fields among its actions MUST stand bordered above the buttons. |
| C18 | On the same forms the rest of the controls and boxes MUST have the Mac's sizes and places: the page behind a `.grouped` form, a grouped list or a `GroupBox` the window's own colour, the boxes a shade off it and without a border; a `GroupBox`'s label above its box; a `DatePicker` of style `.graphical` its label, a month of six weeks, 140 × 148 points, and a clock of 120 points whose hands show the picker's time, with `displayedComponents: .date` only the month and with `.hourAndMinute` only the clock; the label of a `LabeledContent`, a switch, a slider, a segmented or a palette `Picker` 8 points before its control, the two spread to both edges only in a `.grouped` form; no colon after a label; the chevron of a `NavigationLink` only in a `.grouped` form, and no text of its destination in either form, whose rows, a `NavigationLink` included, are of one height with one separator inset; a `ControlGroup` in a window's content one grey box 24 points tall, its icon buttons without their titles; the selected row of a `List` that is not a sidebar an accent rounded rectangle with white text; a `Button` in a `GroupBox` its own width, centred; a `Gauge` of style `.automatic` or `.linearCapacity` a level bar 16 points tall, its label above and its value below; a `ProgressView` a bar 8 points tall, or a spinner of spokes with its label beneath; a `SignInWithAppleButton` 30 points tall and black in both appearances; and a `Tag`, a `Chip`, a strip of `Tabs`, a `Calendar`, a `TipView`, a `Toast`, an `Inspector` and a core `Dialog` the Mac's smaller text and measures. |
| V1 | The Desktop group lists SwiftUI for macOS, and its Toggle, Picker and Button cards show the Mac's check box, pop-up button and push button. |

---

### R-PACK-031 — Period-faithful examples in system packs

**Requires:** R-PACK-008, R-WEB-004

**Requirement.** An operating-system pack shows shared examples as its system would have: the pack
declares its period once — palette, icons, how pictures look (C1) — and the renderer applies it to every
mockup in the pack (C2, C3); the pack's stylesheet paints only period colours (C4) and draws controls the
system lacked as its nearest control (C5). A shared pattern that cannot be made faithful this way gets a
per-pack variant or is not offered for the pack (C6). The pack's own examples are faithful by
construction (C7).

**As built (#106).** A pack draws its own icons from `glyphs` (C8); `win1`'s are 16 × 16 pixel drawings
(the message-box hand, exclamation, question and asterisk, Calendar, Clock, Calculator, Paint and its
tools). A core icon its `period.icons` does not map becomes text (C9): beside a label it is left out — the
label already names it — and alone it reads as a word or a character (`Settings`, `►`, `+`), from the
`text` map of `shared/icons/icons.json`. Pictures keep their `<img>` and are dithered by an SVG filter the
figure carries (C10), the same markup in both renderers; the filter's levels come from the palette, so
`win1` reduces a photograph to the EGA levels, a 1-bit pack to its two colours and `nextstep`, whose
palette is grey only, to the grey of each pixel in its four greys. The gallery and the
index tests read `variants` and `omit` through one pure module, `typescript/pages/patterns.js` (C6).

**As built (#156).** Each channel is dithered by its own step. Until then all three were dithered by the
step of the channel with the most levels, so in `news` (5 red, 9 green and 5 blue levels) red and blue got half
the pattern they needed and their gradients showed bands; `amiga`, `cde`, `gsos`, `riscos` and `win95` were
affected too. Each channel is reduced by itself, so a picture can show a mix of channel levels that is not itself
one of the palette's colours, unless the palette holds every combination, as `news`'s does.

**As built (#162).** The dither keeps the picture's tone (C12). Until then the step between `n` levels,
`1 / (n − 1)`, was added to a range split into `n` equal parts, and uneven levels were treated as even, so the mean
of a flat area was off by up to 24 of 255 in `win1` and 83 in `win95`'s green, and a tone between `win95`'s 166
and 192 could be drawn with 128. Now each channel's tone is spread first, so that its levels lie at the starts of
equal parts, in a straight line between two levels: 144 in `win95`'s reds is half 128 and half 160, 163 half 160
and half 166. The spread is a table of the tone (C13): two entries for evenly spaced levels (`win1`), 16 for
levels on multiples of 17 (`gsos`, `riscos`), and one per byte where a level lies between two unequal gaps off any
coarser grid (`win95`, `cde`), which makes those packs' filters about 3 KB longer. The levels themselves were
written to four decimals and truncated by Chromium, so `win95`'s silver `#c0c0c0` came out as `#bfbfbf`; they are
now written to read back exactly. The 4 × 4 tile has 16 thresholds, so a mix is one of 17 proportions and the
mean lies within half a sixteenth of the gap; where a channel has more than 16 levels (`cde`) a part is narrower
than 16 bytes and the proportions coarser.

**Rationale.** SRC-23 asks that calendars, chats and the other shared examples be "degraded" to the
system, and that all examples be faithful to the original. ADR-25 chose pack-level period rules over a
copy of every pattern per pack. The modern systems need no degrading.

**Verification.** TC-1 checks palette and icons in a browser for every example a period pack shows;
TC-2 the index keys; TC-M1 is the side-by-side look.

**R-PACK-031.TC-1 — Period palette, icons and imagery**

Automated, written by the issue that builds the mechanism (#106) and grown by each pack issue:

1. `python/tests/test_period.py`: every operating-system pack of C1 that is shipped and whose own issue
   has declared it (`PENDING` lists the rest) declares `period` with a well-formed `palette`, `icons`
   whose values are among the pack's `glyphs`, `iconFallback` and `imagery`; every declared period is
   well-formed; the modern packs declare none (C1). Three packs written in the test, one per kind of
   rule, and `win1`: `Label("Find", systemImage: "magnifyingglass")` in a pack whose `period.icons` maps
   `magnifyingglass` renders the pack's glyph (`data-icon="period-a:lens"`), in a pack that does not map
   it renders the fallback glyph, and with `"text"` renders the word "Find" and no glyph;
   `Image(systemName: "gear")` alone renders the text "Settings"; an icon-only Button renders its label
   as text (C2, C8, C9). A picture renders as a `span.mkd-picture` and an avatar picture as its initials
   (`placeholder`), through a 1-bit filter with levels `0 1` (`dither-1bit`), through `win1`'s filter with
   levels `0 0.334 0.667 1` and the spread `0 0.753` in both appearances (`dither-palette`), through a filter that first takes the
   picture's grey for a palette of the four greys (`period-d`, `dither-palette`), or unchanged (`photo`), and the
   pack token `--mkd-imagery` names the filter (C3, C10, C11). The same assertions in
   `typescript/tests/unit/period.test.ts`, with the same expected values; the conformance cases
   `period-win1-icons`, `period-win1-imagery` and `period-win1-controls` hold the markup both renderers
   produce. The dither read back from its markup as Chromium draws it
   (`DitherToneTests`, and the same in the unit tests): the spread table linear between its entries and truncated,
   the tile's thresholds added, the discrete part and its level truncated. For every shipped dithering pack, light
   and dark, every level is drawn unmixed and the mean of every tone's 16 pixels is within a sixteenth of the gap
   between the two levels around it plus 2 for `win1`, `win95` and `news`, an eighth plus 2 for the others; for
   `win95`'s reds 144 is half 128 and half 160 and 163 half 160 and half 166; for even levels the spread is two
   entries; for a 1-bit dither the grey is spread from black to white over the two levels; a channel of one level
   always shows it (C12); the table has 2 entries for even levels, 52 for 0, 128, 192, 255 and 256 for levels a few
   bytes apart, and every byte written as a level reads back as itself, truncated or rounded (C13). It failed before
   #162: the functions did not exist, and the old filter's means were off by up to 24 (`win1`) and 83 (`win95`).
2. `typescript/tests/browser/period.spec.mjs`: for every pack declaring a period with a list palette, each
   example its Examples tab shows and every element sample, rendered light and dark: every computed
   `color` (of an element holding text), `background-color`, gradient stop, `border-*-color`,
   `outline-color`, box-shadow colour and SVG `fill`/`stroke` of a visible element or its `::before` and
   `::after`, with alpha 1, is in the palette unless the element is drawn through the picture filter
   (C4); no rendered icon is a glyph of the shared icon set (C2); no `img` is unfiltered unless `imagery`
   is `photo` (C3). It failed before #106 for the shared patterns in `win1`.
3. The same browser test: in every period pack, a `Picker(.segmented)`, a `Toggle`, a `SearchField` and a
   `Toast` render as C5 says: the options' track transparent with no radius and a square, bordered mark
   before each option; the toggle's track square and bordered, its knob not shown; the search field's
   icon not shown, with neither a glyph nor text; the toast with no shadow, a border on every side and
   its centre within 2 points of the screen's (C5).
4. The same browser test, in `news` (5, 9, 5 levels), `amiga` (2, 4, 3) and `win1` (4, 4, 4): a picture of flat
   patches, 64 values of each channel, screenshot; the pixels show exactly the channel's levels, and in every
   channel more than three quarters of the values are drawn as a mix of two levels (C12). Before #156 it was 45 %
   of `news`'s reds and 31 % of `amiga`'s.
5. The same browser test, in `win1` (even levels), `win95` (uneven) and `news` (nearly even): a picture of every
   tone of each channel, 0 to 255, as 8 × 8 patches (the other channels 0), screenshot; every pixel is one of the
   channel's levels, a tone that is a level is drawn as that level alone, and every patch's mean is within a
   sixteenth of the gap between the two levels around its tone plus 2 (C12). It failed before #162 in all three: the
   means were off by up to 24 of 255 in `win1`, 83 in `win95` and 21 in `news`.

**R-PACK-031.TC-2 — Pattern variants and omissions**

`typescript/tests/unit/gallery-helpers.test.ts` (`patternsFor` of `typescript/pages/patterns.js`) with a
hand-written index: an entry with `"variants": {"win1": "x-win1.mockitdown"}` shows that file for `win1`
and the shared file for `win95`; an entry with `"omit": ["nls"]` is not listed for `nls` and is listed
for `win1`. `typescript/tests/browser/gallery-examples.spec.mjs` (TC-12 of R-WEB-004) does the same in
the gallery page, on an index served with such entries. The index tests (`python/tests/test_patterns.py`,
`typescript/tests/unit/patterns.test.ts`) fail on a variant file that is missing or does not render in
its pack without a diagnostic, and on an `omit` or `variants` naming a pack that is not shipped (C6).

**R-PACK-031.TC-M1 — Faithful at a glance**

Manual, by each pack's issue: open the pack in the gallery, Examples tab, light and dark; compare its own
examples and three shared examples (calendar, chat, dashboard) side by side with reference screenshots
of the system (the pack requirement's TC-M1 names them). Nothing appears that the system could not have
shown (C7).

**Realizes.** F-3 · **Decisions.** ADR-25, ADR-16

| | Statement |
|---|---|
| C1 | Every operating-system pack of R-PACK-008.C12 other than `swiftui`, `appkit-classic`, `android`, `fluent`, `gtk` and `kde-plasma` MUST declare in its `pack.json` a `period` object with `palette` (the list of colours the system could show in the mode the pack imitates, as `#rrggbb`, or an object of `light` and `dark` lists when the pack's dark appearance uses other colours, or `"truecolor"` for a system with thousands of colours or more), `icons` (core icon name, as written or as the shared glyph it resolves to → the name of one of the pack's own icons, its `glyphs` of C8) with `iconFallback` (the pack icon, or `"text"`, used for a core icon the map does not name) and `imagery` (`"dither-1bit"`, `"dither-palette"`, `"placeholder"` or `"photo"`). |
| C2 | In a pack with a `period`, the renderer MUST draw a core icon through the pack's `period.icons`, else as `iconFallback` (the icon's accessible name as text when it is `"text"`, C9), never as the shared icon set's glyph. |
| C3 | In a pack with a `period`, an image or avatar picture MUST be drawn as `imagery` says: dithered to black and white (`dither-1bit`), reduced to the period palette (`dither-palette`), replaced by an outlined frame holding the image's label (`placeholder`), or unchanged (`photo`). |
| C4 | In a pack whose `period.palette` is a list, every colour the pack's stylesheet paints for text, backgrounds, borders, outlines, shadows, gradient stops and shape fills and strokes in a rendered mockup MUST be one of the palette's colours for that appearance, a colour that is not fully opaque, or a dither pattern of palette colours (an element drawn through the pack's picture filter of C10). |
| C5 | A pack with a `period` MUST draw each core element its system lacked (for example a segmented control, a switch, a search field with a magnifier, a toast) as the system's nearest control in its own stylesheet (radio buttons, a check box, a plain field, a message box), so no modern affordance shows in a mockup of that pack: a segmented control's options each with a radio mark and no track, a switch as a square box with no knob, a search field with no magnifier, a toast framed on every side, without a shadow and centred in the screen. |
| C6 | An entry of `shared/patterns/index.json` MAY carry `variants` (pack id → pattern file) and `omit` (pack ids); the gallery and every tool that lists examples for a pack MUST show the variant file in place of the pattern for a pack the entry's `variants` names, and MUST NOT offer the pattern for a pack its `omit` names (ADR-25.D2). |
| C7 | Each operating-system pack's own examples (R-PACK-008.C10) MUST show only what the system could show: the system's own windows, menus, icons, fonts and palette, the logos of ADR-16.D1, and invented application content of the period. |
| V1 | A gallery example in `win1` that paints `#6b7280` (a shared pattern's grey) fails TC-1; a `mac-classic` calendar showing the shared magnifier glyph or a colour photograph fails TC-1. |
| C8 | A pack's `pack.json` MAY declare `glyphs`, its own icons (name → SVG markup drawn in a 16 × 16 box), inherited by packs extending it; in any pack the renderer MUST draw an icon whose name is one of the pack's glyphs as that glyph, filled with the current colour, its `data-icon` reading `<pack>:<name>`. |
| C9 | Where `iconFallback` is `"text"`, the renderer MUST leave out an icon that stands beside a visible label (the title of a Label or Button, a field's icons, a tab's or an option's label) and MUST draw any other icon as a `span.mkd-icon--text` holding its text: the label of an icon-only Button or Label, else the element's `accessibilityLabel`, else the text the shared icon table's `text` map gives the icon's glyph, else the glyph's name in words. |
| C10 | The renderer MUST mark the figure of a pack with a `period` with `data-period="true"` and `data-imagery`, and for a dither MUST place in the figure an SVG filter for each appearance it renders (`mkd-imagery-<pack>-<appearance>`: an ordered 4 × 4 dither reducing each colour channel to the levels of that appearance's palette; for `dither-1bit`, the grey picture reduced to the palette's darkest and lightest colours; for a palette of greys only, the grey picture reduced to its greys), named by the pack token `--mkd-imagery`, through which the base stylesheet draws every picture of the frame. |
| C11 | With `imagery: "placeholder"` the renderer MUST draw a picture as a `span.mkd-picture` holding a `span.mkd-picture__label` (the image's alt text, else its name) and an avatar's picture as the avatar's initials. |
| C12 | The picture filter of C10 MUST keep the picture's tone in each colour channel, its levels evenly spaced or not: the channel's tone is first spread so that its `n` levels lie at the starts of `n` equal parts of the byte range, in a straight line between two levels; the 4 × 4 Bayer threshold, below one part's width (`floor(255 / n)` of 255), is added; and the level of the part the sum falls in is drawn. A flat tone between two levels is thus a mix of those two whose mean lies within a sixteenth of the gap between them plus 2 (of 255), within an eighth plus 2 for a channel of more than 16 levels; a tone that is itself a level is drawn as that level alone; a 1-bit dither spreads the picture's grey from black to white over its two levels; and a channel of one level shows that level. |
| C13 | The picture filter of C10 MUST write the spread of C12 as a table of the coarsest of the byte spacings 255, 85, 51, 17, 15, 5, 3 and 1 that a browser's byte table, linear between its entries and truncated, reads back within 1 of the straight line at every byte and exactly at every level, and MUST write each value, a level or a table entry, as thousandths just above the byte it stands for (0 and 255 exactly), so that a byte table that truncates (Chromium) or rounds gives back that byte. |

---

### R-PACK-032 — NLS faithful to the 1968 demonstration

**Requires:** R-PACK-031

**Requirement.** The NLS was a 1968 timesharing system whose screen was a monochrome television picture
of text and line drawings. The pack draws only that (C1, C2), offers none of the shared examples (C3),
and instead shows the screens of the 1968 demonstration the example site already documents (C4): its
"desktop" is the bare display and its "running applications" the shared-screen video session (C5).

**As built.** The display had one character colour at a few brightness levels, so the pack's colours are
the field, the character colour and its intensified level, and the character colour at a lower opacity
for the dimmer levels (C7). Every icon falls back to its text, set in brackets like a command word
(`[SETTINGS]`); a picture is a dashed frame holding its name; charts are outlines; a switch is a square
box marked `x`. The example-site page holds the very text of the gallery patterns, so the page and the
gallery cannot drift apart (C6).

**Rationale.** SRC-23: "the mockups should not render anything that would not have been possible under
the original system (which is majority of examples)", and "examples covering the 1968 demo interfaces
should be included (as in the main docs)".

**Verification.** TC-1.

**R-PACK-032.TC-1 — NLS shows only the 1968 system**

1. `python/tests/test_retro_nls.py` (`NlsPackTests`, expected values written by hand): `test_period` —
   the `nls` period has the palette light `#1d201e`, `#d3d7cf`, `#eef1ea` and dark `#060706`, `#f1f4ee`,
   `#ffffff`, no icon mapped (`icons` empty, no `glyphs`), `iconFallback` `"text"` and `imagery`
   `placeholder` (C2); `test_tokens_are_one_colour_at_its_levels` — every colour token of the core
   vocabulary is set by the pack, and every colour token is a palette colour, transparent, or the
   character, intensified, field or black colour at less than full opacity, in both appearances (C1, C7);
   `test_icons_are_bracketed_words` — an icon renders as `span.mkd-icon--text`, no SVG, and the stylesheet
   brackets it (C1, C7); `test_shared_patterns_omit_nls` — every shared entry of
   `shared/patterns/index.json` omits `nls` (C3); `test_examples` — the ten `nls-` entries of C4 and C5
   exist in the order `nls-desktop`, `nls-running`, then C4's, name only `nls`, show their parts and
   render without a diagnostic in both appearances (C4, C5); `test_samples_show_no_picture_swatch_or_gradient`
   — every element sample of `shared/reference/nls.json` renders without an `img`, a gradient or an inline
   colour, and every token an inline style names is a level of C7 (C1); `test_swatches_are_line_drawings`
   — the stylesheet draws colours, swatches, pictures, chart bars, switches, sliders and progress bars
   (C7); `test_example_site_page_shows_every_example` — `python/examples/site/docs/retro/nls.md` holds
   each pattern file's text and imports no custom component (C6). `SystemExamplesTests` covers `nls`
   (R-PACK-008.TC-2), and the `RetroPackChecks` mixin the samples and the `nls-screen` conformance case.
2. `typescript/tests/browser/period.spec.mjs` (R-PACK-031.TC-1) for `nls`: every example and sample
   paints only palette colours, light and dark, and draws the segmented control, toggle, search field and
   toast as R-PACK-031.C5 says (C1, C2, C7); `typescript/tests/browser/gallery-examples.spec.mjs`
   ("R-PACK-032 TC-1"): the `nls` Examples tab lists exactly the ten `nls-` examples, in index order, and
   `source("calendar")` is `null` (C3, C4, C5).
3. The example-site build (`ZensicalBuildTests`) renders the page of C6 without an error (C6).

Manual: compare `nls-desktop`, `nls-running` and `nls-route-map` with stills of the 1968 demonstration
(Doug Engelbart Institute, "The Mother of All Demos") (C1, C5).

**Realizes.** F-3 · **Decisions.** ADR-25

| | Statement |
|---|---|
| C1 | The `nls` pack MUST draw every element it offers, its own and the inherited core vocabulary, as something the 1968 oN-Line System display could show: light characters and line drawings on its dark television field in a single colour at its brightness levels, the bug, statement numbers, bracketed command words and the video inset; a core element the system had no form for (an image, a picture avatar, a chart's colours, a switch, a slider, a progress ring) MUST be drawn as text or line drawing in that style. |
| C2 | The `nls` pack's `period` (R-PACK-031.C1) MUST give a palette of the field colour, the character colour and its intensified level for each appearance, map every core icon to a bracketed command word or to `"text"`, and set `imagery` to `placeholder`. |
| C3 | Every shared pattern of `shared/patterns/index.json` MUST name `nls` in its `omit` (R-PACK-031.C6), so the gallery offers no shared example for `nls`. |
| C4 | The gallery MUST show, for `nls`, the screens of the 1968 demonstration as the example site's NLS page draws them, each a pattern of `shared/patterns/` whose entry names only `nls`: `nls-shopping-list` (a structured file with the bug and a link), `nls-three-views` (one file under three view specifications), `nls-jump-link` (following a link into a second display area), `nls-mid-command` (the feedback line while a command is composed on the keyset), `nls-shared-screen` (two users and two bugs on one display), `nls-route-map` (a line-drawn route map), `nls-structure-diagram` (the file's structure as a diagram) and `nls-video-session` (the camera picture superimposed on the display). |
| C5 | Besides the screens of C4, the pack's full desktop (R-PACK-008.C10) MUST be the pattern `nls-desktop` — the whole display with its feedback line waiting (an empty echo, the view specification and the name register), one file filling its single display area with the bug at rest, and no command in progress — and its desktop with running applications MUST be `nls-running` — a collaborative session of three display areas side by side (the file with the bug and the partner's bug, a second view of the file under its own view specification, and the partner's television picture with `[TALK]` and `[QUIT]`) under the feedback line `SHARE SCREEN`; both name only `nls`, and the gallery lists them before the screens of C4. |
| C6 | The `nls` pack's example-site page MUST show each example of C4 and C5, each mockup holding its pattern file's text unchanged, and no mockup drawing anything outside C1. |
| C7 | The `nls` stylesheet MUST paint, in both appearances, only the colours of its period palette (C2), transparent, or the character colour, the field or black at less than full opacity (a lower brightness level), and MUST draw the core elements C1 names as: an icon as its text fallback (R-PACK-031.C9) in brackets, upper case (a rating's stars as asterisks, unbracketed, the unfilled ones dim); a picture as a dashed frame holding "picture:" and its name; an avatar as its initials in a square frame; a colour or a colour swatch as an outlined box; a chart's slices and areas as outlines over a fill at a low brightness level, its axes as lines; a switch as a square box marked "x" when on; a segmented control as words each after a square mark, the chosen one filled; a slider as a drawn line with an upright tick; a progress bar as an outlined box; a terminal without its window bar's coloured buttons; and a toast as a framed message centred on the screen. |
| V1 | The `calendar` pattern offered for `nls`, or an `nls` element sample showing a coloured swatch or a raster image, fails TC-1. |

---

### R-PACK-050 — OPENSTEP pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** OPENSTEP pack: the final, colour release of NeXTSTEP (F-3.C8, SRC-34#reading).

**Why a pack of its own.** Each version of a system with a look of its own is its own Retro pack, and the
`nextstep` pack's period (R-PACK-008.C23) degrades every colour to the MegaPixel display's four greys. The
colour release keeps NeXTSTEP's window frames, menus and controls but shows icons, pictures and documents
in colour, so the new pack shares the stylesheet of `nextstep` through a partial and differs in its
tokens, icons and period.

**Verification.** TC-1 (automated: definition, element structure against `nextstep`, rendering, generated
reference and gallery, conformance, colour present in icons and examples, the import module, the History's
checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display).

**As built (#237).** The label is "OPENSTEP 4.2 (1997)": the release notes of OPENSTEP 4.2 carry Apple's
copyright of 1997 and were online by January 1997, and the release shipped in June 1997. The greys are those
of `nextstep`; the named colours are the fractions `NSColor` gives in NeXT's Application Kit reference, and
the workspace background, the Dock tile's shading and the icons' colours were measured in colour screenshots
of OPENSTEP 4.2. The pack page names every colour's source and what the sources leave open. The check mark,
the two arrows, Reply, Forward and Lotus Improv's icon stay black: the first five are button glyphs, and no
source shows Improv's icon in colour. The pack lists one module, `OpenStep`: imports are matched in any case and two names differing only in case would collide, so `import OPENSTEP` reaches the same pack.

**R-PACK-050.TC-1 — The OPENSTEP pack, its colour and its place**

1. Python test (`test_retro_openstep.py`): the pack's `framework`, `version`, modules and label "OPENSTEP 4.2 (1997)";
   `import OpenStep` and `import OPENSTEP` select `openstep`, and `nextstep` no longer accepts them; the pack stands
   in the Retro group after `cde` and before `macos9`.
2. It offers every element, element name, icon name, device and option of `nextstep`, and every element sample renders
   without a diagnostic in the same structure as in `nextstep`; the Application Kit's rules come from the partial
   `_partials/next-appkit.css`, imported by both packs.
3. The frame, menu and control tokens are `nextstep`'s greys; the icons, the workspace background, pictures and
   charts are in colour, in light and dark, and no dither filter is applied; every icon `nextstep` draws has a colour
   version but for the check mark, the two arrows, Reply, Forward and Improv's icon.
4. The NeXT logo is a glyph on the Dock's first tile and the trademark notice is declared; the three examples
   `openstep-desktop`, `openstep-running` and `openstep-project-builder` are shared patterns for `openstep` only, on
   the `screen` device with chrome `none` and a title starting "OPENSTEP 4.2: ", and show colour; every other
   shared example is shown; the Reference page, the gallery entry and the conformance case `openstep-screen` are
   generated.
5. The pack page states the screen size, every token colour with its source and that OPENSTEP had no dark mode;
   `nextstep`'s page names the greyscale NeXTSTEP 3.x and links to `openstep`; the History's timeline row and the
   section "OPENSTEP and the purchase of NeXT" with its `openstep` block link to the pack page and back.
6. Browser test (`retro-openstep.spec.mjs`): in the gallery, the examples open on the 1120 × 832 screen in light and
   dark with the workspace background `#555577`, the key window's title bar black (white in dark) and the others
   grey, the windows inside the screen and left of the Dock, the Dock at the right edge from the NeXT logo to the
   Recycler, and the icons in colour.

**R-PACK-050.TC-M1 — The pack looks like OPENSTEP 4.2 on a colour display**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside colour screenshots of OPENSTEP 4.2, and record any difference
on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause). Before and after the change,
every `nextstep` example and element sample renders pixel for pixel the same (C10).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `openstep` MUST imitate OPENSTEP 4.2 for Mach, the final release of the NeXTSTEP line, on a colour display, with `framework` naming it, `version` "OPENSTEP 4.2", the import module `OpenStep`, which an import matches in any case, so that `import OPENSTEP` selects it too (the `nextstep` pack no longer accepts it; it keeps `NeXTSTEP` and `AppKitNeXT`), and the menu label "OPENSTEP 4.2 (<year>)" with the year of its release confirmed at a primary source; it MUST stand in the Retro group in its year's place (R-PACK-008.C9, R-PACK-012.C9). |
| C2 | It MUST offer every element, element name (the Application Kit's and the `NS…` names), icon name, device and option of the `nextstep` pack, drawn with the same window frames, title bars, miniaturize and close buttons, resize bar, menu columns, torn-off menus, left-hand scrollers, browser, shelf and Dock; the rules the two packs share MUST come from a stylesheet partial (R-PACK-018.C9), not a copy. |
| C3 | Its default device MUST be the 640 × 480 window of `nextstep`, and its `screen` device a colour screen of a size OPENSTEP 4.2 ran at (such as the NeXTstation Color's 1120 × 832 or a PC's 1024 × 768), confirmed at a source and stated on the pack page. |
| C4 | The window frames, menus and controls MUST be drawn in the greys OPENSTEP drew them in on a colour display, and colour MUST appear where OPENSTEP showed it: the pack's own icons drawn in colour (colour versions of every icon `nextstep` draws, its application icons included, but for the check mark, the two arrows, Reply, Forward and Lotus Improv's icon, which stay black as in `nextstep`), the workspace's background colour, pictures, charts, heat maps, emoji, the colour well and documents in their own colours, never dithered; every colour a token names MUST be stated on the pack page with the source it was read from. |
| C5 | `appearance: dark` MUST turn the greys round as `nextstep` does (OPENSTEP had no dark mode, and the pack page MUST say so), keeping the icons' and documents' colours. |
| C6 | The pack MUST declare its period (R-PACK-031): colour icons as in C4, every shared example of `shared/patterns/` shown in OPENSTEP's own forms with no omission (the forms of R-PACK-008.C23: a segmented control as a radio matrix, a switch as a raised box, a toast as a panel), in colour where OPENSTEP showed colour. |
| C7 | The pack MUST show three examples of its own, each a pattern of `shared/patterns/` with `"packs": ["openstep"]`, device `screen`, chrome `none` and a title starting "OPENSTEP 4.2: ": `openstep-desktop`, the Workspace Manager as in `nextstep-desktop` with colour icons; `openstep-running`, applications running with their documents in colour; and one application mimic `nextstep` does not show, of an application that shipped with or for OPENSTEP 4.2 (for example Interface Builder, Project Builder or OmniWeb), every document and person invented; the conformance corpus MUST hold a case `openstep-screen` generated from `openstep-desktop` (R-REPO-004.C2). |
| C8 | The pack MUST draw the NeXT logo in its colours as a glyph (ADR-16) on the Dock's first tile and declare the trademark notice of `nextstep` (R-PACK-008.C11). |
| C9 | The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section or passage on the era page that tells of OPENSTEP and Apple's purchase of NeXT, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| C10 | The `nextstep` pack's `framework`, page and Reference page MUST describe it as the greyscale NeXTSTEP 3.x of the MegaPixel display and link to `openstep` for the colour release; its drawing and examples MUST NOT change. |
| V1 | Every element renders in `openstep` without a diagnostic and in the same structure as in `nextstep`; the pack's examples, reference page, gallery entry and conformance case are generated; its icons and examples show colour while its window frames stay grey; `import OpenStep` selects `openstep`; and the History's checks pass with its timeline row. |
| N1 | <!-- file: prose.md --> |
| N2 | **Requirement.** OPENSTEP pack: the final, colour release of NeXTSTEP (F-3.C8, SRC-34#reading). |
| N3 | **Why a pack of its own.** Each version of a system with a look of its own is its own Retro pack, and the |
| N4 | `nextstep` pack's period (R-PACK-008.C23) degrades every colour to the MegaPixel display's four greys. The |
| N5 | colour release keeps NeXTSTEP's window frames, menus and controls but shows icons, pictures and documents |
| N6 | in colour, so the new pack shares the stylesheet of `nextstep` through a partial and differs in its |
| N7 | tokens, icons and period. |
| N8 | **Verification.** TC-1 (automated: definition, element structure against `nextstep`, rendering, generated |
| N9 | reference and gallery, conformance, colour present in icons and examples, the import module, the History's |
| N10 | checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display). |

---

### R-PACK-051 — Psion Series 3a pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** Psion Series 3a pack: the handheld organiser of SIBO and EPOC16 in the Retro Mobile group (F-3.C14, SRC-36#reading).

**Why this version.** GUIdebook's screenshots, which the developer pointed to, show the Series 3a; its
wide greyscale screen, its System screen of applications and files and its key row set it apart from the
Newton and Palm packs.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of a Series 3a).

**R-PACK-051.TC-1 — The Psion Series 3a pack, its screen and its place**

1. Python test (`test_retro_psion.py`): the pack's `framework`, `version` "Psion Series 3a", the modules `Psion`,
   `SIBO` and `EPOC16` and the label "Psion Series 3a (1993)"; `import Psion` selects `psion`; the pack stands first
   in the Retro Mobile group, before `newton`.
2. Every form of the device is the 480 × 160 screen at two points a pixel (960 × 320) with chrome `none`; the
   stylesheet draws the key row of the eight application buttons below the screen, outside the device size.
3. The light tokens are the screen's grey, black and the grey between; the dark tokens the same three swapped; the
   period is greys only, the pack's own glyphs for the applications, files and the clock, other icons as words,
   pictures dithered to the three greys (`dither-palette`); the case and the key row are drawn in the same greys.
4. The System screen, the status window, the menus with their Psion-key shortcuts, the dialog with its lines and
   key buttons and every other element declare a sample that renders without a diagnostic; the trademark notice is
   declared and no logo is drawn.
5. The three examples `psion-desktop`, `psion-running` and `psion-data` are shared patterns for `psion` only, with
   chrome `none` and a title starting "Psion Series 3a: ", rendering without a diagnostic in light and dark; no shared
   example omits `psion`; the Reference page, the gallery entry and the conformance case `psion-screen` are generated.
6. The pack page states the screen, the key row, every token colour with its source and that the Series 3a had no
   dark mode; the History's timeline row and its section on the handhelds page link to the pack page and back.
7. Browser test (`retro-psion.spec.mjs`): in the gallery, the examples open on the 960 × 320 screen in light and dark
   with the screen's grey and black, the key row below the screen, the System screen's columns and the status window
   inside the screen, and every shared example renders in the pack without a diagnostic and with nothing past the
   screen's right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the palette, the
   icons and the period's own controls.

**R-PACK-051.TC-M1 — The pack looks like a Psion Series 3a**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside screenshots of a Series 3a (GUIdebook's), and record any
difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `psion` MUST imitate the Psion Series 3a (SIBO hardware, the EPOC16 system), with `framework` naming it, `version` "Psion Series 3a", the import modules `Psion`, `SIBO` and `EPOC16`, and the menu label "Psion Series 3a (1993)", the year of the Series 3a's User Guide (version 1.0, July 1993, "© Copyright Psion PLC 1991-1993") and of the system's About screen; it MUST stand first in the Retro Mobile group, before `newton` (R-PACK-008.C9, R-PACK-012.C10). |
| C2 | Its default device MUST show the Series 3a's whole screen of 480 × 160 pixels at a whole-number scale, with chrome `none` (as built: 960 × 320 points, two a pixel, in every device form), and MUST draw, below the screen as on the machine, the row of application keys (System, Data, Word, Agenda, Time, World, Calc, Sheet) as printed icons in the case, outside the device size and not in the `fit` form; the size and the key row MUST be confirmed at a source and stated on the pack page. |
| C3 | Its light tokens MUST draw the Series 3a's greyscale liquid-crystal screen (its background and the black and grey it could show: as built `#b2b2b2` and `#000000` as GUIdebook's screenshots show them, and the pack's own `#595959` for the grey plane no screenshot shows), and its dark tokens an inverted screen (the screen's grey and black swapped); the case and the key row are drawn in the same three greys; every colour a token names MUST be stated on the pack page with the source it was read from, and the page MUST say the Series 3a had no dark mode. |
| C4 | The pack MUST draw the System screen: the applications as columns of icons with their names, each column listing that application's files below it, the running application in bold and an open file in bold at the top of its column; the status window at the side with the time and date (EPOC's clock, visible in almost every application); and the highlight bar on one application or file, set with `.selected()`. |
| C5 | The pack MUST draw the Series 3a's own controls in their forms: menus as a row of menu titles in a bar dropped over the top of the screen's content, at its centre as on the machine, with each menu dropping below its title, its items with their Psion-key shortcuts (Psion+letter) at the right; dialogs as framed boxes with a title, each line a prompt with its choice list (shown with the left and right arrow keys' marks), text editor, number or date; and buttons in a dialog as the key they stand for (Enter, Esc, a letter); the Series 3a's information message at the bottom right of the screen (`InfoMessage`); the shared toast as a framed message box in the middle of the screen and a segmented picker as a row of round marks (R-PACK-031.C5). Its elements MUST cover what the shared vocabulary's examples need, each without a diagnostic. |
| C6 | The pack MUST declare its period (R-PACK-031): a greyscale screen without colour, the pack's own glyphs for the icons the Series 3a showed (its applications' icons on the System screen and the key row, files, the clock), other icons as their words, and pictures dithered to the screen's greys; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off at the screen's right edge, also in wider letters (as built: `admin-console` in its shorter variant `admin-console-short`; examples taller than the 160-pixel screen continue below its lower edge as in a scrolled window, as on the other small-screen packs). |
| C7 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["psion"]`, chrome `none` and a title starting "Psion Series 3a: ": `psion-desktop`, the System screen with the built-in applications and their files and the status window; `psion-running`, an application open full screen (Agenda's day view, or Word with a document) with a menu dropped; and one more mimic of a well-known built-in application (as built: `psion-data`, Data adding a record to a card index), every person, document and figure invented; the conformance corpus MUST hold a case `psion-screen` generated from `psion-desktop` (R-REPO-004.C2). |
| C8 | The pack MUST declare the trademark notice for Psion and Series 3a with their current owner as a source states it (R-PACK-008.C11; as built: "Psion and Series 3a were trademarks of Psion PLC, which Motorola Solutions acquired in 2012.", from the User Guide's notice and Engadget's report of 15 June 2012; psion.com in 2026 names no owner); it MUST NOT draw any Psion logo it cannot draw as its own glyph (ADR-16). |
| C9 | The pack MUST have its page (in the Retro Mobile section), Reference page and gallery entry like every Retro Mobile pack; the History MUST give it a timeline row on the overview and a section on the handhelds era page (as built: "Psion and the Series 3", before the Apple Newton; the later section on EPOC32 and Symbian links to it) that tells of Psion, the organiser, the Series 3 and its place before the Newton and Palm, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `psion` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; `psion` stands first in the Retro Mobile group; `import Psion` selects it; and the History's checks pass with its timeline row and section. |

---

### R-PACK-052 — Apple II DeskTop pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** Apple II DeskTop pack: the mouse desktop of the eight-bit Apple II (F-3.C8, SRC-36#reading).

**Why a pack of its own.** `gsos` imitates the Apple IIgs Finder in colour; DeskTop 1.1 ran on the
eight-bit Apple IIe and IIc in black and white on a 560 × 192 screen, with its own menus and windows.

**Verification.** TC-1 (automated), TC-M1 (visual comparison with screenshots of DeskTop 1.1).

**R-PACK-052.TC-1 — The Apple II DeskTop pack, its screen and its place**

1. Python test (`test_retro_apple2_desktop.py`): the pack's `framework`, `version` "Apple II DeskTop 1.1", the
   modules `AppleIIDeskTop`, `MouseDesk` and `A2Desktop` and the menu label "Apple II DeskTop (1986)"; `import
   MouseDesk` selects `apple2-desktop`; the pack stands in the Retro group after `news` and before `win2`.
2. Every form of the device is the 560 × 192 screen drawn at 560 × 384 points with chrome `none`.
3. The light tokens are black on white, the dark tokens the same two swapped, and no other colour is named in the
   tokens or the stylesheet; the period is one bit, the pack's own glyphs for the volumes, folders, ProDOS files,
   applications and the Trash, other icons as words, pictures dithered to black and white.
4. The menu bar with the Apple menu and File, View, Special, Startup and Selector, the disk windows with their
   striped title bars (plain when inactive), the line of counts under the title, the volumes down the right and the
   Trash at the bottom right, and every other element declare a sample that renders without a diagnostic; the
   letters are a font stand-in; the Apple logo is the pack's own glyph and the trademark notice is declared.
5. The three examples `apple2-desktop-desktop`, `apple2-desktop-running` and `apple2-desktop-calculator` are shared
   patterns for `apple2-desktop` only, with device `screen`, chrome `none` and a title starting "Apple II DeskTop: ",
   rendering without a diagnostic in light and dark; no shared example omits `apple2-desktop`; the Reference page,
   the gallery entry and the conformance case `apple2-desktop-screen` are generated.
6. The pack page states the screen and its aspect, the menus, every token colour with its source and that DeskTop
   had no dark mode; the History's timeline row and its section on the personal computers page link to the pack
   page and back, and `check_history_links.py` passes.
7. Browser test (`retro-apple2-desktop.spec.mjs`): in the gallery, the examples open on the 560 × 384 screen in
   light and dark, black on white and swapped, with the menu bar across the top in DeskTop's order, the volumes down
   the right edge, the Trash at the bottom right, the active window striped and the inactive one plain, and the File
   menu pulled down with its open-apple letters; every shared example renders in the pack without a diagnostic and
   with nothing past the screen's right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs`
   audits the palette, the icons and the period's own controls.

**R-PACK-052.TC-M1 — The pack looks like Apple II DeskTop 1.1**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside screenshots of Apple II DeskTop 1.1 (GUIdebook's), and record
any difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `apple2-desktop` MUST imitate Apple II DeskTop 1.1, the desktop Apple shipped for the enhanced Apple IIe and the Apple IIc from MouseDesk by Version Soft, with `framework` naming it and MouseDesk, `version` "Apple II DeskTop 1.1", the import modules `AppleIIDeskTop`, `MouseDesk` and `A2Desktop`, and the menu label "Apple II DeskTop (1986)", the year of its About box ("Copyright Apple Computer Inc., 1986 … November 26, 1986 Version 1.1") and of the Apple IIgs System Disk User's Guide (© 1986) that documents it, MouseDesk's own 1985 stated apart on the pack page; it MUST stand in the Retro group in its year's place, after `news` and before `win2` (R-PACK-008.C9, R-PACK-012.C9). |
| C2 | Its default device MUST be the Apple II's double-high-resolution screen of 560 × 192 pixels drawn at the aspect ratio of the period's monitor (each pixel taller than wide; as built: 560 × 384 points, each row of dots drawn twice, as GUIdebook's screenshots are, each dot on a 4:3 monitor about 2.2 times taller than wide, as the pack page works out), and its `screen` device the same screen with the desktop (as built: every device form the same 560 × 384 screen, chrome `none`); both stated on the pack page with their source (the Apple IIe Technical Reference Manual, "560 by 192, in black and white"). |
| C3 | Its light tokens MUST draw black on white as DeskTop 1.1 did on a monochrome monitor; its dark tokens the inverted screen, and the pack page MUST say DeskTop had no dark mode; the pack MUST NOT invent colour where DeskTop 1.1 showed none. |
| C4 | The pack MUST draw the desktop: the menu bar with the Apple menu and the File, View, Special, Startup and Selector menus as DeskTop 1.1 named them (confirmed at a source), the volume icons of the disks at the right, the Trash, and windows with their title bars (the active one striped, an inactive one plain), close and size boxes, the counts of items, of K in the disk and of K available under the title, and icon and list views; its menus (with the open-apple key's letters at the right, written ⌘ in a pattern), alerts, dialogs and controls in DeskTop's own forms, with its letters drawn in a font stand-in (a narrow sans-serif), not a copied font, as the other bitmap-era packs do. |
| C5 | The pack MUST declare its period (R-PACK-031): one bit per pixel, the pack's own glyphs for the icons DeskTop showed (disk volumes by kind, folders, ProDOS files by type, applications, the Trash), other icons as their words, and pictures dithered to black and white; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off at the screen's right edge, also in wider letters (as built: `admin-console` in its shorter variant `admin-console-compact`; three columns side by side get a narrower sidebar and list). |
| C6 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["apple2-desktop"]`, device `screen`, chrome `none` and a title starting "Apple II DeskTop: ": `apple2-desktop-desktop`, the desktop with volumes, the Trash and a disk's window open; `apple2-desktop-running`, the desktop with a menu pulled down and a dialog of a desk accessory or a copy in progress; and one mimic of a well-known application or desk accessory that came with or ran from DeskTop (as built: `apple2-desktop-calculator`, the Calculator desk accessory over the desktop), every file and figure invented; the conformance corpus MUST hold a case `apple2-desktop-screen` generated from `apple2-desktop-desktop` (R-REPO-004.C2). |
| C7 | The pack MUST draw the Apple logo of the menu bar as its own one-bit glyph (ADR-16) and declare the notice "Apple, the Apple logo, Apple II, Apple IIe, Apple IIc and ProDOS are trademarks of Apple Inc." (R-PACK-008.C11). |
| C8 | The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a passage on the era page (as built: the section "Apple II DeskTop and MouseDesk" of the personal computers page, between NeWS and Windows 2) that tells of DeskTop, MouseDesk and the mouse on the Apple II beside `gsos` and `geos`, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `apple2-desktop` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import MouseDesk` selects it; and the History's checks pass with its timeline row and passage. |

---

### R-PACK-053 — QNX Photon pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** QNX Photon pack: the Photon microGUI of QNX 6.2.1 (F-3.C8, SRC-36#reading).

**Why this version.** GUIdebook's QNX screenshots, which the developer pointed to, show QNX 6.2.1 NC, the
free non-commercial edition many people ran on PCs.

**Verification.** TC-1 (automated), TC-M1 (visual comparison with screenshots of QNX 6.2.1).

**R-PACK-053.TC-1 — The QNX Photon pack, its screen and its place**

1. Python test (`test_retro_qnx_photon.py`): the pack's `framework`, `version` "QNX 6.2.1", the modules `Photon`,
   `QNX` and `PhotonMicroGUI` and the menu label "QNX 6.2.1 Photon (2003)"; `import Photon` selects `qnx-photon`; the
   pack stands in the Retro group after `winxp` and before `vista`.
2. The default device is the 800 × 600 desktop window and the `screen` device the 1024 × 768 screen with chrome
   `none`.
3. The light tokens hold the greys, the blue title bar and the selection measured in QNX 6.2.1's screenshots; the
   dark tokens turn every grey round and keep the blues; the period is colour, with the pack's own glyphs for the
   shelf's applications and other icons as words; the letters are a font stand-in.
4. The desktop, the shelf down the right edge with its sections and items, the taskbar along the bottom with the
   Launch menu, its task buttons and clock, the window frame with its menu button, centred title, minimise, maximise
   and close buttons, and the Photon widgets by their Pt names are elements, each sampled one rendering without a
   diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `qnx-photon-desktop`, `qnx-photon-running` and `qnx-photon-file-manager` are shared patterns for
   `qnx-photon` only, with device `screen`, chrome `none` and a title starting "QNX 6.2.1: ", rendering without a
   diagnostic in light and dark; no shared example omits `qnx-photon`; the Reference page, the gallery entry and the
   conformance case `qnx-photon-screen` are generated.
6. The pack page states the release date, the screen sizes, every token colour with its source and that Photon had
   no dark mode; the History's timeline row and its section on the mainstream desktop page link to the pack page and
   back, and `check_history_links.py` passes.
7. Browser test (`retro-qnx-photon.spec.mjs`): in the gallery, the examples open on the 1024 × 768 screen in light
   and dark, with the shelf at the right edge, the taskbar along the bottom, the focused window's title bar in the
   blue gradient and the Launch menu open in the running example; every shared example renders in the pack without a
   diagnostic and with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`);
   `period.spec.mjs` audits the palette and the icons.

**R-PACK-053.TC-M1 — The pack looks like Photon in QNX 6.2.1**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside screenshots of QNX 6.2.1 (GUIdebook's), and record any
difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `qnx-photon` MUST imitate the Photon microGUI of QNX 6.2.1, with `framework` naming it, `version` "QNX 6.2.1", the import modules `Photon`, `QNX` and `PhotonMicroGUI`, and the menu label "QNX 6.2.1 Photon (2003)", the year of QNX Software Systems' press release of 18 February 2003 announcing QNX Momentics 6.2.1 as "shipping now"; it MUST stand in the Retro group in its year's place, after `winxp` and before `vista` (R-PACK-008.C9, R-PACK-012.C9). |
| C2 | Its default device MUST be the 800 × 600 desktop window the pack's other desktop packs use, its `screen` device the 1024 × 768 screen of GUIdebook's screenshots of 6.2.1 and its `phone` device the 640 × 480 screen phgrafx gives as its default, each stated on the pack page with its source. |
| C3 | The pack MUST draw Photon's look as QNX 6.2.1 shipped it: the window manager's frames and title bars with their buttons, the shelf down the right edge (`Shelf`, `ShelfSection`, `ShelfItem`) and the taskbar along the bottom (`Taskbar`, `LaunchMenu`, `TaskButton`, `TaskbarClock`), and Photon's widgets (PtButton, PtToggleButton, PtText, PtList, PtComboBox, PtScrollbar, PtSlider, PtProgress, PtMenuBar, PtMenuButton, PtMenu, PtTree, PtDivider, PtPanelGroup, PtToolbar, PtLabel, PtSeparator, PtAlert and PtTerminal); 6.2.1 put no icons on the desktop, so the pack draws none in their own forms and colours, each colour a token names stated on the pack page with its source; the widget names MUST be accepted as element names. |
| C4 | `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say Photon had no dark mode. |
| C5 | The pack MUST declare its period (R-PACK-031): colour as Photon drew it, the pack's own glyphs for the icons the desktop and its applications showed, other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off. |
| C6 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["qnx-photon"]`, device `screen`, chrome `none` and a title starting "QNX 6.2.1: ": `qnx-photon-desktop`, the Photon desktop with its shelf, taskbar and the Welcome window; `qnx-photon-running`, a terminal and the Voyager web browser running on it with the Launch menu open; and `qnx-photon-file-manager`, the Photon File Manager (pfm) of QNX 6.2.1, every document, person and address invented; the conformance corpus MUST hold a case `qnx-photon-screen` generated from `qnx-photon-desktop` (R-REPO-004.C2). |
| C7 | The pack MUST declare the notice "QNX and Photon microGUI are trademarks of BlackBerry Limited." or the owner a current source names (R-PACK-008.C11), and MUST draw no QNX logo it cannot draw as its own glyph (ADR-16). |
| C8 | The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and the section "QNX and Photon" on the mainstream desktop page that tells of QNX, its real-time microkernel and Photon's small footprint (the 1999 demo disk on one floppy), with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `qnx-photon` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import Photon` selects it; and the History's checks pass with its timeline row and passage. |

---

### R-PACK-054 — OS/2 Warp 4 pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** OS/2 Warp 4 pack: IBM's OS/2 Warp 4 with the Workplace Shell (F-3.C8, SRC-37#reading).

**Why this version.** GUIdebook's OS/2 Warp 4 screenshots, which the developer pointed to, show the last
major release of the Workplace Shell, with the WarpCenter and the redesigned notebooks.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of OS/2 Warp 4).

**As built.** IBM's press release of 25 September 1996 dates Warp 4, so the label is "OS/2 Warp 4 (1996)". The
screenshots show three title buttons but no source names them; the pack takes them for close, hide and maximise and
its page says so. They show no minor tab, so a section's pages appear as the page count and the turned corner, and
no open pull-down, so the menu highlight is the pack's choice. IBM's trademark list of 2008 names OS/2, OS/2 Warp and
Workplace Shell; the current one no longer does.

**R-PACK-054.TC-1 — The OS/2 Warp 4 pack, its screen and its place**

1. Python test (`test_retro_os2.py`): the pack's `framework`, `version` "OS/2 Warp 4", the modules `OS2`,
   `WorkplaceShell` and `PresentationManager` and the menu label "OS/2 Warp 4 (1996)"; `import OS2` selects `os2`; the
   pack stands in the Retro group after `cde` and before `openstep`.
2. The default device is the 800 × 600 desktop window, `wide` and `tablet` the 1024 × 768 window, and the `screen`
   and `phone` devices the 640 × 480 screen with chrome `none`.
3. The light tokens hold the greys, the blue title bar, the blue desktop and the notebook's tab colours measured in
   GUIdebook's Warp 4 screenshots; the dark tokens turn every grey round and keep the blues and the light text on
   them; the period is colour, with the pack's own glyphs for the desktop's objects and other icons as words; the
   letters are a font stand-in.
4. The desktop and its objects, the WarpCenter with its button, window list, buttons, drive monitor and clock, the
   window frame with its system menu and three title buttons, the folders' icon, tree and details views, the
   notebook with its coloured tabs and page count, and the Presentation Manager controls by their names are
   elements, each sampled one rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `os2-desktop`, `os2-running` and `os2-drives` are shared patterns for `os2` only, with device
   `screen`, chrome `none` and a title starting "OS/2 Warp 4: ", rendering without a diagnostic in light and dark; no
   shared example omits `os2`; the Reference page, the gallery entry and the conformance case `os2-screen` are
   generated.
6. The pack page states the release date, the screen sizes, every token colour with its source and that Warp 4 had
   no dark mode; the History's timeline row and its section "OS/2 and the Workplace Shell" on the mainstream desktop
   page link to the pack page and back, and `check_history_links.py` passes.
7. Browser test (`retro-os2.spec.mjs`): in the gallery, the examples open on the 640 × 480 screen in light and dark,
   with the blue desktop, the WarpCenter along the top, the focused window's title bar blue and the others grey, and
   the window list open in the running example; every shared example renders in the pack without a diagnostic and
   with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the
   palette, the icons and the pack's own controls.

**R-PACK-054.TC-M1 — The pack looks like OS/2 Warp 4**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside screenshots of OS/2 Warp 4 (GUIdebook's), and record any
difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `os2` MUST imitate IBM OS/2 Warp 4 with its Workplace Shell, with `framework` naming it, `version` "OS/2 Warp 4", the import modules `OS2`, `WorkplaceShell` and `PresentationManager`, and the menu label "OS/2 Warp 4 (1996)", the year of IBM's press release of 25 September 1996 announcing Warp 4 "immediately available"; it MUST stand in the Retro group in its year's place, after `cde` and before `openstep` (R-PACK-008.C9, R-PACK-012.C9). |
| C2 | Its default device MUST be the 800 × 600 desktop window the other desktop packs use, `wide` and `tablet` the 1024 × 768 window, and its `screen` and `phone` devices the 640 × 480 screen of GUIdebook's Warp 4 screenshots with chrome `none`, each stated on the pack page with its source. |
| C3 | The pack MUST draw Warp 4's look: window frames, title bars and their buttons (the system menu icon at the left; at the right the three boxes of GUIdebook's screenshots, taken as close, hide and maximise, the page saying no source names them); the WarpCenter bar along the top of the screen (`WarpCenter`, `WarpButton`, `WindowList`, `WarpCenterButton`, `DriveMonitor`, `WarpCenterClock`); the desktop (`Desktop`) with its objects (`DesktopObject`); windows and folders (`Window`, `Folder`) in icon, tree and details views (`IconView`, `FolderObject`, `TreeView`, `DetailsView`); the settings notebook (`Notebook`, `NotebookPage`) with its major tabs along the top, each in its colour, and a section's pages shown as the page count and the turned corner; and Presentation Manager's controls (`PushButton`, `CheckBox`, `RadioButton`, `EntryField`, `ListBox`, `ComboBox`, `SpinButton`, `Slider`, `ScrollBar`, `ValueSet`, `StaticText`, `GroupBox`, `MenuBar`, `Pulldown`, `MessageBox`, and the OS/2 window `OS2Window`) in their own forms; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names. |
| C4 | `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say Warp 4 had no dark mode. |
| C5 | The pack MUST declare its period (R-PACK-031): colour as Warp 4 drew it, the pack's own glyphs for the icons the desktop and its applications showed, other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off. |
| C6 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["os2"]`, device `screen`, chrome `none` and a title starting "OS/2 Warp 4: ": `os2-desktop`, the Warp 4 desktop with the WarpCenter, its objects and the OS/2 System folder open; `os2-running`, an OS/2 window and the Mouse settings notebook running on it with the WarpCenter's window list open; and `os2-drives`, the Drives folder's drive C in tree view, a folder in details view and a message box, every document, person and address invented; the conformance corpus MUST hold a case `os2-screen` generated from `os2-desktop` (R-REPO-004.C2). |
| C7 | The pack MUST declare the trademark notice for OS/2, OS/2 Warp and Workplace Shell as trademarks of International Business Machines Corporation, as IBM's copyright and trademark list of 2008 states it (its current list no longer names them; R-PACK-008.C11), and MUST draw no IBM or OS/2 logo (ADR-16). |
| C8 | The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section "OS/2 and the Workplace Shell" on the mainstream desktop page that tells of IBM and Microsoft's joint start, Presentation Manager, the object-oriented Workplace Shell of OS/2 2.0 and Warp 4's place against Windows 95, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `os2` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import OS2` selects it; and the History's checks pass with its timeline row and section. |

---

### R-PACK-055 — Xerox GlobalView pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** Xerox GlobalView pack: GlobalView 2.1, the Star's ViewPoint desktop in colour on a PC (F-3.C8, SRC-37#reading).

**Why this version.** The screenshots the developer pointed to show GlobalView 2.1; it keeps the Star's way of
working but adds colour, PC drives and its own window forms, so it is a pack of its own beside `xerox-star`.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of GlobalView 2.1).

**As built.** Xerox's "What's new in version 2.1", Release Notes and Installation Guide are each dated January
1996, so the label is "Xerox GlobalView 2.1 (1996)", and the pack stands after `cde` and before `os2`, which IBM
announced in September 1996. The `screen` is the 1024 × 768 workspace of the Installation Guide's GVWIN.INI. The
colours are measured in Toastytech's screenshots; the Workspace User Guide's User Profile and Toastytech agree on
the violet desktop, though one picture of the guide's Workspace option sheet shows "medium gray" chosen, and the
pack page shows both. The menu icons in a window's header are the pack's own drawings after the guide's words
("box with three bars", "box with bar on top"). No rule is shared with `xerox-star` in a partial: only six short rules of the two
stylesheets are the same, and `xerox-star`'s files are unchanged. Xerox's current terms name Xerox a trademark of
XRX Brandco LLC and no longer list GlobalView.
Shared examples' toasts, segmented controls and search fields follow R-PACK-031.C5 as in `xerox-star`: a toast is a
framed message centred in the screen, not a line in the message area; a segmented control is a row of choice boxes
to mark, while the pack's own `ChoiceButtons` stay boxes in reverse video; a search field has no magnifier.

**R-PACK-055.TC-1 — The Xerox GlobalView 2.1 pack, its screen and its place**

1. Python test (`test_retro_globalview.py`): the pack's `framework`, `version` "GlobalView 2.1", the modules
   `GlobalView` and `ViewPoint` and the menu label "Xerox GlobalView 2.1 (1996)"; `import GlobalView` selects
   `globalview`; the pack stands in the Retro group after `cde` and before `os2` and `openstep`.
2. The default device is the 800 × 600 desktop window, `wide` and `tablet` the 1024 × 768 window, and the `screen`
   and `phone` devices the 1024 × 768 screen with chrome `none`.
3. The light tokens hold the violet desktop, black and white, and the icon and window colours measured in
   Toastytech's GlobalView 2.1 screenshots; the dark tokens turn every grey round and keep the colours; the period
   is colour, with the pack's own glyphs for the desktop's icons (in- and out-baskets, file drawers, folders,
   documents, printers, drives) and other icons as words; the letters are a font stand-in.
4. The message area with the free disk pages and the Help tab, desktop icons and their colours, the window with its
   title box, command buttons in the header and a resize box in each corner, property and option sheets with
   choices as buttons, folder lists, documents, pop-up menus and the scroll bars are elements, each sampled one
   rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `globalview-desktop`, `globalview-running` and `globalview-mail` are shared patterns for
   `globalview` only, with device `screen`, chrome `none` and a title starting "Xerox GlobalView 2.1: ", rendering
   without a diagnostic in light and dark; no shared example omits `globalview`; the Reference page, the gallery
   entry and the conformance case `globalview-screen` are generated; `xerox-star`'s files are unchanged.
6. The pack page states the release date, the screen sizes, every token colour with its source and that GlobalView
   had no dark mode; the History's timeline row and its passage "ViewPoint and GlobalView" in the Star's section
   link to the pack page and back, and `check_history_links.py` passes.
7. Browser test (`retro-globalview.spec.mjs`): in the gallery, the examples open on the 1024 × 768 screen in light
   and dark, with the violet desktop, the message area across the top, a window's header in its colour and the
   commands in it; every shared example renders in the pack without a diagnostic and with nothing past the right
   edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the icons and the pack's own
   controls.

**R-PACK-055.TC-M1 — The pack looks like Xerox GlobalView 2.1**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside screenshots of GlobalView 2.1 (Toastytech's), and record any
difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `globalview` MUST imitate Xerox GlobalView 2.1, the Star's ViewPoint desktop as Xerox shipped it for PCs, with `framework` naming it, `version` "GlobalView 2.1", the import modules `GlobalView` and `ViewPoint`, and the menu label "Xerox GlobalView 2.1 (1996)", the year of Xerox's "What's new in version 2.1", Release Notes and Installation Guide, each "January, 1996"; it MUST stand in the Retro group in its year's place, after `cde` and before `os2` and `openstep` (R-PACK-008.C9, R-PACK-012.C9). |
| C2 | Its default device MUST be the 800 × 600 desktop window the other desktop packs use, `wide` and `tablet` the 1024 × 768 window, and its `screen` and `phone` devices the 1024 × 768 workspace the Installation Guide's GVWIN.INI gives GlobalView 2.1 on a PC, with chrome `none`, each stated on the pack page with its source. |
| C3 | The pack MUST draw GlobalView's look as it differs from the original Star: colour (the violet desktop it showed by default, `Workspace` or `Desktop`, and its coloured icons, `DesktopIcon` in an `IconColumn`, and window headers), the message area always present across the top of the screen in place of alert boxes (`MessageArea`, with `FreeDiskPages` and `HelpFolder`), a resize box in each corner of a window (`Window`), the command buttons (such as Save, Apply, Done, Close and Edit) in the window's header (`WindowCommand`), property and option sheets (`PropertySheet`, `OptionSheet`, `PropertyField`, `TextBox`), choices drawn as buttons rather than check boxes or radio buttons (`ChoiceButtons`, `ChoiceButton`, `ColorChoice`), folder contents (`FolderList`, `FolderEntry`), pop-up menus from the header's menu icons (`PopUpMenu`, `MenuCommand`), scroll bars with "−" and "+" (`ScrollBar`), and documents that open read-only until Edit is pressed (`DocumentPage`, `Heading`, `Paragraph`); each colour a token names MUST be stated on the pack page with its source, and these names MUST be accepted as element names. |
| C4 | `appearance: dark` MUST turn the pack's greys round, keeping its accent colours, and the pack page MUST say GlobalView had no dark mode. |
| C5 | The pack MUST declare its period (R-PACK-031): colour as GlobalView drew it, the pack's own glyphs for the desktop's icons (the in- and out-baskets, file drawers, folders, documents, printers and the PC's drives), other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off. |
| C6 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["globalview"]`, device `screen`, chrome `none` and a title starting "Xerox GlobalView 2.1: ": `globalview-desktop`, the GlobalView desktop with its icons and the message area and a folder open; `globalview-running`, a report open for editing in a coloured window behind its property sheet, beside a price list open read-only; and `globalview-mail`, the in-basket's mail in a window beside a Mail Note being written, with the Window menu popped up, every document, person and address invented; the conformance corpus MUST hold a case `globalview-screen` generated from `globalview-desktop` (R-REPO-004.C2). |
| C7 | The pack MUST declare the trademark notice "Xerox is a trademark of XRX Brandco LLC" as Xerox's website terms state it, and that GlobalView was a trademark of Xerox Corporation, as the 1996 manuals state it, and is not on Xerox's current list (R-PACK-008.C11), and MUST draw no Xerox logo (ADR-16). |
| C8 | The pack MUST have its page, Reference page and gallery entry like every Retro pack; rules it shares with `xerox-star` because their looks are related MAY live in a shared partial (R-PACK-018.C9); the History MUST give it a timeline row on the overview and a passage in the Star's section, or a section of its own, that tells of ViewPoint and GlobalView carrying the Star into colour and onto PCs, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `globalview` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import GlobalView` selects it; `xerox-star` renders as before; and the History's checks pass with its timeline row and passage. |

---

### R-PACK-056 — Magic Cap pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** Magic Cap pack: General Magic's communicator interface in the Retro Mobile group (F-3.C14, SRC-37#reading).

**Why this version.** Magic Cap's places, drawn as rooms and streets, are unlike any other handheld pack;
GUIdebook's tutorial, which the developer pointed to, shows its screens and lessons.

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of Magic Cap).

**As built.** Magic Cap 1.0 on Sony's Magic Link PIC-1000, which General Magic's annual report for 1996 dates to
September 1994 (MacTech, in May 1995, says "last October"; the pack page shows both), and on Motorola's Envoy from
December 1994. Sony's guide gives the screen: 480 × 320 dots, four levels of grey on a reflective FSTN panel without
backlight; the pack draws it at two points a pixel, 960 × 640, on every device. No source gives the greys'
values, so the pack's four are its own and evenly spaced. MacTech gives the control bar's tools from left to
right; the out box is not one of them but hangs on the desk's wall, as Sony's guide and IEEE Spectrum picture it.
The hallway's doors are the rooms the Sony guide names: the library, the controls, the storeroom and the game room.
The desk, the doors, the buildings, the tools and every glyph are the pack's own drawings, and the letters a font
stand-in. No built pack shares Magic Cap's look, so it has no partial.

**R-PACK-056.TC-1 — The Magic Cap 1.0 pack, its screen and its place**

1. Python test (`test_retro_magic_cap.py`): the pack's `framework`, `version` "Magic Cap 1.0", the modules
   `MagicCap` and `GeneralMagic` and the menu label "Magic Cap 1.0 (1994)"; `import MagicCap` selects
   `magic-cap`; the pack stands in the Retro Mobile group after `psion` and before `newton`.
2. Every device is the 480 × 320 screen at 960 × 640 with chrome `none`, `phone` the default.
3. The light tokens hold only the four greys; the dark tokens turn every grey round; the period is the four-grey
   palette, with the pack's own glyphs for the desk's objects, the tools, the doors and the buildings and other
   icons as words; the letters are a font stand-in.
4. The name bar with the circled question mark, the scene's name and the way back; the control bar with the desk,
   the stamper, the magic lamp, the tote bag, the tool holder, the keyboard and the trash truck in that order; the
   desk, the hallway and downtown with their objects; a window's close box and a tool's drawer above the bar; the
   lesson box, the name card, the letter tabs, message rows, the postcard and the switch are elements, each sampled
   one rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `magic-cap-desktop`, `magic-cap-running` and `magic-cap-hallway` are shared patterns for
   `magic-cap` only, with chrome `none` and a title starting "Magic Cap: ", each with the name bar and the control
   bar, rendering without a diagnostic in light and dark; no shared example omits `magic-cap`; the pack has no
   partial; the Reference page, the gallery entry and the conformance case `magic-cap-screen` are generated.
6. The pack page states the release date and where the sources differ, the screen's size and four greys with their
   source, every token colour and that the values are the pack's own, and that Magic Cap had no dark mode; the
   History's timeline row and its section "General Magic and Magic Cap" on the handhelds page link to the pack page
   and back, and `check_history_links.py` passes.
7. Browser test (`retro-magic-cap.spec.mjs`): in the gallery, the examples open on the 960 × 640 screen in light and
   dark, with the name bar, a scene and the control bar of tools; every shared example renders in the pack without
   a diagnostic and with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`);
   `period.spec.mjs` audits the icons and the pack's own controls.

**R-PACK-056.TC-M1 — The pack looks like Magic Cap 1.0**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside the pictures of Sony's Magic Link User's Guide and GUIdebook's
Magic Cap tutorial, and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `magic-cap` MUST imitate General Magic's Magic Cap as it shipped on the first communicators, with `framework` naming it, `version` "Magic Cap 1.0", the import modules `MagicCap` and `GeneralMagic`, and the menu label "Magic Cap 1.0 (1994)", the year General Magic's annual report for 1996 gives for Sony's Magic Link PIC-1000, the first communicator, shipped in September 1994 with Magic Cap 1.0; it MUST stand in the Retro Mobile group in its year's place, after `psion` and before `newton` (R-PACK-008.C9, R-PACK-012.C10). |
| C2 | Its default device MUST be `phone`, and every device MUST show the communicator's whole 480 × 320 screen at twice its size, 960 × 640, with chrome `none`; the pack page MUST state the screen's size and its four levels of grey with Sony's PIC-1000 guide as their source, and that the four grey values are the pack's own, evenly spaced, since no source gives them. |
| C3 | The pack MUST draw Magic Cap's look: its places as pictured rooms and streets (`Desk` with `DeskObject`s on its wall and desk top, `Hallway` with a `Door` for each room the Sony guide names, `Downtown` with `Building`s, and a `SceneArrow` to walk on); the name bar along the top (`NameBar`) with the scene's name after the circled question mark (`SceneName`), the date or status, and at the right the pointing hand that steps back to the scene before (`Destination`); the control bar along the bottom (`ControlBar`, `Tool`) with the tools in MacTech's order: the desk, the stamper, the magic lamp, the tote bag, the tool holder, the keyboard and the trash truck, the out box hanging on the desk's wall; a tool's drawer (`Drawer`, `Stamp`), the lesson boxes with their stop sign and buttons (`LessonBox`, `StopButton`, `MagicButton`, `ButtonColumn`), windows, name cards with their letter tabs, message rows, postcards and switches (`Window`, `NameCard`, `CardField`, `LetterTabs`, `MessageRow`, `PostCard`, `MagicSwitch`) in their forms; each colour a token names MUST be stated on the pack page with its source, and these names MUST be accepted as element names. |
| C4 | `appearance: dark` MUST give an inverted screen, and the pack page MUST say Magic Cap had no dark mode. |
| C5 | The pack MUST declare its period (R-PACK-031): the communicator's colours or greys, the pack's own drawings for the rooms, objects and tools (none traced from Magic Cap's pictures, ADR-16), other icons as their words; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off. |
| C6 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["magic-cap"]`, chrome `none` and a title starting "Magic Cap: ": `magic-cap-desktop`, the desk with its objects and the tools along the bottom; `magic-cap-running`, a postcard being written with the stamper selected and its drawer of stamps open; and `magic-cap-hallway`, the hallway with its doors and a lesson's box, every person, message and address invented; the conformance corpus MUST hold a case `magic-cap-screen` generated from `magic-cap-desktop` (R-REPO-004.C2). |
| C7 | The pack MUST declare the trademark notice that Magic Cap and General Magic were trademarks of General Magic, Inc., which went into bankruptcy from December 2002, as its 10-K and 8-K filings state, that Icras, Inc. named Magic Cap among its trademarks in 2000, as its manual states, and that no current owner is known (R-PACK-008.C11), and MUST draw no General Magic or device maker's logo (ADR-16). |
| C8 | The pack MUST have its page (in the Retro Mobile section), Reference page and gallery entry like every Retro Mobile pack; the History MUST give it a timeline row on the overview and a section on the handhelds era page that tells of General Magic, its spin-out from Apple, the room metaphor and Telescript, and the communicators that carried it, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `magic-cap` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro Mobile group; `import MagicCap` selects it; and the History's checks pass with its timeline row and section. |

---

### R-PACK-057 — Microsoft Bob pack

**Requires:** R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049

**Requirement.** Microsoft Bob pack: Bob 1.0, Microsoft's social interface over Windows (F-3.C8, SRC-37#reading).

**Why this version.** The developer asked for Bob "at least in some form"; 1.0 is the release with the most
screenshots, and its rooms and guide are its point. The pack draws its own rooms and guide rather than
Microsoft's (ADR-16).

**Verification.** TC-1 (automated: definition, rendering of every element and shared example, generated
reference and gallery, conformance, the group's order, the import module, the History's checks), TC-M1
(visual comparison with screenshots of Bob 1.0).

**As built.** Microsoft's support lifecycle gives Bob 1.0 Standard Edition a general availability date of 10 March
1995, 1.0a 30 August 1995 and the Plus Pack 12 September 1995; PC World's history gives 31 March 1995 in stores, at
$99, after the showing at CES on 7 January 1995; the pack page shows both and the label is 1995, between `irix` and
`win95`. The README of Bob 1.00a and Lineback's gallery give the 640 × 480 screen in 256 colours, the pictures
dithered to a colour cube; every token colour is a cube colour seen in Lineback's screenshots, except three the pack
page marks as its own. The guide is Tilly, a teapot of the pack's own, not Rover or any of Bob's twelve guides; it
stands on a dark plate of the pack's own so it reads against any room. The rooms, the objects, the door and its
knocker and every glyph are the pack's own drawings; there is no smiling face or Microsoft logo, and the letters are
a font stand-in for Times New Roman. No built pack shares Bob's look (win31 and win95 draw windows, Bob draws
rooms), so it has no partial.

**R-PACK-057.TC-1 — The Microsoft Bob 1.0 pack, its screen and its place**

1. Python test (`test_retro_ms_bob.py`): the pack's `framework`, `version` "Microsoft Bob 1.0", the modules
   `MicrosoftBob` and `Bob` and the menu label "Microsoft Bob (1995)"; `import MicrosoftBob` selects `ms-bob`; the
   pack stands in the Retro group after `irix` and before `win95`.
2. Every device is the 640 × 480 screen with chrome `none`, `desktop` the default.
3. Every light token colour is a colour of the cube; the dark tokens take each one step down the cube, the guide's
   plate excepted; the period is the cube's 216 colours, with the pack's own glyphs for the guide, the objects and
   the furniture and other icons as words; the letters are a font stand-in.
4. The room with its wall and floor, objects and ornaments, the names under them; the guide at the bottom right, its
   balloon, options and buttons; the exit sign; the program screens of the letter writer, the calendar, the
   checkbook and the address book; the front door and its knocker are elements, each sampled one rendering without a
   diagnostic; no logo or smiling face is drawn and the trademark notice is declared.
5. The three examples `ms-bob-desktop`, `ms-bob-running` and `ms-bob-front-door` are shared patterns for `ms-bob`
   only, with chrome `none` and a title starting "Microsoft Bob: ", each with the guide and its balloon, rendering
   without a diagnostic in light and dark; no shared example omits `ms-bob`; the pack has no partial; the Reference
   page, the gallery entry and the conformance case `ms-bob-screen` are generated.
6. The pack page states the release date and where the sources differ, the screen's size and 256 colours with their
   sources, every token colour with its source or as the pack's own, that the guide is the pack's own, and that Bob
   had no dark mode; the History's timeline row and its section "Microsoft Bob and the social interface" on the
   mainstream desktop page link to the pack page and back, and `check_history_links.py` passes.
7. Browser test (`retro-ms-bob.spec.mjs`): in the gallery, the examples open on the 640 × 480 screen in light and
   dark, with the guide at the bottom right, its balloon clear of the guide and of the room's objects, and the exit
   sign in the corner; every shared example renders in the pack without a diagnostic and with nothing past the right
   edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the icons and the pack's own
   controls.

**R-PACK-057.TC-M1 — The pack looks like Microsoft Bob 1.0**

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark, and with the wide letters of R-WEB-005.C7) beside the screenshots of Bob 1.00 in Nathan Lineback's GUI gallery,
and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).

**Realizes.** F-3

| | Statement |
|---|---|
| C1 | The pack `ms-bob` MUST imitate Microsoft Bob 1.0, with `framework` naming it, `version` "Microsoft Bob 1.0", the import modules `MicrosoftBob` and `Bob`, and the menu label "Microsoft Bob (1995)", the year Microsoft's support lifecycle gives for Bob 1.0's general availability (10 March 1995; PC World gives 31 March 1995 for its arrival in stores, and the pack page shows both); it MUST stand in the Retro group in its year's place, after `irix` and before `win95` (R-PACK-008.C9, R-PACK-012.C9). |
| C2 | Its default device MUST be `desktop`, and every device MUST be Bob's whole 640 × 480 screen with chrome `none`, since Bob filled the screen and replaced the Windows desktop; the pack page MUST state the size and the 256 colours with the README of Bob 1.00a and Lineback's gallery as their sources. |
| C3 | The pack MUST draw Bob's look: a room (`Room`) with its wall behind and its floor in front, the objects that open the programs (`RoomObject`) along the floor and on the wall, their names on tags when the room is `.names()` (as F1 shows them) or the object `.selected()`, and furniture that opens nothing (`Ornament`); the guide (`Guide`), the pack's own teapot, in the bottom right corner on a dark plate of the pack's own, speaking in a pale yellow balloon with a black outline (`GuideBalloon`) whose choices are round buttons (`BalloonOption`) and whose OK and Cancel are pills (`BalloonButton`); the exit sign in the corner (`ExitSign`); Bob's programs filling the screen (`ProgramScreen`) with a balloon of choices and large buttons (`BalloonBar`, `StyleButton`): the letter writer (`LetterPage`), the calendar (`CalendarBook`, `BookTabs`, `DayLine`), the checkbook (`AccountBook`, `CheckForm`, `CheckField`, `ShelfButton`) and the address book (`AddressBook`); and the front door with its knocker (`FrontDoor`, `DoorKnocker`) where a member of the household signs in; each colour a token names MUST be stated on the pack page with its source or as the pack's own, and these names MUST be accepted as element names. |
| C4 | `appearance: dark` MUST dim the room as at night, each colour one step down the colour cube except the plate behind the guide, which keeps its dark red so the guide's outline stays visible, and the pack page MUST say Bob had no dark mode. |
| C5 | The pack MUST declare its period (R-PACK-031): the 216 colours of the colour cube Bob's pictures were dithered to, within its 256, the pack's own drawings for its rooms, objects and guide, other icons as their words; no guide character, room picture, smiling face or logo is copied or traced from Bob, and the letters are a font stand-in for Times New Roman (ADR-16, SRC-37#reading); every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off. |
| C6 | The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["ms-bob"]`, chrome `none` and a title starting "Microsoft Bob: ": `ms-bob-desktop`, the family room with its objects named and the guide's balloon; `ms-bob-running`, the letter writer open with the guide's balloon of choices; and `ms-bob-front-door`, the front door with its knocker and the guide asking who is knocking, every person, letter and address invented; the conformance corpus MUST hold a case `ms-bob-screen` generated from `ms-bob-desktop` (R-REPO-004.C2). |
| C7 | The pack MUST declare the trademark notice that Microsoft is a trademark of the Microsoft group of companies, as Microsoft's trademark list states, and that Microsoft Bob was a product of Microsoft Corporation, which that list no longer names (R-PACK-008.C11), and MUST draw no Microsoft logo and no smiling face (ADR-16). |
| C8 | The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a section on the mainstream desktop page that tells of Bob as a social interface for beginners, why it failed and what it left behind (the Office Assistant and the guide characters), with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10. |
| V1 | Every element and every shared example renders in `ms-bob` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import MicrosoftBob` selects it; and the History's checks pass with its timeline row and section. |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.31.6 | 2026-12-21 | as built (#251): gem's Alert shows its title (the first argument) as the first line of its text and its message under it, where the first argument used to replace the message (R-PACK-022.C7); a name inside a xerox-star pictogram breaks between its words, and inside a word only when no line could hold it (R-PACK-008.C14); the tests that check both |
| 0.31.5 | 2026-12-21 | as built (#258): C12's notice names XRX Brandco LLC as the owner of Xerox, as Xerox's website terms state it, and says Alto is not on Xerox's current trademark list; the pack page cites both Xerox pages |
| 0.31.4 | 2026-12-20 | R-PACK-057 as built (#257): Microsoft Bob 1.0, labelled 'Microsoft Bob (1995)' after Microsoft's support lifecycle (general availability 10 March 1995; PC World gives 31 March in stores), between irix and win95; every device the 640 x 480 screen without chrome, 256 colours after the 1.00a README and Lineback, the colour cube as palette; the elements named; the guide Tilly, a teapot of the pack's own, on a dark plate of the pack's own; dark one cube step down, the guide's plate excepted; examples ms-bob-desktop, ms-bob-running (the letter writer) and ms-bob-front-door; the trademark notice; TC-1 and TC-M1 |
| 0.31.3 | 2026-12-20 | R-PACK-056 as built (#256): label Magic Cap 1.0 (1994) from General Magic's 1996 annual report (Magic Link PIC-1000, September 1994), after psion and before newton; every device the 480 x 320 four-grey screen at 960 x 640 from Sony's PIC-1000 guide, grey values the pack's own; elements named; control bar tools in MacTech's order, the out box on the desk's wall; hallway rooms from Sony's guide; examples magic-cap-desktop, magic-cap-running (a postcard with the stamper's drawer) and magic-cap-hallway; notice from General Magic's 10-K and 8-K and Icras's manual; no partial; TC-1 and TC-M1 |
| 0.31.2 | 2026-12-20 | R-PACK-055 as built (#255): label Xerox GlobalView 2.1 (1996) from Xerox's January 1996 What's New, Release Notes and Installation Guide, after cde and before os2; desktop 800 x 600, wide and tablet 1024 x 768, screen and phone the 1024 x 768 workspace of GVWIN.INI; elements named (MessageArea, DesktopIcon, Window, WindowCommand, sheets, ChoiceButtons, FolderList, PopUpMenu, ScrollBar, DocumentPage); examples globalview-desktop, globalview-running and globalview-mail; notice from Xerox's terms; no partial with xerox-star; TC-1 and TC-M1; R-PACK-055 as built (#255): shared examples' toasts, segmented controls and search fields drawn after R-PACK-031.C5 as in xerox-star; six short rules the same as xerox-star's |
| 0.31.1 | 2026-12-20 | R-PACK-054 as built (#254): label OS/2 Warp 4 (1996) from IBM's press release of 25 September 1996; screen and phone 640 x 480, desktop 800 x 600, wide and tablet 1024 x 768; WarpCenter, folder views, notebook (tabs along the top, page count for minor tabs) and PM controls named; title buttons taken as close, hide, maximise; examples os2-desktop, os2-running and os2-drives; notice from IBM's 2008 trademark list; TC-1 and TC-M1 |
| 0.30.5 | 2026-12-18 | as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12) |
| 0.30.4 | 2026-12-18 | as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label |
| 0.30.3 | 2026-12-17 | R-PACK-053 as built (#241): label QNX 6.2.1 Photon (2003) from the press release of 18 February 2003; screen 1024 x 768, desktop 800 x 600, phone 640 x 480; shelf and taskbar elements and the Pt widgets named; no desktop icons; examples qnx-photon-desktop, -running and -file-manager; History section QNX and Photon; TC-1 and TC-M1 |
| 0.30.2 | 2026-12-17 | as built (#240): apple2-desktop pack, Apple II DeskTop 1.1 (1986, About box and the Apple IIgs System Disk User's Guide; MouseDesk 1985 apart), after news; 560 x 192 drawn at 560 x 384, every device form; black on white, swapped in dark; menus Apple, File, View, Special, Startup, Selector with open-apple letters; striped active title bar, size box, counts in K; font stand-in, not a bitmap face; admin-console-compact, narrower three-column splits; Calculator mimic; History section in personal computers; TC-1, TC-M1 |
| 0.30.1 | 2026-12-17 | As built (#239): newton stands in the Retro Mobile group right after psion, which R-PACK-051.C1 puts first (C1, TC-1 step 1); as built (#239): psion pack, Psion Series 3a (1993, User Guide v1.0 July 1993); 480 x 160 at 960 x 320 with the key row in the case below; greys #b2b2b2, #000000 and the pack's #595959, case and key row in the same greys; menu bar dropped at the top centre; InfoMessage at the bottom right, the shared toast centred and segmented as round marks per R-PACK-031.C5; admin-console-short, tall examples continue below the screen; psion-data; trademark notice naming Motorola Solutions (2012), psion.com names no owner; History section Psion and the Series 3 |
| 0.29.2 | 2026-12-17 | as built (#237): C1 names one import module, OpenStep, matched in any case so import OPENSTEP selects it too; two names differing only in case collide |
| 0.29.1 | 2026-12-17 | as built (#237): the check mark, the two arrows, Reply, Forward and Improv's icon stay black as in nextstep; TC-1 (test_retro_openstep.py, retro-openstep.spec.mjs) and TC-M1 written; the prose names the label's year and where the colours come from |
| 0.27.7 | 2026-12-16 | as built (#227): TC-1 step 1 places beos after win95, then cde and macos9 in year order (R-PACK-012.C9), as the Retro menu is again |
| 0.27.6 | 2026-12-16 | as built (#234): the designer's rendered also waits for its gallery and its inspector, whose pack choices are drawn once the packs and the pack index are both read; TC-2 and TC-6 name the test of the index read before the packs |
| 0.27.4 | 2026-12-16 | as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10) |
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.26.26 | 2026-12-16 | audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe |
| 0.26.25 | 2026-12-16 | as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos |
| 0.26.23 | 2026-12-16 | as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts |
| 0.26.22 | 2026-12-16 | as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs |
| 0.26.20 | 2026-12-16 | as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version |
| 0.26.19 | 2026-12-16 | as built (#211): a shared example that names a device the platform lacks is drawn on the platform's widest form, SwiftUI for iOS and iPadOS on an iPad |
| 0.26.17 | 2026-12-16 | as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows |
| 0.26.16 | 2026-12-15 | as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform |
| 0.26.15 | 2026-12-15 | as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform |
| 0.26.14 | 2026-12-15 | as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit |
| 0.26.1 | 2026-12-15 | as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12) |
| 0.25.28 | 2026-12-15 | as built (#187): the tertiary and green text are android's now, at AA there (C3) |
| 0.25.27 | 2026-12-15 | as built (#186): the core's text fields, pickers, cards and lists drawn as Ionic's; text in a named colour has a readable ink |
| 0.25.26 | 2026-12-15 | as built (#185): C3 a UIDatePicker of style .compact or .wheels is the Mac's date field in the Mac idiom; C4 UIButton .gray and .tinted keep their own fills instead of being drawn as .bordered; TC-1 steps 5 and 6 |
| 0.25.24 | 2026-12-15 | as built (#182): the AppBar's title centred on iOS, the tertiary and green text a step darker, the number stepper kept, the partial's reach; the tests named |
| 0.25.23 | 2026-12-15 | as built (#181): C7 names the form's parts and the core controls drawn as Mantine's, C4 DatePicker and weeks from Monday; TC-2 names its tests |
| 0.25.22 | 2026-12-15 | as built (#180): TC-1 names its tests, Mantine's own contrast shortfalls, the palettes, radii, sizes and the error state it checks, and V1 |
| 0.25.21 | 2026-12-15 | as built (#179): C7 names the checkout's and the settings page's parts and the core controls drawn as Chakra's; TC-2 names its tests |
| 0.25.20 | 2026-12-15 | as built (#178): TC-1 names its tests, the shortfalls it names and the checks of palettes, variants and sizes; it verifies V1 too |
| 0.25.19 | 2026-12-15 | as built (#177): C7 names the split pane's parts, both modes and the core controls drawn as Ionic's; TC-2 names its tests |
| 0.25.18 | 2026-12-15 | as built (#176): TC-1 names its tests, the icon checks, the Material example and both conformance cases |
| 0.25.17 | 2026-12-14 | as built (#175): C3 the shared calendar's selected day and a stat's fall chosen for AA (brand text colour, palette red); TC-2 names its tests |
| 0.25.16 | 2026-12-14 | as built (#174): C3 FluentProvider(theme:) too, the teams-* tokens, the kit's shortfalls named, own colours chosen for AA; C4 more of the kit's names, RailItem, ChannelHeader, Page, a Persona's avatar of its own name; C5 the generated partial and SOURCES.json, Fluent's names, presence icons; C6 the marks drawn anew; TC-1 names its tests and V1 |
| 0.25.15 | 2026-12-14 | as built (#173): C1 UIKit selects catalyst only alone, listed after appkit-classic as a toolkit; C2 idioms drawn as swiftui's desktop and tablet forms inside the device's frame, data-idiom, an unknown idiom warns, no watch/vision/tv; C3 iPad column titles at 15 points, toggles as check boxes, UIPickerView a pop-up, fit draws the Mac idiom; C4 UIBarButtonItem, UIAction and UIKit's style names; C5 NSToolbar written first, consumed, warns with content; C7 lineage classes, notice extended, catalyst-ipad-idiom case, 3:1 text; TC-1 and TC-2 name their tests |
| 0.25.14 | 2026-12-14 | as built (#172): the running desktop and the mimics; C13 grouped forms as System Settings, C14 labelled pop-ups, labelsHidden, check boxes and struct rows, C15 readable text; TC-2 names its tests |
| 0.25.13 | 2026-12-14 | as built (#171): the pack with appkit-desktop — C2, C3, C5, C6, C9, C10 as built (title bar 28 and unified 52 points, the selected toolbar item's fill, the 24-point menu bar, the accent and selection blues, sortColumn:, selectedRows:, .alternatingRows(), the sheet's grabber only at fit, the 260-point alert, the mac-desktop.css partial shared with swiftui); C11 and C12 discovered: the desktop's elements under swiftui's names with Window, WindowToolbar, NSBrowserColumn, NSBrowserCell, and the three imports selecting the pack; TC-1 |
| 0.25.8 | 2026-12-14 | as built (#162): the dither keeps the picture's tone, its levels evenly spaced or not, and draws a level unmixed |
| 0.25.5 | 2026-12-14 | as built (#159): the room beside the command bar's names gives way, and a button too wide for its column ends in an ellipsis (C7, C8) |
| 0.25.4 | 2026-12-14 | appkit-classic imitates a current system and declares no period (#171) |
| 0.24.5 | 2026-12-14 | as built (#156): each colour channel of a picture is dithered by the step between its own levels |
| 0.24.3 | 2026-12-14 | as built (#158): the screen may cut the empty padding below the work item where a wider font wraps its summary (TC-1) |
| 0.24.2 | 2026-12-14 | as built (#155): named colours take the ink tokens in both appearances, a rating the star token, accent text the link token; the outline of a button, a segmented control or a stepper may be faint; TC-1 steps 7 and 8, the rendered contrast |
| 0.24.1 | 2026-12-14 | as built (#154): named colours take the ink tokens in both appearances, a rating the star token, accent text the link token; TC-1 steps 7 and 8, the rendered contrast |
| 0.24.0 | 2026-12-14 | approximate the design system's token values with the pack's own (#154, #155: the developer's answer) |
| 0.23.23 | 2026-12-14 | as built (#151): psterm's text black and from the edge, 80 by 34; the numbers on the Backgammon board are the score, over it two message lines; news-backgammon between two rolls, both positions legal; news-terminal's window as its program makes it |
| 0.23.22 | 2026-12-14 | as built (#150): corrected to the capture and the manuals: the clock's yellow disc is a fixed mark at twelve and its hands are two, the scroll thumb 18 by 16 and the arrows' ruled boxes, the menu's margin, pitch and pointer, the rule in an icon, the Color Cube's cells, the toolkit's items, fields as text on a rule, the notice |
| 0.23.21 | 2026-12-14 | as built (#149): Archives at the picture's width and place; the running applications, Word and Calc examples as drawn; a line's points under their series' symbol, the value axis; Word wraps at the ruler's R |
| 0.23.20 | 2026-12-14 | as built (#148): rules two points thick both ways, the V on applications only, one-line closed windows, prompt and command lines black on white, Word's fields white on black, the global commands' places, Archives' path and columns; Command, HelpTopic, WordText, WordParagraph, CalcSheet and Pointer named |
| 0.23.19 | 2026-12-14 | as built (#147): the window behind is the magnified one, CONFIRM a permanent panel, the font a table of 15 columns; wires drawn by inverting, gates, symbols, the width line, the arrows and the labels |
| 0.23.18 | 2026-12-14 | as built (#146): C1, C3-C8, C10, C11 and TC-1 follow the pictures of PERQemu: DP's grey-bordered windows and the title-band boxes, the menu's list with none highlighted and the scroll cursor, the unframed legend, CONFIRM over YES and NO, no check glyph, the face and the notice |
| 0.23.17 | 2026-12-14 | as built (#145): Smalltalk-76 corrected to the reference: white name tabs, a browser of four panes closed by wavy rules, the chosen item shaded grey in an inactive browser; a Bravo window given a height keeps it |
| 0.23.16 | 2026-12-14 | as built (#144): Neptune's buttons framed in the 50 % pattern and its list ends written with tildes, as the reference shows; scrollCursor on the FileEntry; the parts' element names; a segmented control's marks; the mapped icon names; the one-bit partial |
| 0.23.15 | 2026-12-14 | as built (#143): what atlassian-page and atlassian-issue show, the shared examples without variants, and the comments and ruled page table they need (C13) |
| 0.23.14 | 2026-12-14 | as built (#142): the sources of the token values and the pack's own choices, the top navigation's parts and the phone layout, the part elements, strokes with square ends, the card marks as masks of the glyphs |
| 0.23.13 | 2026-12-14 | as built (#141): what slds-list-view and slds-home show, the shared examples without variants and their readable named colours in dark |
| 0.23.12 | 2026-12-14 | as built (#140): the sources and versions of the hook values and icons, the generated icon partial and the attribution in the stylesheet, the core names without an SLDS icon, the phone frame, the part elements; SLDS 2's packages are not BSD |
| 0.23.1 | 2026-12-14 | test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152) |
| 0.19.28 | 2026-11-29 | as built (#134): the Desks Overview's menu bar across its top; System Manager's menu bar, bulleted categories on #3e7188 (the chosen one's bullet #00aa55), its page on #ffffe7 and its status line; the examples irix-running, irix-winterm, irix-jot and irix-system-manager as drawn, the example site also showing System Manager; TC-1 step 4 checks them |
| 0.19.27 | 2026-11-29 | as built (#133): modules IRIX, IndigoMagic, SGIMotif, SGI (Motif is cde's); the default scheme's colours recorded; 4Dwm title at the left after the window-menu button, resize-corner grooves; icon sizes and label colours; Motif controls; Directory View and Desks Overview parts; elements IconView, Desk, DeskWindow, SgiLogo, MenuBar, MenuTitle and modifiers submenu, highlighted; period truecolor/text/photo; the cube as an SVG mask, notice owned by Hewlett Packard Enterprise; no partial needed |
| 0.19.25 | 2026-11-29 | as built (#116): C10, a palette of greys only dithers the picture's grey; TC-1 step 1 (period-d) |
| 0.19.24 | 2026-11-29 | as built (#115): C3 title and menu pens; C5 the drag bar's lines, a blue active title; C6 the complemented highlight and the Amiga key masked from SVG; C11 the Calculator's keys, the Clock inactive; C12 (new) the period: four pens and the alert's red, own icons, dither-palette, the paint mimic kept to four pens, every shared example in the Workbench's forms; C13 (new) the pack's own 16 x 16 glyphs for its icons; TC-1 steps 3 and 7, TC-2 (new), TC-M1 |
| 0.19.23 | 2026-11-29 | as built (#114): the rainbow Apple logo (SVG mask painted with the stripes, now Color-menu colours) on the Apple menu, boot screen and About box (C3, C4); the Finder example renamed gsos-desktop with the System 6.0.1 menus (C10); C15 (new) the system examples gsos-desktop and gsos-running (Teach with Find File and the Calculator); C16 (new) the period: sixteen colours, own pixel icons, shared examples in GS/OS's forms; TC-1 steps 3 and 6, TC-2 (new), TC-M1 |
| 0.19.18 | 2026-11-29 | as built (#104): C9 the gallery example is amiga-desktop (the Workbench and Utilities windows, the disks, the RAM disk and the Trashcan); C11 (new) amiga-running, amiga-paint (in the style of Deluxe Paint) and amiga-basic (in the style of AmigaBASIC) in the four pens, both desktops on the example-site page; TC-1 steps 6 and 7 |
| 0.19.11 | 2026-11-29 | as built (#74): the blackberry pack built: the 480 x 360 screen with the case outside on every form, the Precision theme repeated in dark, the banner with its indicators, the Home screen with the application grid or the dock, the title bar, lists with date separators and the focus highlight, the BlackBerry menu at the right, dialogs with stacked buttons, the added elements, the examples blackberry-desktop (blackberry-screen), blackberry-running, blackberry-messenger and blackberry-calendar, the period with nine shared examples omitted, the BlackBerry logo and its notice; TC-1, TC-M1 |
| 0.19.10 | 2026-11-29 | as built (#73): the wince pack built: the 480 x 640 screen with the case outside on every form, the Pocket PC 2002 theme repeated in dark, the navigation bar with the Windows flag and ok, the Start menu with its recent programs, the Today screen, the command bar with New, its menus and the input-panel button, the input panel, bottom tabs, message boxes and notifications, the added elements, the examples wince-desktop (wince-screen), wince-running and wince-calendar, the period with nine shared examples omitted, the Windows logo and its notice; TC-1, TC-M1 |
| 0.19.9 | 2026-11-29 | as built (#72): the palm pack built: the 320 x 440 face with the case outside on every form, the LCD greys and the inverted backlit screen, the silkscreen kept in dark, form title tabs, the Launcher with the battery gauge, buttons, push buttons, triggers, fields, menus, scroll bars and alerts, the added elements, the examples palm-desktop (palm-screen), palm-running and palm-datebook, the period with nine shared examples omitted, the Palm and HotSync logos and their notice; TC-1, TC-M1 |
| 0.19.8 | 2026-11-29 | as built (#71): the newton pack built: the 320 x 480 screen upright with the case outside, the other forms on their side, the LCD tones and the backlit screen, the button bar with the keyboard and clock, the Notepad, status bars, slips, pickers, the Extras drawer, Dates and the keyboard, the added elements, the examples newton-desktop (newton-screen), newton-running and newton-dates, the period with six shared examples omitted, the logo and its notice; TC-1, TC-M1 |
| 0.19.7 | 2026-11-29 | as built (#70): the beos pack built: the 1024 x 768 screen with the bezel outside, the BeOS R5 colours repeated in dark, the tab and document window, the Deskbar with the real BeOS logo and the tray below it, the controls and Tracker views, the added elements, the examples beos-desktop (beos-screen), beos-running and beos-mediaplayer, the period, the logo and its notice; TC-1, TC-M1 |
| 0.19.6 | 2026-11-29 | as built (#69): the riscos pack built — mode 20 devices with the bezel outside, the sixteen Wimp colours (cream #EEEEBB focus, mid grey #999999 wells) repeated in dark, the icon bar's places, window furniture and focus, menu, save box and control forms, the elements DiscIcon, TaskManagerIcon, BumpIcon and Toolbox, the examples riscos-desktop (riscos-screen), riscos-running and riscos-draw, the period, the Acorn logo and its notice; TC-1, TC-M1 |
| 0.19.5 | 2026-11-29 | as built (#68): the geos pack built — devices, the outlined C64 border, inverted dark tokens, the deskTop's places, the notepad page and border area, dialog box and menu forms, the elements AppScreen, DocumentTitle, DeskAccessory, GeosInfo, Ruler and PatternPalette, the examples geos-desktop (geos-screen), geos-running and geos-paint, the period, the Commodore logo and its notice; TC-1, TC-M1 |
| 0.19.4 | 2026-11-29 | as built (#67): the gem pack built — devices, monochrome dark tokens, drawers drawn 64 points tall down the left, inactive windows, MenuSeparator and DesktopInfo, the examples gem-desktop (gem-screen), gem-running and gem-basic, the period, the Atari logo and its notice; TC-1 steps 1, 3, 6, 7, TC-M1 |
| 0.18.1 | 2026-11-29 | as built (#109): C11 the win1-desktop and win1-running examples, C12 the shared examples in Windows 1.0 forms; TC-1 steps 6 and 7, TC-M1 |
| 0.17.5 | 2026-11-28 | as built (#108): C5 the two desktops' contents and order, C6 also C5's examples with the pattern text, C7 the colours and the forms of core elements, TC-1 the tests |
| 0.17.2 | 2026-11-28 | as built (#106): the pack's own icons (glyphs, C8), the text fallback (C9), the figure's picture filters and the imagery token (C10), placeholders and avatar initials (C11); C1 icons keys, C4 the colours checked and dithered elements, C5 the nearest controls measured; TC-1 and TC-2 name the tests; as built (#106): C3 and C4 give SRC-18's colours at the standard EGA levels (#FFFF55, #5555FF, #FFFFFF, #FF5555, #55FFFF, #55FF55), the period palette of R-PACK-031; TC-1 step 3 the same values |
| 0.15.3 | 2026-11-28 | as built (#103): C13 the mimic parts Ruler, TabStop, Palette and ToolButton; C14 the screen bezel drawn outside the 640 x 400 screen; TC-1 steps 6 and 7 name the tests |
| 0.15.1 | 2026-11-28 | as built (#66): C2 the other devices and the window device; C3 names the palette and window-part tokens, Topaz and its aliases, the dark tokens repeat the palette; C4 ScreenTitleBar with the memory as a Text child, unpositioned disks down the right edge; C5 inactive title bars blue, scroll gadgets on workbench and drawer windows only, Shell and Clock variants; C6 MenuStrip and Menu, ghosted and check-mark items, the neutral Amiga-key glyph (ADR-16.D1); C7 the requester window and the Guru defaults; C8 adds Menu and the modifiers; C9 names the example amiga-workbench-screen; C10 says how amiga-screen is generated; TC-1 names AmigaPackTests and the browser test |
| 0.15.0 | 2026-11-28 | SRC-22: C12: a second Finder window, and word processor, card stack and paint program mimics |
| 0.14.7 | 2026-11-28 | as built (#65): C3 names the gs- colour tokens and logo-1..6 (a neutral striped glyph for the logo, ADR-16.D1); C4 the glyph and ExtensionIcon; C6 unpositioned volumes stack, .iconColor takes camel-case colour names; C8 FontMenu, SizeMenu, StyleMenu; C9 adds SizeMenu; C10 names the example gsos-finder-desktop; C11 says how gsos-screen is generated; TC-1 names GsosPackTests and the browser test |
| 0.14.6 | 2026-11-28 | as built (#64): C5 covers the frame's window chrome caption too; C9 names the gallery example win1-calendar-cardfile (desktop, chrome none); C10 says win1-screen is generated by gen_conformance.py from that pattern; TC-1 names Win1PackTests and the browser test |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-PACK-008: unaffected (#81) |
| 0.12.6 | 2026-11-27 | re-checked after the #55 as-built records of R-PACK-018 |
| 0.12.4 | 2026-11-27 | re-checked after the #54 as-built records, released with them |
| 0.12.3 | 2026-11-27 | re-checked after R-PACK-018 0.12.2 (#54): no obligation changed |
| 0.11.0 | 2026-11-27 | Page created (SRC-18) |
| 0.31.5 | 2026-12-21 | as built (#258): C12's notice names XRX Brandco LLC as the owner of Xerox, as Xerox's website terms state it, and says Alto is not on Xerox's current trademark list; the pack page cites both Xerox pages |
| 0.31.4 | 2026-12-20 | R-PACK-057 as built (#257): Microsoft Bob 1.0, labelled 'Microsoft Bob (1995)' after Microsoft's support lifecycle (general availability 10 March 1995; PC World gives 31 March in stores), between irix and win95; every device the 640 x 480 screen without chrome, 256 colours after the 1.00a README and Lineback, the colour cube as palette; the elements named; the guide Tilly, a teapot of the pack's own, on a dark plate of the pack's own; dark one cube step down, the guide's plate excepted; examples ms-bob-desktop, ms-bob-running (the letter writer) and ms-bob-front-door; the trademark notice; TC-1 and TC-M1 |
| 0.31.3 | 2026-12-20 | R-PACK-056 as built (#256): label Magic Cap 1.0 (1994) from General Magic's 1996 annual report (Magic Link PIC-1000, September 1994), after psion and before newton; every device the 480 x 320 four-grey screen at 960 x 640 from Sony's PIC-1000 guide, grey values the pack's own; elements named; control bar tools in MacTech's order, the out box on the desk's wall; hallway rooms from Sony's guide; examples magic-cap-desktop, magic-cap-running (a postcard with the stamper's drawer) and magic-cap-hallway; notice from General Magic's 10-K and 8-K and Icras's manual; no partial; TC-1 and TC-M1 |
| 0.31.2 | 2026-12-20 | R-PACK-055 as built (#255): label Xerox GlobalView 2.1 (1996) from Xerox's January 1996 What's New, Release Notes and Installation Guide, after cde and before os2; desktop 800 x 600, wide and tablet 1024 x 768, screen and phone the 1024 x 768 workspace of GVWIN.INI; elements named (MessageArea, DesktopIcon, Window, WindowCommand, sheets, ChoiceButtons, FolderList, PopUpMenu, ScrollBar, DocumentPage); examples globalview-desktop, globalview-running and globalview-mail; notice from Xerox's terms; no partial with xerox-star; TC-1 and TC-M1; R-PACK-055 as built (#255): shared examples' toasts, segmented controls and search fields drawn after R-PACK-031.C5 as in xerox-star; six short rules the same as xerox-star's |
| 0.31.1 | 2026-12-20 | R-PACK-054 as built (#254): label OS/2 Warp 4 (1996) from IBM's press release of 25 September 1996; screen and phone 640 x 480, desktop 800 x 600, wide and tablet 1024 x 768; WarpCenter, folder views, notebook (tabs along the top, page count for minor tabs) and PM controls named; title buttons taken as close, hide, maximise; examples os2-desktop, os2-running and os2-drives; notice from IBM's 2008 trademark list; TC-1 and TC-M1 |
| 0.30.5 | 2026-12-18 | as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12) |
| 0.30.4 | 2026-12-18 | as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label |
| 0.30.3 | 2026-12-17 | R-PACK-053 as built (#241): label QNX 6.2.1 Photon (2003) from the press release of 18 February 2003; screen 1024 x 768, desktop 800 x 600, phone 640 x 480; shelf and taskbar elements and the Pt widgets named; no desktop icons; examples qnx-photon-desktop, -running and -file-manager; History section QNX and Photon; TC-1 and TC-M1 |
| 0.30.2 | 2026-12-17 | as built (#240): apple2-desktop pack, Apple II DeskTop 1.1 (1986, About box and the Apple IIgs System Disk User's Guide; MouseDesk 1985 apart), after news; 560 x 192 drawn at 560 x 384, every device form; black on white, swapped in dark; menus Apple, File, View, Special, Startup, Selector with open-apple letters; striped active title bar, size box, counts in K; font stand-in, not a bitmap face; admin-console-compact, narrower three-column splits; Calculator mimic; History section in personal computers; TC-1, TC-M1 |
| 0.30.1 | 2026-12-17 | As built (#239): newton stands in the Retro Mobile group right after psion, which R-PACK-051.C1 puts first (C1, TC-1 step 1); as built (#239): psion pack, Psion Series 3a (1993, User Guide v1.0 July 1993); 480 x 160 at 960 x 320 with the key row in the case below; greys #b2b2b2, #000000 and the pack's #595959, case and key row in the same greys; menu bar dropped at the top centre; InfoMessage at the bottom right, the shared toast centred and segmented as round marks per R-PACK-031.C5; admin-console-short, tall examples continue below the screen; psion-data; trademark notice naming Motorola Solutions (2012), psion.com names no owner; History section Psion and the Series 3 |
| 0.29.2 | 2026-12-17 | as built (#237): C1 names one import module, OpenStep, matched in any case so import OPENSTEP selects it too; two names differing only in case collide |
| 0.29.1 | 2026-12-17 | as built (#237): the check mark, the two arrows, Reply, Forward and Improv's icon stay black as in nextstep; TC-1 (test_retro_openstep.py, retro-openstep.spec.mjs) and TC-M1 written; the prose names the label's year and where the colours come from |
| 0.27.7 | 2026-12-16 | as built (#227): TC-1 step 1 places beos after win95, then cde and macos9 in year order (R-PACK-012.C9), as the Retro menu is again |
| 0.27.6 | 2026-12-16 | as built (#234): the designer's rendered also waits for its gallery and its inspector, whose pack choices are drawn once the packs and the pack index are both read; TC-2 and TC-6 name the test of the index read before the packs |
| 0.27.4 | 2026-12-16 | as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10) |
| 0.27.1 | 2026-12-16 | as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos |
| 0.26.26 | 2026-12-16 | audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe |
| 0.26.25 | 2026-12-16 | as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos |
| 0.26.23 | 2026-12-16 | as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts |
| 0.26.22 | 2026-12-16 | as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs |
| 0.26.20 | 2026-12-16 | as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version |
| 0.26.19 | 2026-12-16 | as built (#211): a shared example that names a device the platform lacks is drawn on the platform's widest form, SwiftUI for iOS and iPadOS on an iPad |
| 0.26.17 | 2026-12-16 | as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows |
| 0.26.16 | 2026-12-15 | as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform |
| 0.26.15 | 2026-12-15 | as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform |
| 0.26.14 | 2026-12-15 | as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit |
| 0.26.1 | 2026-12-15 | as built (#188): the shared examples readable and on their screen in every pack (R-PACK-008.C45, TC-2); a chart grows at most 1.3 times (R-REND-012.C5); win1's short events on one line (R-PACK-020.C12) |
| 0.25.28 | 2026-12-15 | as built (#187): the tertiary and green text are android's now, at AA there (C3) |
| 0.25.27 | 2026-12-15 | as built (#186): the core's text fields, pickers, cards and lists drawn as Ionic's; text in a named colour has a readable ink |
| 0.25.26 | 2026-12-15 | as built (#185): C3 a UIDatePicker of style .compact or .wheels is the Mac's date field in the Mac idiom; C4 UIButton .gray and .tinted keep their own fills instead of being drawn as .bordered; TC-1 steps 5 and 6 |
| 0.25.24 | 2026-12-15 | as built (#182): the AppBar's title centred on iOS, the tertiary and green text a step darker, the number stepper kept, the partial's reach; the tests named |
| 0.25.23 | 2026-12-15 | as built (#181): C7 names the form's parts and the core controls drawn as Mantine's, C4 DatePicker and weeks from Monday; TC-2 names its tests |
| 0.25.22 | 2026-12-15 | as built (#180): TC-1 names its tests, Mantine's own contrast shortfalls, the palettes, radii, sizes and the error state it checks, and V1 |
| 0.25.21 | 2026-12-15 | as built (#179): C7 names the checkout's and the settings page's parts and the core controls drawn as Chakra's; TC-2 names its tests |
| 0.25.20 | 2026-12-15 | as built (#178): TC-1 names its tests, the shortfalls it names and the checks of palettes, variants and sizes; it verifies V1 too |
| 0.25.19 | 2026-12-15 | as built (#177): C7 names the split pane's parts, both modes and the core controls drawn as Ionic's; TC-2 names its tests |
| 0.25.18 | 2026-12-15 | as built (#176): TC-1 names its tests, the icon checks, the Material example and both conformance cases |
| 0.25.17 | 2026-12-14 | as built (#175): C3 the shared calendar's selected day and a stat's fall chosen for AA (brand text colour, palette red); TC-2 names its tests |
| 0.25.16 | 2026-12-14 | as built (#174): C3 FluentProvider(theme:) too, the teams-* tokens, the kit's shortfalls named, own colours chosen for AA; C4 more of the kit's names, RailItem, ChannelHeader, Page, a Persona's avatar of its own name; C5 the generated partial and SOURCES.json, Fluent's names, presence icons; C6 the marks drawn anew; TC-1 names its tests and V1 |
| 0.25.15 | 2026-12-14 | as built (#173): C1 UIKit selects catalyst only alone, listed after appkit-classic as a toolkit; C2 idioms drawn as swiftui's desktop and tablet forms inside the device's frame, data-idiom, an unknown idiom warns, no watch/vision/tv; C3 iPad column titles at 15 points, toggles as check boxes, UIPickerView a pop-up, fit draws the Mac idiom; C4 UIBarButtonItem, UIAction and UIKit's style names; C5 NSToolbar written first, consumed, warns with content; C7 lineage classes, notice extended, catalyst-ipad-idiom case, 3:1 text; TC-1 and TC-2 name their tests |
| 0.25.14 | 2026-12-14 | as built (#172): the running desktop and the mimics; C13 grouped forms as System Settings, C14 labelled pop-ups, labelsHidden, check boxes and struct rows, C15 readable text; TC-2 names its tests |
| 0.25.13 | 2026-12-14 | as built (#171): the pack with appkit-desktop — C2, C3, C5, C6, C9, C10 as built (title bar 28 and unified 52 points, the selected toolbar item's fill, the 24-point menu bar, the accent and selection blues, sortColumn:, selectedRows:, .alternatingRows(), the sheet's grabber only at fit, the 260-point alert, the mac-desktop.css partial shared with swiftui); C11 and C12 discovered: the desktop's elements under swiftui's names with Window, WindowToolbar, NSBrowserColumn, NSBrowserCell, and the three imports selecting the pack; TC-1 |
| 0.25.8 | 2026-12-14 | as built (#162): the dither keeps the picture's tone, its levels evenly spaced or not, and draws a level unmixed |
| 0.25.5 | 2026-12-14 | as built (#159): the room beside the command bar's names gives way, and a button too wide for its column ends in an ellipsis (C7, C8) |
| 0.25.4 | 2026-12-14 | appkit-classic imitates a current system and declares no period (#171) |
| 0.24.5 | 2026-12-14 | as built (#156): each colour channel of a picture is dithered by the step between its own levels |
| 0.24.3 | 2026-12-14 | as built (#158): the screen may cut the empty padding below the work item where a wider font wraps its summary (TC-1) |
| 0.24.2 | 2026-12-14 | as built (#155): named colours take the ink tokens in both appearances, a rating the star token, accent text the link token; the outline of a button, a segmented control or a stepper may be faint; TC-1 steps 7 and 8, the rendered contrast |
| 0.24.1 | 2026-12-14 | as built (#154): named colours take the ink tokens in both appearances, a rating the star token, accent text the link token; TC-1 steps 7 and 8, the rendered contrast |
| 0.24.0 | 2026-12-14 | approximate the design system's token values with the pack's own (#154, #155: the developer's answer) |
| 0.23.23 | 2026-12-14 | as built (#151): psterm's text black and from the edge, 80 by 34; the numbers on the Backgammon board are the score, over it two message lines; news-backgammon between two rolls, both positions legal; news-terminal's window as its program makes it |
| 0.23.22 | 2026-12-14 | as built (#150): corrected to the capture and the manuals: the clock's yellow disc is a fixed mark at twelve and its hands are two, the scroll thumb 18 by 16 and the arrows' ruled boxes, the menu's margin, pitch and pointer, the rule in an icon, the Color Cube's cells, the toolkit's items, fields as text on a rule, the notice |
| 0.23.21 | 2026-12-14 | as built (#149): Archives at the picture's width and place; the running applications, Word and Calc examples as drawn; a line's points under their series' symbol, the value axis; Word wraps at the ruler's R |
| 0.23.20 | 2026-12-14 | as built (#148): rules two points thick both ways, the V on applications only, one-line closed windows, prompt and command lines black on white, Word's fields white on black, the global commands' places, Archives' path and columns; Command, HelpTopic, WordText, WordParagraph, CalcSheet and Pointer named |
| 0.23.19 | 2026-12-14 | as built (#147): the window behind is the magnified one, CONFIRM a permanent panel, the font a table of 15 columns; wires drawn by inverting, gates, symbols, the width line, the arrows and the labels |
| 0.23.18 | 2026-12-14 | as built (#146): C1, C3-C8, C10, C11 and TC-1 follow the pictures of PERQemu: DP's grey-bordered windows and the title-band boxes, the menu's list with none highlighted and the scroll cursor, the unframed legend, CONFIRM over YES and NO, no check glyph, the face and the notice |
| 0.23.17 | 2026-12-14 | as built (#145): Smalltalk-76 corrected to the reference: white name tabs, a browser of four panes closed by wavy rules, the chosen item shaded grey in an inactive browser; a Bravo window given a height keeps it |
| 0.23.16 | 2026-12-14 | as built (#144): Neptune's buttons framed in the 50 % pattern and its list ends written with tildes, as the reference shows; scrollCursor on the FileEntry; the parts' element names; a segmented control's marks; the mapped icon names; the one-bit partial |
| 0.23.15 | 2026-12-14 | as built (#143): what atlassian-page and atlassian-issue show, the shared examples without variants, and the comments and ruled page table they need (C13) |
| 0.23.14 | 2026-12-14 | as built (#142): the sources of the token values and the pack's own choices, the top navigation's parts and the phone layout, the part elements, strokes with square ends, the card marks as masks of the glyphs |
| 0.23.13 | 2026-12-14 | as built (#141): what slds-list-view and slds-home show, the shared examples without variants and their readable named colours in dark |
| 0.23.12 | 2026-12-14 | as built (#140): the sources and versions of the hook values and icons, the generated icon partial and the attribution in the stylesheet, the core names without an SLDS icon, the phone frame, the part elements; SLDS 2's packages are not BSD |
| 0.23.1 | 2026-12-14 | test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152) |
| 0.19.28 | 2026-11-29 | as built (#134): the Desks Overview's menu bar across its top; System Manager's menu bar, bulleted categories on #3e7188 (the chosen one's bullet #00aa55), its page on #ffffe7 and its status line; the examples irix-running, irix-winterm, irix-jot and irix-system-manager as drawn, the example site also showing System Manager; TC-1 step 4 checks them |
| 0.19.27 | 2026-11-29 | as built (#133): modules IRIX, IndigoMagic, SGIMotif, SGI (Motif is cde's); the default scheme's colours recorded; 4Dwm title at the left after the window-menu button, resize-corner grooves; icon sizes and label colours; Motif controls; Directory View and Desks Overview parts; elements IconView, Desk, DeskWindow, SgiLogo, MenuBar, MenuTitle and modifiers submenu, highlighted; period truecolor/text/photo; the cube as an SVG mask, notice owned by Hewlett Packard Enterprise; no partial needed |
| 0.19.25 | 2026-11-29 | as built (#116): C10, a palette of greys only dithers the picture's grey; TC-1 step 1 (period-d) |
| 0.19.24 | 2026-11-29 | as built (#115): C3 title and menu pens; C5 the drag bar's lines, a blue active title; C6 the complemented highlight and the Amiga key masked from SVG; C11 the Calculator's keys, the Clock inactive; C12 (new) the period: four pens and the alert's red, own icons, dither-palette, the paint mimic kept to four pens, every shared example in the Workbench's forms; C13 (new) the pack's own 16 x 16 glyphs for its icons; TC-1 steps 3 and 7, TC-2 (new), TC-M1 |
| 0.19.23 | 2026-11-29 | as built (#114): the rainbow Apple logo (SVG mask painted with the stripes, now Color-menu colours) on the Apple menu, boot screen and About box (C3, C4); the Finder example renamed gsos-desktop with the System 6.0.1 menus (C10); C15 (new) the system examples gsos-desktop and gsos-running (Teach with Find File and the Calculator); C16 (new) the period: sixteen colours, own pixel icons, shared examples in GS/OS's forms; TC-1 steps 3 and 6, TC-2 (new), TC-M1 |
| 0.19.18 | 2026-11-29 | as built (#104): C9 the gallery example is amiga-desktop (the Workbench and Utilities windows, the disks, the RAM disk and the Trashcan); C11 (new) amiga-running, amiga-paint (in the style of Deluxe Paint) and amiga-basic (in the style of AmigaBASIC) in the four pens, both desktops on the example-site page; TC-1 steps 6 and 7 |
| 0.19.11 | 2026-11-29 | as built (#74): the blackberry pack built: the 480 x 360 screen with the case outside on every form, the Precision theme repeated in dark, the banner with its indicators, the Home screen with the application grid or the dock, the title bar, lists with date separators and the focus highlight, the BlackBerry menu at the right, dialogs with stacked buttons, the added elements, the examples blackberry-desktop (blackberry-screen), blackberry-running, blackberry-messenger and blackberry-calendar, the period with nine shared examples omitted, the BlackBerry logo and its notice; TC-1, TC-M1 |
| 0.19.10 | 2026-11-29 | as built (#73): the wince pack built: the 480 x 640 screen with the case outside on every form, the Pocket PC 2002 theme repeated in dark, the navigation bar with the Windows flag and ok, the Start menu with its recent programs, the Today screen, the command bar with New, its menus and the input-panel button, the input panel, bottom tabs, message boxes and notifications, the added elements, the examples wince-desktop (wince-screen), wince-running and wince-calendar, the period with nine shared examples omitted, the Windows logo and its notice; TC-1, TC-M1 |
| 0.19.9 | 2026-11-29 | as built (#72): the palm pack built: the 320 x 440 face with the case outside on every form, the LCD greys and the inverted backlit screen, the silkscreen kept in dark, form title tabs, the Launcher with the battery gauge, buttons, push buttons, triggers, fields, menus, scroll bars and alerts, the added elements, the examples palm-desktop (palm-screen), palm-running and palm-datebook, the period with nine shared examples omitted, the Palm and HotSync logos and their notice; TC-1, TC-M1 |
| 0.19.8 | 2026-11-29 | as built (#71): the newton pack built: the 320 x 480 screen upright with the case outside, the other forms on their side, the LCD tones and the backlit screen, the button bar with the keyboard and clock, the Notepad, status bars, slips, pickers, the Extras drawer, Dates and the keyboard, the added elements, the examples newton-desktop (newton-screen), newton-running and newton-dates, the period with six shared examples omitted, the logo and its notice; TC-1, TC-M1 |
| 0.19.7 | 2026-11-29 | as built (#70): the beos pack built: the 1024 x 768 screen with the bezel outside, the BeOS R5 colours repeated in dark, the tab and document window, the Deskbar with the real BeOS logo and the tray below it, the controls and Tracker views, the added elements, the examples beos-desktop (beos-screen), beos-running and beos-mediaplayer, the period, the logo and its notice; TC-1, TC-M1 |
| 0.19.6 | 2026-11-29 | as built (#69): the riscos pack built — mode 20 devices with the bezel outside, the sixteen Wimp colours (cream #EEEEBB focus, mid grey #999999 wells) repeated in dark, the icon bar's places, window furniture and focus, menu, save box and control forms, the elements DiscIcon, TaskManagerIcon, BumpIcon and Toolbox, the examples riscos-desktop (riscos-screen), riscos-running and riscos-draw, the period, the Acorn logo and its notice; TC-1, TC-M1 |
| 0.19.5 | 2026-11-29 | as built (#68): the geos pack built — devices, the outlined C64 border, inverted dark tokens, the deskTop's places, the notepad page and border area, dialog box and menu forms, the elements AppScreen, DocumentTitle, DeskAccessory, GeosInfo, Ruler and PatternPalette, the examples geos-desktop (geos-screen), geos-running and geos-paint, the period, the Commodore logo and its notice; TC-1, TC-M1 |
| 0.19.4 | 2026-11-29 | as built (#67): the gem pack built — devices, monochrome dark tokens, drawers drawn 64 points tall down the left, inactive windows, MenuSeparator and DesktopInfo, the examples gem-desktop (gem-screen), gem-running and gem-basic, the period, the Atari logo and its notice; TC-1 steps 1, 3, 6, 7, TC-M1 |
| 0.18.1 | 2026-11-29 | as built (#109): C11 the win1-desktop and win1-running examples, C12 the shared examples in Windows 1.0 forms; TC-1 steps 6 and 7, TC-M1 |
| 0.17.5 | 2026-11-28 | as built (#108): C5 the two desktops' contents and order, C6 also C5's examples with the pattern text, C7 the colours and the forms of core elements, TC-1 the tests |
| 0.17.2 | 2026-11-28 | as built (#106): the pack's own icons (glyphs, C8), the text fallback (C9), the figure's picture filters and the imagery token (C10), placeholders and avatar initials (C11); C1 icons keys, C4 the colours checked and dithered elements, C5 the nearest controls measured; TC-1 and TC-2 name the tests; as built (#106): C3 and C4 give SRC-18's colours at the standard EGA levels (#FFFF55, #5555FF, #FFFFFF, #FF5555, #55FFFF, #55FF55), the period palette of R-PACK-031; TC-1 step 3 the same values |
| 0.15.3 | 2026-11-28 | as built (#103): C13 the mimic parts Ruler, TabStop, Palette and ToolButton; C14 the screen bezel drawn outside the 640 x 400 screen; TC-1 steps 6 and 7 name the tests |
| 0.15.1 | 2026-11-28 | as built (#66): C2 the other devices and the window device; C3 names the palette and window-part tokens, Topaz and its aliases, the dark tokens repeat the palette; C4 ScreenTitleBar with the memory as a Text child, unpositioned disks down the right edge; C5 inactive title bars blue, scroll gadgets on workbench and drawer windows only, Shell and Clock variants; C6 MenuStrip and Menu, ghosted and check-mark items, the neutral Amiga-key glyph (ADR-16.D1); C7 the requester window and the Guru defaults; C8 adds Menu and the modifiers; C9 names the example amiga-workbench-screen; C10 says how amiga-screen is generated; TC-1 names AmigaPackTests and the browser test |
| 0.15.0 | 2026-11-28 | SRC-22: C12: a second Finder window, and word processor, card stack and paint program mimics |
| 0.14.7 | 2026-11-28 | as built (#65): C3 names the gs- colour tokens and logo-1..6 (a neutral striped glyph for the logo, ADR-16.D1); C4 the glyph and ExtensionIcon; C6 unpositioned volumes stack, .iconColor takes camel-case colour names; C8 FontMenu, SizeMenu, StyleMenu; C9 adds SizeMenu; C10 names the example gsos-finder-desktop; C11 says how gsos-screen is generated; TC-1 names GsosPackTests and the browser test |
| 0.14.6 | 2026-11-28 | as built (#64): C5 covers the frame's window chrome caption too; C9 names the gallery example win1-calendar-cardfile (desktop, chrome none); C10 says win1-screen is generated by gen_conformance.py from that pattern; TC-1 names Win1PackTests and the browser test |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.12.11 | 2026-11-27 | re-checked against R-PACK-008: unaffected (#81) |
| 0.12.6 | 2026-11-27 | re-checked after the #55 as-built records of R-PACK-018 |
| 0.12.4 | 2026-11-27 | re-checked after the #54 as-built records, released with them |
| 0.12.3 | 2026-11-27 | re-checked after R-PACK-018 0.12.2 (#54): no obligation changed |
| 0.11.0 | 2026-11-27 | Page created (SRC-18) |
