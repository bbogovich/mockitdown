---
id: R-PACK-038
title: Visi On pack
status: active
version: 0.22.0
rev: 0
page: PACK.5
slot: reqs
order: 17
source: [SRC-29]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-25]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001]
hash: ce51616de1a1
---

C1: The pack `visi-on` MUST imitate VisiCorp Visi On 1.0 (1983) with its Applications Manager (SRC-29#versions), with `framework` naming it, `version` "Visi On 1.0", and the import modules `VisiOn`, `VisiCorp` and `ApplicationsManager`, listed in the Retro group after `lisa` (R-PACK-008.C9).
C2: Its default device MUST be `desktop` at 640 × 400 points, showing the IBM PC's 640 × 200 CGA screen with each pixel one point wide and two points tall (horizontal rules two points thick, vertical rules one), with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 640 × 400), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 640 × 400 points.
C3: Its light tokens MUST paint only black `#000000` and white `#ffffff` (the CGA's high-resolution mode was one bit deep): `desktop` (the striped desktop: vertical black and white lines, one point each), `bg` and `fg` (a window's interior, white text on black), `frame`, `title-bg` and `title-fg` (the title bar, black text on white), `menu-bg` and `menu-fg` (a command line, black on white), `hilite-bg` and `hilite-fg` (a chosen command inverted), `field-bg`, `field-border` and `cursor`, and every colour token base sets; text MUST use a fixed-width font in the style of the CGA's 8 × 8 characters doubled in height (`font` and `font-mono` ending in monospace fallbacks); its dark tokens MUST repeat the light ones, since Visi On had no dark appearance.
C4: The screen (`VisiOnScreen`) MUST show the striped desktop with the global command line (`GlobalCommands`) along its bottom — `HELP`, `CLOSE`, `OPEN`, `FULL`, `FRAME`, `OPTIONS`, `TRANSFER` and `STOP` spread across its width, black on white — and MUST stack the closed windows it holds (`ClosedWindow`: a framed white box with the window's name after the V and the application's kind below it) without `.position(x:y:)` down the upper right corner.
C5: A window (`VisiOnWindow`) MUST be drawn as Visi On draws it: a 1-point black frame with a white border, the title bar (white, the V of C10 and the title in black at its left), the interior black with its content in white, and below the interior the window's prompt line (`prompt:`, white) and its command line (`commands:`, white, the commands separated by spaces, the chosen one inverted, `.highlighted()`), the active window drawn last with a doubled frame; windows overlap in the order they are written, or are framed side by side as `FRAME` tiles them.
C6: The Services window (`ServicesWindow`) MUST list the installed applications, each after the V (Tutorial, Word, Graph, Convert to Graph, Calc, Convert to Calc by default), then `Archives`, with the prompt `Services` and the commands `start install remove Printing Drives messages`; `Archives` (the file manager) MUST list folders and documents with their names and kinds, the selected one inverted; Visi On Word's window MUST show its status fields (Overtype, Page, Line, Text and Document, each a white field) above a ruler of dots, digits and tab stops (`T`), and Visi On Calc's a grid of lettered columns and numbered rows with the selected cell inverted.
C7: The pack MUST define at least `VisiOnScreen`, `GlobalCommands`, `VisiOnWindow`, `ClosedWindow`, `ServicesWindow`, `ServiceItem`, `Archives`, `ArchiveItem`, `WordWindow` (Visi On Word: the status fields, the ruler and the text), `WordStatus`, `Ruler`, `CalcWindow` (Visi On Calc: the grid with its cell entry line), `GraphWindow` (Visi On Graph: a chart in white lines and hatching on black with its legend) and `VisiLogo`, and the modifiers `.highlighted()`, `.selected()` and `.inactive()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
C8: As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["visi-on"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "Visi On: " and naming what it shows: `visi-on-desktop` (the striped desktop with the global command line, the Services window, and Archives open on the user's documents).
C9: The gallery MUST show, after `visi-on-desktop`, `visi-on-running` (Word with a letter, Graph with a line chart of three series and its legend, and the Services window overlapping, Services active, Calc closed in the upper right) and the application mimics `visi-on-word` (a document in Visi On Word filling the screen above the global command line) and `visi-on-calc` (a budget in Visi On Calc, one cell selected and its formula on the entry line) (SRC-29#versions); in each, exactly one window is active and drawn last, every window lies inside the screen above the global command line, and colours come from the pack's tokens; the example site's Visi On page MUST show `visi-on-desktop` and `visi-on-running`.
C10: The VisiCorp V — the slanted brush-stroke V before every application's name — MUST be drawn from SVG in the pack's own stylesheet (`--mkd-visi-logo`, masking the glyph `visiLogo` painted in the current colour), never fetched (ADR-16.D4), on every title bar, Services item and closed window, and `VisiLogo()` drawing it alone; the pack MUST declare a `trademarks` notice naming Visi On, VisiCorp and the V logo and their holder as found when built (R-PACK-008.C11, C13).
C11: The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons Visi On drew a counterpart for (the pointer, the help topic's triangle and the arrows) to the pack's own glyphs (`visiLogo`, `pointer`, `triangle`, `arrowRight`, `arrowLeft`, `arrowUp` and `arrowDown`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; charts in white lines and hatching on black, as Visi On Graph drew them; and every shared example of `shared/patterns/` shown in Visi On's forms with no variant or omission (R-PACK-031.C6): a segmented control as a command line with the chosen command inverted, a switch as a framed field inverted when on, a search field as a white field, a toast as a framed message line in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed boxes (mine inverted), and an icon-only button whose icon is written as its word as a command.
C12: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `visi-on-screen` rendering `visi-on-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.
V1: The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only black and white with the V on every window, and they are faithful to Visi On 1.0.
<!-- file: TC-1.md -->
---
id: TC-1
title: The visi-on pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C10, C11, C12]
---

Built by #148, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
`SystemExamplesTests` for R-PACK-008.TC-2):

1. `python/tests/test_retro_packs.py` (`VisiOnPackTests`): `visi-on`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C7
   names, the `period` keys of C11 with its glyphs, and the notice of C10 (C1, C2, C3, C7, C11, C10).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `lisa` (R-PACK-008.TC-1 step 6) (C1, C7).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: visi-on …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 640 × 400 (R-DEV-001.TC-2); in `visi-on-desktop`,
   the desktop's vertical black and white stripes; the global command line along the bottom with its eight commands, black on white; the Services window's white title bar with the V and its title, its black interior with the applications in white, each after the V, its prompt and command lines below; Archives open; nothing but black and white painted; in the element samples, a `ClosedWindow` stacked in the upper right; a chosen command inverted; Word's status fields and ruler; Calc's lettered and numbered grid with one cell inverted; the V drawn through the `--mkd-visi-logo` mask at least 12 points tall (C4, C5, C6, C8).
4. `VisiOnPackTests` checks `visi-on-desktop`'s index entry (`packs: ["visi-on"]`, device `desktop`, chrome `none`, title
   starting as C8 says), the parts C8 names, and no colour written in the pattern; the V of C10 drawn from the pack's own SVG mask with no network request, on every title bar, Services item and closed window; a `trademarks` notice naming Visi On, VisiCorp and the V logo (C8, C10).
5. `period.spec.mjs` and `test_period.py` run for `visi-on`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C11).
6. The conformance case `visi-on-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).
<!-- file: TC-2.md -->
---
id: TC-2
title: The visi-on pack's running applications and mimics, automated
verifies: [C9, C11]
---

Built by #149:

1. `python/tests/test_retro_packs.py` (`VisiOnPackTests`): the pack's own examples are, in index order, those C8 and
   C9 name, each with `packs: ["visi-on"]`, device `desktop`, chrome `none` and its title, holding the parts C9
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `visi-on` in its built and
   running packs (R-PACK-008.TC-2) (C9).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: visi-on …"), light and dark: each example fills the
   640 × 400 screen and paints only black and white; `visi-on-running` shows Word, Graph (three series and a legend) and Services overlapping with Services active and drawn last, Calc closed in the upper right; `visi-on-word` shows a document with its status fields and ruler filling the screen above the global command line; `visi-on-calc` shows a budget with one cell selected and its formula on the entry line; in each, every window lies inside the screen above the global command line; every icon is a pack glyph or its words
   (C9, C11).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The visi-on pack looks like the real system
verifies: [C3, C4, C5, C6, C8, C9, C10]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples,
light and dark) beside the GUI Gallery's Visi On pages (SRC-29#refs), and confirm that each part the clauses verified here describe is
recognisable — the screen, its windows or panels, menus and command lines, the examples and, through the period
rules, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1); record
any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
<!-- file: prose.md -->
**Requirement.** Visi On pack (F-3.C13, SRC-29).

**Rationale.** Visi On was the first GUI for the IBM PC, shown in 1982 and released at the end of 1983 just before
the Macintosh. Its look is its own: a striped desktop, a global command line along the bottom instead of menus,
windows whose interiors are black with white text under white title bars and command lines, the VisiCorp V on
every window, and closed windows kept as boxes in the upper right. The CGA's 640 × 200 screen is shown 640 ×
400, each pixel two points tall, as the GUI Gallery shows it (SRC-29#versions). The V is VisiCorp's logo and is
drawn from SVG with a trademark notice (ADR-16 as revised); the holder of the marks after VisiCorp is recorded as
built.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's Visi On pages (SRC-29#refs)).

Built in two issues: #148 the pack and `visi-on-desktop` (every clause but C9), #149 `visi-on-running`
and the application mimics (C9). The examples' content (file names, documents, figures) is invented in the
period's manner.
