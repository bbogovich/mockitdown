---
id: R-PACK-033
title: SGI IRIX pack
status: active
version: 0.19.0
rev: 0
page: PACK.5
slot: reqs
order: 12
source: [SRC-26]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-25]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-DEV-001]
hash: e92f25638894
---

C1: The pack `irix` MUST imitate SGI IRIX 6.5 (1998) with the IRIX Interactive Desktop, the Indigo Magic look (SRC-26#version), with `framework` naming it, `version` "IRIX 6.5", and the import modules `IRIX`, `IndigoMagic`, `Motif` and `SGI`, listed in the Retro group after `win31` (R-PACK-008.C9).
C2: Its default device MUST be `desktop` at 1280 × 1024 points, the whole workstation screen, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 1280 × 1024: the desktop draws its own windows), the screen content exactly that size with any bezel drawn outside it (R-DEV-001.C4), and chrome `window` on a `window` device of 640 × 480 points drawn as a 4Dwm window.
C3: Its light tokens MUST take their values from the IRIX 6.5 default colour scheme as the reference of SRC-26#refs shows it, at least `desktop` (the desktop background), `bg` (window and control background), `bevel-light` and `bevel-dark` (the Motif three-dimensional edges), `title-bg`, `title-fg`, `title-inactive-bg`, `title-inactive-fg` (the 4Dwm title bars, the active one highlighted), `menu-bg`, `menu-fg`, `hilite-bg`, `hilite-fg`, `field-bg`, `select-bg` and `icon-label-fg`, each value recorded in the requirement as built; text MUST use a Helvetica-style sans font (`font` starting with `Helvetica` and ending in sans-serif fallbacks), and its dark tokens MUST repeat the light ones, since the desktop had no dark appearance.
C4: A window (`Window`, and the `window` device chrome) MUST be drawn as 4Dwm draws it: a bevelled frame with resize corners, a title bar holding the window-menu button at its left, the title centred, and the minimise and maximise buttons at its right; the active window's title bar in `title-bg` and an inactive one's (`.inactive()`) in `title-inactive-bg`; a minimised application (`MinimizedIcon`) MUST be a square icon with its name below.
C5: The desktop (`IrixDesktop`) MUST show the `Toolchest` at its top left — a vertical menu of the titles Desktop, Selected, Find, System, Help and the user's applications, each opening a submenu — and MUST line up the desktop icons it holds without `.position(x:y:)` down its right edge: the home folder (`HomeIcon`, named for the user), `CdromIcon`, `DumpsterIcon` and the media tools `CameraIcon` and `MicIcon`; desktop icons MUST be drawn as scalable vector shapes (the IRIX icons were vector images, SRC-26#refs) at the size `.iconSize(_:)` gives, with the name below.
C6: Controls MUST be SGI's Motif with its Schemes: bevelled push buttons, check and radio buttons as bevelled boxes and diamonds, option menus, text fields sunken, scroll bars with bevelled arrows and slider, and the SGI `Thumbwheel` (a ribbed wheel seen edge on, horizontal or vertical, with its value) that the desktop settings and the Directory View use.
C7: A `DirectoryView` (the file manager) MUST show a window with a path field, a view of icons or a list, the icon-size roller (a vertical `Thumbwheel`) at its left, and an optional Content Viewer pane at its bottom showing a preview of the selected file; `DesktopOverview` MUST show the desks as small labelled rectangles holding their windows' outlines, the current desk highlighted.
C8: The pack MUST define at least `IrixDesktop`, `Toolchest`, `ToolchestMenu`, `Window`, `MinimizedIcon`, `HomeIcon`, `FolderIcon`, `FileIcon`, `CdromIcon`, `DumpsterIcon`, `CameraIcon`, `MicIcon`, `DirectoryView`, `ContentViewer`, `DesktopOverview`, `Thumbwheel`, `OptionMenu`, `WinTerm` (a winterm terminal window), `JotWindow` (the jot text editor's window, with its menu bar), `SystemManager` (the System Manager window: categories at the left, the tasks of the chosen one at the right), `AboutIrix` (the About This System window: the machine, its processor and memory, the IRIX version and the SGI logo) and `Alert`, and the modifiers `.inactive()` and `.iconSize(_:)`.
C9: The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and, as an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["irix"]`, device `desktop` and chrome `none` (R-WEB-004.C14): `irix-desktop` (the full desktop: the Toolchest, the icons of C5 down the right edge and a Directory View of the home folder), `irix-running` (the same desktop with winterm and jot open, the active window over an inactive one, a minimised application icon and the Desktop Overview), and the application mimics `irix-winterm` (a shell session in winterm), `irix-jot` (a document open in jot) and `irix-system-manager` (System Manager with a category chosen) (SRC-26#apps); the example site's IRIX page MUST show `irix-desktop` and `irix-running`.
C10: The pack MUST declare its period (R-PACK-031): `palette` the colours of C3 and the scheme's other colours, `icons` mapping the shared icons the desktop had a counterpart for to the pack's own vector icons, `iconFallback` and `imagery` chosen as built (IRIX showed photographs in full colour, so `imagery` MAY be `keep`); shared examples shown in `irix` MUST be degraded by it or, where no faithful form exists, omitted (ADR-25).
C11: The SGI logo — the cube of the IRIX 6.5 era — MUST be drawn from SVG or CSS in the pack's own files, never fetched (ADR-16.D4), on `AboutIrix` and at the top of the `Toolchest`'s System menu, and the pack MUST declare a `trademarks` notice naming Silicon Graphics, SGI, IRIX and the cube logo and their owner (R-PACK-008.C11).
C12: Rules the pack shares with another pack's stylesheet (for example the Motif bevels of `cde`) MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `irix-screen` rendering `irix-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.
V1: The pack's elements all render without a diagnostic, its reference page and gallery entry are generated, its key colours, parts and logo are present, and its examples are faithful to IRIX 6.5.
<!-- file: TC-1.md -->
---
id: TC-1
title: The irix pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
---

With the checks every retro pack shares (`RetroPackChecks` in `python/tests/test_retro_packs.py`, and
`SystemExamplesTests` for R-PACK-008.TC-2):

1. `python/tests/test_retro_packs.py`: `irix`'s `pack.json` has the `framework`, `version` and import modules
   of C1, the default device, sizes and chrome of C2, the light tokens C3 names (the dark ones the same) and
   the Helvetica font, every element and modifier C8 names with its role, the Toolchest's menu titles (C5),
   the `period` keys of C10 and the `trademarks` notice naming Silicon Graphics, SGI, IRIX and the cube logo
   (C11) (C1, C2, C3, C5, C8, C10, C11).
2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
   diagnostic) and the gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; the pack appears in the
   Retro group directly after `win31` (R-PACK-008.TC-1 step 6) (C1, C9).
3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's examples and element samples and asserts,
   through computed styles and element geometry: the `desktop` frame's content is 1280 × 1024 (R-DEV-001.TC-2);
   the active 4Dwm title bar has `title-bg` and an inactive one `title-inactive-bg`, with the window-menu button
   at its left and the minimise and maximise buttons at its right; the Toolchest sits at the desktop's top left;
   unpositioned desktop icons line up down its right edge; a desktop icon is an SVG whose size follows
   `.iconSize(_:)`; the `Thumbwheel` and the Directory View's roller are present; the cube logo is drawn on
   `AboutIrix` from the pack's own files with no network request (C2, C3, C4, C5, C6, C7, C11).
4. The gallery's `irix` Examples tab lists `irix-desktop`, `irix-running`, `irix-winterm`, `irix-jot` and
   `irix-system-manager` before the shared examples, each rendering without a diagnostic, and the example site's
   IRIX page shows `irix-desktop` and `irix-running` (R-PACK-008.TC-2) (C9).
5. `period.spec.mjs` runs for `irix`: a shared example shown in the pack paints only period colours and shows only
   the pack's own icons or the fallback (R-PACK-031.TC-1) (C10).
6. The conformance case `irix-screen` exists and both variants match it; `test_no_duplicated_css_runs`
   (R-PACK-018.TC-2) passes with the pack's stylesheet (C12).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The irix pack looks like the real system
verifies: [C3, C4, C5, C6, C7, C9, C11]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside the IRIX 6.5 screenshots of SRC-26#refs (toastytech.com/guis/irix.html and
irix2.html), and confirm that each part C3, C4, C5, C6, C7, C9 and C11 describes is recognisable — the desktop's
colours, the 4Dwm windows, the Toolchest and the desktop icons, the Motif controls and thumbwheel, the Directory
View, the examples and the logo; record any difference in the issue as a finding (fixed in the same issue, or a
follow-up bug citing the clause).
<!-- file: prose.md -->
**Requirement.** SGI IRIX pack (F-3.C13, SRC-26).

**Rationale.** IRIX 6.5 with the IRIX Interactive Desktop (the Indigo Magic desktop under its 6.5 name) is
the look SGI workstations are remembered by: the Toolchest, the vector desktop icons, 4Dwm's windows and
SGI's Motif with the thumbwheel. The plain 4Dwm and Motif desktop of IRIX 4 is the alternative; it was not
chosen because it has no Toolchest or desktop icons and is hard to tell apart from the `cde` pack
(SRC-26#version). The pack follows every rule of the operating-system packs: its own full desktop and the
desktop with running applications, application mimics, period rules (ADR-25, R-PACK-031), the real logo
with a trademark notice (ADR-16 as revised), and a screen exactly its device size (R-DEV-001.C4).

The colour values of C3 are taken from the reference screenshots when the pack is built and recorded as
built, rather than fixed here from memory. The owner named in the trademark notice (Silicon Graphics'
marks passed to Silicon Graphics International and then to Hewlett Packard Enterprise) is to be checked
before a release.

Built in two issues: #133 the pack and `irix-desktop` (C1–C8, C10–C12 and C9's first example), #134
`irix-running` and the application mimics (the rest of C9).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
period, logo and notice, conformance, key colours and parts), TC-M1 (visual comparison with the real
system).
