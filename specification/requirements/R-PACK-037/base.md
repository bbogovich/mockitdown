---
id: R-PACK-037
title: PERQ pack
status: active
version: 0.22.0
rev: 0
page: PACK.5
slot: reqs
order: 16
source: [SRC-29]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-25]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001]
hash: 90ec17f48826
---

C1: The pack `perq` MUST imitate the Three Rivers (ICL) PERQ (1980) running the PERQ Operating System, POS F.1, as the reference shows it under PERQemu (SRC-29#versions), with `framework` naming it, `version` "POS F.1", and the import modules `PERQ`, `Perq` and `POS`, listed in the Retro group after `xerox-alto` and before `xerox-star` (R-PACK-008.C9).
C2: Its default device MUST be `desktop` at 768 × 1024 points, the PERQ's portrait display with each pixel one point, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 768 × 1024: a POS program owns the screen), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 768 × 512 points.
C3: Its light tokens MUST paint only black `#000000` and white `#ffffff` (the display was one bit deep, black on white): `desktop`, `bg`, `fg`, `frame`, `title-bg` and `title-fg` (the title line, black with white text), `menu-bg`, `menu-fg`, `hilite-bg` and `hilite-fg` (a highlighted item inverted), `field-bg`, `field-border`, `button-bg`, `button-fg` and `cursor`, and every colour token base sets; text MUST use a small fixed-width font as read from the reference screenshots (`font` and `font-mono` ending in monospace fallbacks; the face recorded as built); its dark tokens MUST repeat the light ones, since POS had no dark appearance.
C4: The POS screen (`PerqScreen`) MUST show the title line (`TitleLine`) across its top — a black band with the current path (`sys:User>Guest>` by default) at its left, `POS F.1` and the boot name at its centre and the date and time at its right, in white — over the shell's log (`ShellLog`, lines of `ShellLine`: the boot and login messages, commands typed after the `>` prompt and their output, a directory listing in columns), the prompt and caret on the last line.
C5: The pop-up menu (`PopUpMenu`) MUST be drawn as POS draws it: a black-framed white column with its title (`Pick a command:` by default) in a black band at its top, its commands (`MenuItem`) centred one per line, the highlighted one (`.highlighted()`) inverted, and the small scroll bar along its bottom edge; it opens where it is placed, over the log.
C6: A window of a POS program (`PerqWindow`, as DP draws it) MUST be a rectangle framed by a 2-point black line holding its content on white, with the resize box (a small square with a smaller square inside, as in the reference) at its upper right corner; windows overlap in the order they are written; the tablet buttons' legend (`ButtonLegend`, the actions of the tablet's or mouse's buttons, framed) sits at the bottom left of the screen and the program's status lines (`StatusLine`) along the bottom; a confirmation (`ConfirmBox`) is a black-framed box with the question and the words `Yes` and `No` framed below it.
C7: The pack MUST define at least `PerqScreen`, `TitleLine`, `ShellLog`, `ShellLine`, `PopUpMenu`, `MenuItem`, `PerqWindow`, `ButtonLegend`, `StatusLine`, `ConfirmBox`, `DrawingPackage` (DP's screen: its windows of a drawing, the legend and the status lines), `Pepper` (the Pepper editor: the text with its status line, the mouse's selection inverted) and `FontEditor` (the Font Editor: one character enlarged on a grid of pixels, the font's characters in a row, its menu of commands), and the modifiers `.highlighted()` and `.selected()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
C8: As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["perq"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "PERQ POS: " and naming the program it shows: `perq-desktop` (the POS screen after logging in: the title line, the disk mounting and login log, a `DIRECTORY` listing, and the `Pick a command:` pop-up menu open with COMPILE, COPY, DELETE, DETAILS, DIRECTORY, EDIT, FLOPPY, HELP, LINK, LOGIN, MOUNT and PATH, one highlighted).
C9: The gallery MUST show, after `perq-desktop`, `perq-running` (DP, the Drawing Package, with two overlapping windows on a logic circuit — chips as boxes with their pin names and the wires between them — the front one zoomed in, the button legend at the bottom left and the status lines) and the application mimics `perq-pepper` (a Pascal program open in Pepper, a selection inverted) and `perq-font-editor` (the Font Editor with a letter enlarged on its grid and the confirm box over it) (SRC-29#versions); in each, colours come from the pack's tokens; the example site's PERQ page MUST show `perq-desktop` and `perq-running`.
C10: The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons POS drew a counterpart for (the pointer, the scroll cursor, the arrows and the check) to the pack's own 16 × 16 pixel glyphs (`pointer`, `scrollCursor`, `arrowRight`, `arrowLeft`, `arrowUp`, `arrowDown` and `check`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; and every shared example of `shared/patterns/` shown in the POS forms with no variant or omission (R-PACK-031.C6): a segmented control as framed words with the chosen one inverted, a switch as a framed box inverted when on, a search field as a framed field, a toast as a confirm box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as black-framed white boxes (mine inverted), and an icon-only button whose icon is written as its word as a framed button as wide as the word.
C11: No logo MUST be drawn, since POS showed none on its screens (ADR-16), and the pack MUST declare a `trademarks` notice naming PERQ and its holder as found when built (R-PACK-008.C11, C13).
C12: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `perq-screen` rendering `perq-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.
V1: The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only black and white, and they are faithful to POS F.1 and its programs.
<!-- file: TC-1.md -->
---
id: TC-1
title: The perq pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C10, C11, C12]
---

Built by #146, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
`SystemExamplesTests` for R-PACK-008.TC-2):

1. `python/tests/test_retro_packs.py` (`PerqPackTests`): `perq`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C7
   names, the `period` keys of C10 with its glyphs, and the notice of C11 (C1, C2, C3, C7, C10, C11).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `xerox-alto` (R-PACK-008.TC-1 step 6) (C1, C7).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: perq …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 768 × 1024 (R-DEV-001.TC-2); in `perq-desktop`,
   the title line a black band across the top with the path, `POS F.1` and the time in white; the log's lines below it; the `Pick a command:` menu framed in black with its title band, twelve commands centred, one inverted, and its scroll bar along the bottom; nothing but black and white painted; in the element samples, a `PerqWindow` framed 2 points black with the resize box at its upper right; the `ButtonLegend` at the bottom left; the `ConfirmBox` with framed Yes and No (C4, C5, C6, C8).
4. `PerqPackTests` checks `perq-desktop`'s index entry (`packs: ["perq"]`, device `desktop`, chrome `none`, title
   starting as C8 says), the parts C8 names, and no colour written in the pattern; no logo glyph or mask in the pack; a `trademarks` notice naming PERQ (C8, C11).
5. `period.spec.mjs` and `test_period.py` run for `perq`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C10).
6. The conformance case `perq-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).
<!-- file: TC-2.md -->
---
id: TC-2
title: The perq pack's running applications and mimics, automated
verifies: [C9, C10]
---

Built by #147:

1. `python/tests/test_retro_packs.py` (`PerqPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["perq"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `perq` in its built and
   running packs (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: perq …"), light and dark: each example fills the
   768 × 1024 screen and paints only black and white; `perq-running` shows two overlapping DP windows on a circuit (chips as boxes with pin names, wires), the front one zoomed in, each with its resize box, the button legend at the bottom left and the status lines; `perq-pepper` shows a Pascal program with an inverted selection and Pepper's status line; `perq-font-editor` shows one letter enlarged on a grid, the font's characters in a row, the command menu and the confirm box over them; every icon is a pack glyph or its words
   (C9, C10).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The perq pack looks like the real system
verifies: [C3, C4, C5, C6, C8, C9, C11]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples,
light and dark) beside the GUI Gallery's PERQ and PERQemu (POS F.1) pages (SRC-29#refs), and confirm that each part the clauses verified here describe is
recognisable — the screen, its windows or panels, menus and command lines, the examples and, through the period
rules, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1); record
any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
<!-- file: prose.md -->
**Requirement.** PERQ pack (F-3.C13, SRC-29).

**Rationale.** The PERQ (1980) was the first commercial graphical workstation, loosely after the Alto. POS F.1 is
chosen because the GUI Gallery shows it under PERQemu, so the pack can be compared with real screens; Accent
with the Sapphire window manager was richer but has no reference to compare against (SRC-29#versions). POS is
single-tasking and text based on a bitmapped screen: the pack's desktop is its command screen with the pop-up
menu, its running application DP, the Drawing Package, the one POS program with overlapping, resizable windows.
The face of the fixed-width font and the holder of the PERQ mark are recorded as built.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's PERQ and PERQemu (POS F.1) pages (SRC-29#refs)).

Built in two issues: #146 the pack and `perq-desktop` (every clause but C9), #147 `perq-running`
and the application mimics (C9). The examples' content (file names, documents, figures) is invented in the
period's manner.
