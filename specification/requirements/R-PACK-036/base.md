---
id: R-PACK-036
title: Xerox Alto pack
status: active
version: 0.22.0
rev: 0
page: PACK.5
slot: reqs
order: 15
source: [SRC-29]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-25]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001]
hash: 30bcceba4926
---

C1: The pack `xerox-alto` MUST imitate the Xerox Alto (1973) and its standard software as the Alto disks preserve it — the Executive, the Neptune file manager, the Bravo editor and Smalltalk-76 (SRC-29#versions) — with `framework` naming it, `version` "Alto, Executive/11", and the import modules `XeroxAlto`, `Alto`, `Bravo` and `Neptune` (`Xerox` is already the `xerox-star` pack's module), listed in the Retro group after `nls` (R-PACK-008.C9).
C2: Its default device MUST be `desktop` at 606 × 808 points, the Alto's portrait display with each Alto pixel one point, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 606 × 808: an Alto program owns the whole screen and draws no window frame), the screen content exactly that size (R-DEV-001.C4), and chrome `none` on a `window` device of 606 × 404 points.
C3: Its light tokens MUST paint only black `#000000` and white `#ffffff` (the display was one bit deep, black on white): `desktop`, `bg`, `fg`, `frame`, `title-bg` and `title-fg` (a window's name bar, black with white text), `menu-bg`, `menu-fg`, `hilite-bg` and `hilite-fg` (a selection inverted, white on black), `field-bg`, `field-border`, `button-bg`, `button-fg` and `cursor`, and every colour token base sets; text MUST use the Alto's fonts as read from the reference screenshots (`font` starting with `TimesRoman` and ending in serif fallbacks, `font-mono` starting with `Gacha` and ending in monospace fallbacks; the `fonts` aliases `timesroman`, `helvetica` and `gacha`); its dark tokens MUST repeat the light ones, since the Alto had no dark appearance.
C4: The Executive (`Executive`) MUST be drawn as its 16-line window across the top of a white screen: its banner line (the Executive's version, the disk's name and the date), the lines it holds (`ExecutiveLine`, a command typed after the `>` prompt or its output, a file listing laid out in columns) and the `>` prompt with the caret on its last line, nothing drawn below it.
C5: Neptune (`Neptune`) MUST be drawn as the Alto file manager of the reference: at its top the square `Start` button (`NeptuneButton`, a black frame round its centred label), the message box beside it (`Ready:` and the instructions for the Red, Yellow and Blue mouse buttons), and the `Quit`, `Clear` and `Type` buttons stacked at the right; below them two disk panels (`NeptunePanel`), each with its header lines (the disk's name, Pages, Files listed and selected, Delete and Copy counts, the `DP:` directory path with its `Log` button) over its file list (`FileList` of `FileEntry`, `-- BEGINNING --` above the first name and `-- END --` after the last), a selected file (`.selected()`) inverted, and the scroll area at each list's left showing the double-headed scroll cursor where `scrollCursor: true` places it.
C6: Bravo (`Bravo`) MUST be drawn as the Bravo editor of the reference: its command line (`READY: Select operand or type command` by default) and status line (the bytes read from the document's file) at the top of the screen, then one or more windows (`BravoWindow`), each opened by its name bar — a black band the screen's width with the document's name in white at its left — over the document's formatted text (headings in bold, paragraphs in `TimesRoman`, the selection underlined or inverted as `.selected()` gives), the left margin left white as the line-selection bar.
C7: Smalltalk-76 (`SmalltalkScreen`) MUST be drawn as its overlapping windows (`SmalltalkWindow`) on a grey screen (a 50 % dither of black and white), each window a black-framed white rectangle with its name in a black tab (`title-bg`, white text) above its top-left corner, the active window drawn last, and a `SmalltalkBrowser` (the system browser: five panes — categories, classes, the class or instance switch, message categories and messages — above the code pane, the chosen item in each pane inverted) and a `PopUpMenu` (a black-framed white column of commands, the highlighted one inverted) among its parts.
C8: The pack MUST define at least `AltoScreen`, `Executive`, `ExecutiveLine`, `Neptune`, `NeptuneButton`, `NeptunePanel`, `FileList`, `FileEntry`, `Bravo`, `BravoWindow`, `SmalltalkScreen`, `SmalltalkWindow`, `SmalltalkBrowser`, `PopUpMenu` and `MenuItem`, and the modifiers `.selected()` and `.highlighted()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
C9: As an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["xerox-alto"]`, device `desktop` and chrome `none` (R-WEB-004.C14), each title starting "Xerox Alto: " and naming the program it shows: `xerox-alto-desktop` (Neptune, the Alto's file manager, standing for the desktop the Alto did not have: the left panel listing a disk's files, among them `Bravo.run`, `Neptune.run`, `Executive.run` and `Laurel.run`, two of them selected, and the right panel a second directory).
C10: The gallery MUST show, after `xerox-alto-desktop`, `xerox-alto-running` (Bravo editing a document in two windows, the first with a heading and three paragraphs) and the application mimics `xerox-alto-executive` (the Executive listing the runnable programs with `*.run`) and `xerox-alto-smalltalk` (Smalltalk-76 with the system browser open on a class over a workspace, a pop-up menu open) (SRC-29#versions); in each, colours come from the pack's tokens; the example site's Xerox Alto page MUST show `xerox-alto-desktop` and `xerox-alto-running`.
C11: The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons the Alto drew a counterpart for (the arrows, the caret and the pointer) to the pack's own 16 × 16 pixel glyphs (`pointer`, `scrollCursor`, `arrowRight`, `arrowLeft`, `arrowUp`, `arrowDown` and `caret`), filled with the current colour; `iconFallback` `"text"` (the Alto had no icons); `imagery` `"dither-1bit"`; and every shared example of `shared/patterns/` shown in the Alto's own forms with no variant or omission (R-PACK-031.C6): a segmented control as framed words with the chosen one inverted, a switch as a framed box inverted when on, a search field as a framed field, a toast as a black-framed white box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as black-framed white boxes (mine inverted), and an icon-only button whose icon is written as its word as a framed button as wide as the word.
C12: No logo MUST be drawn, since the Alto's software showed none (ADR-16), and the pack MUST declare the `trademarks` notice "Xerox and Alto are trademarks of Xerox Corporation." (R-PACK-008.C11, C13).
C13: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `xerox-alto-screen` rendering `xerox-alto-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.
V1: The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its examples paint only black and white, and they are faithful to the Alto's Neptune, Bravo, Executive and Smalltalk-76.
<!-- file: TC-1.md -->
---
id: TC-1
title: The xerox-alto pack and its desktop, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C11, C12, C13]
---

Built by #144, with the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
`SystemExamplesTests` for R-PACK-008.TC-2):

1. `python/tests/test_retro_packs.py` (`XeroxAltoPackTests`): `xerox-alto`'s `pack.json` has the `framework`, `version` and import
   modules of C1, the default device, sizes and chrome of C2, the light tokens of C3 (every colour token black or
   white, every colour token base sets set, the dark ones the same) and the fonts, every element and modifier C8
   names, the `period` keys of C11 with its glyphs, and the notice of C12 (C1, C2, C3, C8, C11, C12).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `nls` (R-PACK-008.TC-1 step 6) (C1, C8).
3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: xerox-alto …"), light and dark, through computed styles
   and element geometry: the `desktop` frame's content is 606 × 808 (R-DEV-001.TC-2); in `xerox-alto-desktop`,
   Neptune's Start, Quit, Clear and Type buttons framed in black, two panels with their header lines, the selected files inverted (white on black), nothing but black and white painted; in the element samples, the Executive sample's lines in the top 16 lines of the screen; a `BravoWindow`'s name bar black the full width with white text; a Smalltalk window's name in a black tab above its top-left corner on the 50 % grey screen; the pop-up menu's highlighted item inverted (C4, C5, C6, C7, C9).
4. `XeroxAltoPackTests` checks `xerox-alto-desktop`'s index entry (`packs: ["xerox-alto"]`, device `desktop`, chrome `none`, title
   starting as C9 says), the parts C9 names, and no colour written in the pattern; no logo glyph or mask in the pack; the notice "Xerox and Alto are trademarks of Xerox Corporation." (C9, C12).
5. `period.spec.mjs` and `test_period.py` run for `xerox-alto`: a shared example shown in the pack paints only black and
   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C11).
6. The conformance case `xerox-alto-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C13).
<!-- file: TC-2.md -->
---
id: TC-2
title: The xerox-alto pack's running applications and mimics, automated
verifies: [C10, C11]
---

Built by #145:

1. `python/tests/test_retro_packs.py` (`XeroxAltoPackTests`): the pack's own examples are, in index order, those C9 and
   C10 name, each with `packs: ["xerox-alto"]`, device `desktop`, chrome `none` and its title, holding the parts C10
   names, rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack
   holds the bodies of the desktop and the running example; `SystemExamplesTests` lists `xerox-alto` in its built and
   running packs (R-PACK-008.TC-2) (C10).
2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: xerox-alto …"), light and dark: each example fills the
   606 × 808 screen and paints only black and white; `xerox-alto-running` shows the command and status lines at the top and two Bravo windows, each under a black name bar, the first holding a bold heading and three paragraphs; `xerox-alto-executive` shows the `>` prompt and the `*.run` listing inside the top 16 lines with nothing below; `xerox-alto-smalltalk` shows the browser's five panes over the code pane, one item inverted in each, over a workspace window, and the pop-up menu open; every icon is a pack glyph or its words
   (C10, C11).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The xerox-alto pack looks like the real system
verifies: [C3, C4, C5, C6, C7, C9, C10, C11]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples,
light and dark) beside the GUI Gallery's SALTO pages and Ken Shirriff's Smalltalk-76 article (SRC-29#refs), and confirm that each part the clauses verified here describe is
recognisable — the screen, its windows or panels, menus and command lines, the examples and, through the period
rules, the shared calendar, chat, dashboard, settings, product page and kanban board (R-PACK-031.TC-M1); record
any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
<!-- file: prose.md -->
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
