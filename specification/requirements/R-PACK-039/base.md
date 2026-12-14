---
id: R-PACK-039
title: Sun NeWS pack
status: active
version: 0.23.0
rev: 0
page: PACK.5
slot: reqs
order: 18
source: [SRC-30]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-25]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001]
hash: 9b3c8895249e
---

C1: The pack `news` MUST imitate Sun's NeWS 1.1 (1988) with the Lite toolkit (SRC-30#version), with `framework` naming it, `version` "NeWS 1.1", and the import modules `NeWS`, `SunNeWS` and `LiteToolkit`, listed in the Retro group after `geos` (R-PACK-008.C9).
C2: Its default device MUST be `desktop` at 1152 × 900 points, the whole workstation screen, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 1152 × 900), the screen content exactly that size (R-DEV-001.C4), and chrome `window` on a `window` device of 640 × 480 points drawn as a LiteWindow (C4).
C3: Its light tokens MUST take their values from the reference capture (SRC-30#refs): `desktop` `#3f9fbf`, `bg` `#ffffff` and `fg` `#000000` (windows, menus and controls), `frame` `#000000`, `menu-bg` `#ffffff`, `menu-fg` `#000000`, `menu-shadow` `#7f7f7f`, `hilite-bg` `#000000` and `hilite-fg` `#ffffff` (a chosen menu item), `trough` `#bfbfbf`, `clock-rim` `#bfbfbf`, `clock-hand` `#7f9fff`, `clock-second` `#ffff00`, `board` `#bf9f7f`, `board-point` `#7f3f00`, `piece-light` `#bf7f00` and `piece-dark` `#3f1f00`, and every colour token base sets; text MUST use a Times-style serif font (`font` starting with `Times` and ending in serif fallbacks), italic in window titles, and terminals a Courier-style fixed-width font (`font-mono`); its dark tokens MUST repeat the light ones, since NeWS had no dark appearance.
C4: A window (`LiteWindow`, the `window` device chrome, and the windows of the pack's applications) MUST be drawn as the Lite toolkit draws it: a 1-point black outline, a 14-point white border on all four sides, and the client area inside it in its own 1-point black outline; the title centred in the top border in italic; the circular close control (two curved arrows) over the top left corner, and the stretch control (nested corner angles) in the bottom right corner; no title bar fill, shadow, or minimise or maximise button; the active window MUST be told only by being drawn last, since the reference shows no other mark.
C5: A scrolling window (`ScrollWindow`) MUST replace the right and the bottom border by a 16-point scroll bar each: a `trough` track between black rules, a white outlined arrow with a heavier shaded edge at each end and a white square box as the thumb, meeting at the stretch control.
C6: A menu (`LiteMenu`) MUST be a white box with a 2-point black outline and an 8-point solid `menu-shadow` shadow offset to the right and down, its items centred in the serif font, an item that opens a submenu (`.submenu()`, or one holding a menu) followed by ` =>`, the chosen one (`.highlighted()`) white on black; an open pull-right menu MUST overlap its parent beginning at the chosen item, and the innermost chosen item MUST carry the outlined right arrow (the menu's pointer) over its left end.
C7: The screen (`NewsDesktop`) MUST show the plain `desktop` colour with the windows, clocks, icons and menus it holds, and MUST line up the closed windows it holds (`LiteIcon`: a 64-point white square in a 1-point black outline with its picture above its name) without `.position(x:y:)` along its bottom edge from the left, as the root menu's Tidy does; `RootMenu` MUST show by default the items Applications, Demos, All Windows, SunView1, User Interface, Repair and Exit NeWS, each opening a submenu.
C8: The pack MUST define at least `NewsDesktop`, `LiteWindow`, `ScrollWindow`, `LiteIcon`, `LiteMenu`, `MenuItem`, `RootMenu`, `Terminal` (psterm: a LiteWindow titled "sun terminal emulator" by default, its text in the fixed-width font), `Console` (a ScrollWindow titled "Console"), `RoundClock` (the fancy clock: a round white face in a wide `clock-rim` ring directly on the desktop, with no window, one broad `clock-hand` shape for the two hands, and the second hand a `clock-second` dot on the rim), `LoadAverage` (a LiteWindow with the load as a graph over its middle rule), `LiteButton` (a capsule in a 1-point black outline), `Backgammon` (its panel of buttons and messages over the board), `ColorCube` (hues across, saturations down, in square cells) and `ItemPanel` (the toolkit's items: buttons, check boxes, choices, sliders and text fields), and the modifiers `.highlighted()`, `.submenu()` and `.closed()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
C9: As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["news"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "NeWS: " and naming what it shows: `news-desktop` (the desktop with the Console, the load average, the fancy clock and a closed terminal's icon, and the root menu open through Applications and Clocks, one clock chosen; the root menu is the launcher NeWS had in place of a file manager).
C10: The gallery MUST show, after `news-desktop`, `news-running` (a terminal with a session in front of Backgammon, with the Color Cube, the Console, the load average and the clock) and the application mimics `news-backgammon` (Sun's Backgammon during a game, its eight or more buttons, messages, 24 points, bar and pieces) and `news-terminal` (a shell session in psterm showing the program and output of a short PostScript `psh` session, in front of the window that session made) (SRC-30#refs); in each, every window lies inside the screen, the window in use is drawn last, and colours come from the pack's tokens; the example site's NeWS page MUST show `news-desktop` and `news-running`.
C11: The pack MUST declare its period (R-PACK-031): `palette` the 225 colours of the reference's colour map, every combination of red and blue from `00`, `3f`, `7f`, `bf` and `ff` with green from `00`, `1f`, `3f`, `5f`, `7f`, `9f`, `bf`, `df` and `ff`, the same in both appearances; `icons` mapping the shared icons NeWS drew a counterpart for to the pack's own glyphs (at least `closeControl`, `stretchControl`, `workstation`, `pointer`, `arrowUp`, `arrowDown`, `arrowLeft` and `arrowRight`); `iconFallback` `"text"`; and `imagery` `"dither-palette"`.
C12: Every shared example of `shared/patterns/` MUST be shown in `news` in the Lite toolkit's forms with no variant or omission (R-PACK-031.C6): buttons as capsules, a segmented control as a row of choices each with its radio mark, a switch as a check box, a search field as a plain outlined field, a toast as a LiteWindow centred in the screen, and avatars, tags, chips, calendar events, banners and message bubbles as white boxes in 1-point black outlines.
C13: The pack MUST NOT draw a Sun logo, since the reference shows none, and MUST declare a `trademarks` notice naming Sun, NeWS and SunView and their holder as found when built (R-PACK-008.C13).
C14: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `news-screen` rendering `news-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.
V1: The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only the palette of C11, and they are faithful to the reference capture of NeWS 1.1.
<!-- file: TC-1.md -->
---
id: TC-1
title: The news pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14]
---

Built by #150, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
`SystemExamplesTests` for R-PACK-008.TC-2):

1. `python/tests/test_retro_packs.py` (`NewsPackTests`): `news`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token base sets
   set, the dark ones the same) and the fonts, every element and modifier C8 names, the `period` keys of C11 with
   its glyphs and exactly the 225 colours, and the notice of C13 (C1, C2, C3, C8, C11, C13).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `geos` (R-PACK-008.TC-1 step 6) (C1, C8).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: news …"), light and dark, through computed styles and
   element geometry: the `desktop` frame's content is 1152 × 900 (R-DEV-001.TC-2) on `#3f9fbf`; a LiteWindow's
   14-point white border inside and outside 1-point black outlines, its italic title centred at the top, the close
   control at the top left and the stretch control at the bottom right, with no shadow; the Console's two 16-point
   scroll bars with arrows and a thumb; the root menu's seven centred items ending in `=>`, its 2-point outline and
   8-point `#7f7f7f` shadow, the chosen item white on black, its open submenus overlapping it and the pointer on the
   innermost chosen item; the round clock with no window; the icon 64 points square; unpositioned icons along the
   bottom edge (C2, C3, C4, C5, C6, C7, C8).
4. `NewsPackTests` checks `news-desktop`'s index entry (`packs: ["news"]`, device `desktop`, chrome `none`, title
   starting as C9 says), the parts C9 names, and no colour written in the pattern; no Sun logo glyph or mask exists in
   the pack; its `trademarks` notice names Sun, NeWS and SunView (C9, C13).
5. `period.spec.mjs` and `test_period.py` run for `news`: a shared example shown in the pack paints only the palette's
   colours, shows only the pack's own icons or the fallback words, and draws the controls C12 names in their Lite
   forms, with no variant or omission (R-PACK-031.TC-1) (C11, C12).
6. The conformance case `news-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C14).
<!-- file: TC-2.md -->
---
id: TC-2
title: The news pack's running applications and mimics, automated
verifies: [C10, C11]
---

Built by #151:

1. `python/tests/test_retro_packs.py` (`NewsPackTests`): the pack's own examples are, in index order, those C9 and C10
   name, each with `packs: ["news"]`, device `desktop`, chrome `none` and its title, holding the parts C10 names,
   rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack holds
   the bodies of the desktop and the running example; `SystemExamplesTests` lists `news` in its built and running
   packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: news …"), light and dark: each example fills the
   1152 × 900 screen and paints only the palette; `news-running` shows the terminal overlapping Backgammon and drawn
   after it, with the Color Cube, the Console, the load average and the clock; `news-backgammon` shows at least eight
   capsule buttons, 24 points, the bar and the pieces of both sides, at most 15 each; `news-terminal` shows the `psh`
   session in the fixed-width font in front of the window it made; in each, every window lies inside the screen and
   the window in use is drawn last; every icon is a pack glyph or its words (C10, C11).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The news pack looks like the real system
verifies: [C3, C4, C5, C6, C7, C9, C10, C12]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light
and dark) beside the reference capture of NeWS 1.1 and the figures of the NeWS Book (SRC-30#refs), and confirm that
each part the clauses verified here describe is recognisable — the screen, its windows, controls, scroll bars, icons,
menus and clock, the examples and, through the period rules, the shared calendar, chat, dashboard, settings, product
page and kanban board (R-PACK-031.TC-M1); record any difference in the issue as a finding (fixed in the same issue,
or a follow-up bug citing the clause).
<!-- file: prose.md -->
**Requirement.** Sun NeWS pack (F-3.C13, SRC-30).

**Rationale.** NeWS was Sun's window system programmed in PostScript, by James Gosling and David Rosenthal: first
released in October 1986, a year before X11. Its look is spare and its own: white windows with wide plain borders
and italic titles, a circular close control, centred serif menus with `=>` for a submenu and a hard grey shadow,
and a round clock with no window around it, because a NeWS canvas could have any shape. Version 1.1 is imitated, not
the later X11/NeWS server of OpenWindows, whose desktop is OPEN LOOK (SRC-30#version). The colours, borders and
sizes were read from the pixels of a capture of NeWS 1.1 on a Sun 3/60; the palette is that screen's colour map,
without the few greys it adds.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the reference capture and the manuals (SRC-30#refs)).

Built in two issues: #150 the pack and `news-desktop` (every clause but C10), #151 `news-running` and the
application mimics (C10). The examples' content (host names, sessions, scores) is invented in the period's manner,
and the scanned photograph in the reference is not reproduced.
