---
id: R-PACK-033.CR-1
target: R-PACK-033
kind: correction
version: 0.19.27
date: 2026-11-29
issue: 133
summary: "as built (#133): modules IRIX, IndigoMagic, SGIMotif, SGI (Motif is cde's); the default scheme's colours recorded; 4Dwm title at the left after the window-menu button, resize-corner grooves; icon sizes and label colours; Motif controls; Directory View and Desks Overview parts; elements IconView, Desk, DeskWindow, SgiLogo, MenuBar, MenuTitle and modifiers submenu, highlighted; period truecolor/text/photo; the cube as an SVG mask, notice owned by Hewlett Packard Enterprise; no partial needed"
from: e92f25638894
to: 380eaf2a4104
---

## Clauses

@ C1 edit
~ The pack `irix` MUST imitate SGI IRIX 6.5 (1998) with the IRIX Interactive Desktop, the Indigo Magic look (SRC-26#version), with `framework` naming it, `version` "IRIX 6.5", and the import modules `IRIX`, `IndigoMagic`, [-`Motif`-]{+`SGIMotif`+} and [-`SGI`,-]{+`SGI` (`Motif` is already the `cde` pack's module, and a module selects one pack),+} listed in the Retro group after `win31` (R-PACK-008.C9).
@ C2 edit
~ Its default device MUST be `desktop` at 1280 × 1024 points, the whole workstation screen, with chrome `none` on `desktop` and on `wide`, `tablet` and `phone` (all 1280 × 1024: the desktop draws its own windows), the screen content exactly that size with [-any-]{+the monitor's+} bezel [-drawn-]{+a 12-point `bezel` (`#2b2b2b`) outline+} outside it (R-DEV-001.C4), and chrome `window` on a `window` device of 640 × 480 points drawn as a 4Dwm [-window.-]{+window (the frame and title bar of C4 around the screen).+}
@ C3 edit
~ Its light tokens MUST take their values from the IRIX 6.5 default colour scheme as the reference of SRC-26#refs shows it, [-at-]{+read+} [-least-]{+from its screenshots:+} `desktop` [-(the desktop background),-]{+`#4c719e`,+} `bg`{+ `#c1c1c1`+} (window and control background), `bevel-light` {+`#e8e8e8` +}and `bevel-dark`{+ `#707070`+} (the Motif [-three-dimensional -]edges), [-`title-bg`,-]{+`title-bg`+} [-`title-fg`,-]{+`#a59f80`+} [-`title-inactive-bg`,-]{+(the active 4Dwm frame and title bar, with `title-light` `#dad7ca` and `title-dark` `#5b5746` its bevels), `title-fg` `#000000`, `title-inactive-bg` `#808080` (bevels `#aaaaaa`, `#555555`),+} `title-inactive-fg` [-(the-]{+`#000000`,+} [-4Dwm-]{+`menu-bg`+} [-title-]{+`#c1c1c1`,+} [-bars,-]{+`menu-fg`+} [-the-]{+`#000000`,+} [-active-]{+`hilite-bg`+} [-one-]{+`#c1c1c1`+} [-highlighted),-]{+and+} [-`menu-bg`,-]{+`hilite-fg`+} [-`menu-fg`,-]{+`#000000`+} [-`hilite-bg`,-]{+(a+} [-`hilite-fg`,-]{+highlighted+} [-`field-bg`,-]{+Motif item is raised, not recoloured), `field-bg` `#c1c1c1`,+} `select-bg` {+`#e8e8e8`, `icon-label-fg` `#ffffff` +}and [-`icon-label-fg`,-]{+`icon-label-file`+} [-each-]{+`#ffffbf`,+} [-value-]{+`button-bg`+} [-recorded-]{+`#aaaaaa`,+} [-in-]{+`path-bg`+} [-the-]{+`#b98e8e`+} [-requirement-]{+(the+} [-as-]{+Directory+} [-built;-]{+View's path field), `view-bg` `#729c9c` (its icon view), `list-bg` `#608189`, `viewer-bg` `#5f5f5f` (the Content Viewer), `trough` `#999999`, `radio-on` `#0000ff` and `check-mark` `#dd0000`;+} text MUST use a Helvetica-style sans font (`font` starting with `Helvetica` and ending in sans-serif fallbacks), {+italic in title bars, menus and icon names, +}and its dark tokens MUST repeat the light ones, since the desktop had no dark appearance.
@ C4 edit
~ A window (`Window`,[- and-] the `window` device [-chrome)-]{+chrome, and the windows of the pack's tools)+} MUST be drawn as 4Dwm draws it: a {+5-point +}bevelled frame {+in the title colour +}with{+ a groove across it 24 points from each corner (the+} resize [-corners,-]{+corners),+} a{+ 22-point+} title bar holding the window-menu button at its left, the {+italic +}title [-centred,-]{+at its left after that button (as the reference shows),+} and the minimise and maximise buttons at its right; the active window's{+ frame and+} title bar in `title-bg` and an inactive one's (`.inactive()`) in `title-inactive-bg`; a minimised application (`MinimizedIcon`) MUST be a square [-icon-]{+grey+} [-with-]{+tile holding its picture,+} its name {+in a sunken bar +}below.
@ C5 edit
~ The desktop (`IrixDesktop`) MUST show the `Toolchest` at its top left {+when it is not positioned +}—{+ a title bar over+} a vertical menu of [-the-]{+raised+} titles [-Desktop,-]{+(Desktop,+} Selected, Find, System, Help and the user's [-applications,-]{+applications),+} each [-opening-]{+with+} [-a-]{+its drawer at the right, an open one (`ToolchestMenu(open: true)`) dropping its+} submenu{+ at its right+} — and MUST line up the desktop icons it holds without `.position(x:y:)` down its right edge: the home folder (`HomeIcon`, named for the user), `CdromIcon`, `DumpsterIcon` and the media tools `CameraIcon` and `MicIcon`; desktop icons MUST be drawn as scalable vector shapes (the IRIX icons were vector images, [-SRC-26#refs)-]{+SRC-26#refs), 56 points by default and+} at the size `.iconSize(_:)` [-gives,-]{+gives (16, 24, 32, 40, 48, 56, 64, 72, 80, 96 or 128),+} with the {+italic +}name [-below.-]{+below, bold white for devices and tools and pale yellow (`icon-label-file`) for the home folder, folders, files and the dumpster.+}
@ C6 edit
~ Controls MUST be SGI's Motif with its Schemes: bevelled push [-buttons,-]{+buttons in `button-bg`,+} check [-and-]{+boxes as bevelled boxes with the red check (`check-mark`) when on,+} radio buttons as [-bevelled-]{+diamonds+} [-boxes-]{+filled+} [-and-]{+with+} [-diamonds,-]{+`radio-on` when chosen,+} option [-menus,-]{+menus (`OptionMenu`) as raised buttons with the small bar of an option menu,+} text fields sunken, scroll bars with bevelled arrows and [-slider,-]{+slider in the `trough`,+} and the SGI `Thumbwheel` (a ribbed wheel seen edge on, {+shaded at its ends, with its home button, +}horizontal or vertical, [-with-]{+`showValue: true` writing+} its value) that the desktop settings and the Directory View use.
@ C7 edit
~ A `DirectoryView` (the file manager) MUST show a {+4Dwm +}window with [-a-]{+its `MenuBar`, the+} path [-field,-]{+field+} [-a-]{+(a+} [-view-]{+`TextField`+} [-of-]{+in+} [-icons-]{+`path-bg`+} [-or-]{+beside+} [-a-]{+the+} [-list,-]{+drop pocket),+} the icon-size roller (a vertical `Thumbwheel`) at [-its-]{+the+} [-left,-]{+left+} [-and-]{+of the `IconView` (icons in rows on `view-bg`),+} an optional [-Content Viewer-]{+`ContentViewer`+} pane at its bottom showing a preview of the selected [-file;-]{+file on `viewer-bg`, and its `subtitle` (the count of files shown) along the bottom of the window;+} `DesktopOverview` MUST show the desks {+(`Desk`) +}as small labelled rectangles {+in a row, +}holding their windows' [-outlines,-]{+outlines (`DeskWindow`),+} the current desk [-highlighted.-]{+(`.selected()`) outlined in yellow (`desk-current` `#ffff00`).+}
@ C8 edit
~ The pack MUST define at least `IrixDesktop`, `Toolchest`, `ToolchestMenu`, `Window`, `MinimizedIcon`, `HomeIcon`, `FolderIcon`, `FileIcon`, `CdromIcon`, `DumpsterIcon`, `CameraIcon`, `MicIcon`, `DirectoryView`, {+`IconView`, +}`ContentViewer`, `DesktopOverview`, {+`Desk`, `DeskWindow`, +}`Thumbwheel`, `OptionMenu`,{+ `MenuBar`, `MenuTitle`,+} `WinTerm` (a winterm terminal window), `JotWindow` (the jot text editor's window, with its menu bar), `SystemManager` (the System Manager window: categories at the left, the tasks of the chosen one at the right), `AboutIrix` (the About This System window: the machine, its processor and memory, the IRIX version and the SGI [-logo)-]{+logo), `SgiLogo`+} and `Alert`, and the modifiers [-`.inactive()`-]{+`.inactive()`, `.iconSize(_:)`, `.submenu()`+} and [-`.iconSize(_:)`.-]{+`.highlighted()`.+}
@ C10 edit
~ The pack MUST declare its period (R-PACK-031): `palette` [-the-]{+`"truecolor"`+} [-colours-]{+(the+} [-of-]{+workstations+} [-C3-]{+showed+} [-and-]{+24-bit+} [-the scheme's other colours,-]{+colour),+} `icons` mapping the shared icons the desktop had a counterpart for to the pack's own vector [-icons,-]{+icons (documents, folders, home, trash, discs, camera, microphone, terminal, editor, settings, applications, printer, mail, help, information, warning, error, check, the chevrons and arrows, pictures and films),+} `iconFallback`{+ `"text"`+} and `imagery` [-chosen as built-]{+`"photo"`+} (IRIX showed photographs in full [-colour,-]{+colour);+} [-so `imagery` MAY be `keep`);-]{+every+} shared [-examples-]{+example MUST be+} shown in `irix` [-MUST-]{+in+} [-be-]{+its+} [-degraded-]{+Motif+} [-by-]{+controls+} [-it-]{+of+} [-or,-]{+C6+} [-where-]{+and the period rules of R-PACK-031.C5, with+} no [-faithful-]{+variant+} [-form-]{+or+} [-exists, omitted-]{+omission+} (ADR-25).
@ C11 edit
~ The SGI logo — the cube of the IRIX 6.5 [-era-]{+era, its twelve edges as tubes, two passing under the others+} — MUST be drawn from SVG [-or CSS -]in the pack's own [-files,-]{+stylesheet (`--mkd-sgi-logo`, masking the glyph `sgiLogo` and the About window, painted in `logo-1` to `logo-2`),+} never fetched (ADR-16.D4), on `AboutIrix` and at the top of the `Toolchest`'s System [-menu,-]{+menu (`SgiLogo()` first in its submenu),+} and the pack MUST declare [-a-]{+the+} `trademarks` notice [-naming Silicon-]{+"Silicon+} Graphics, SGI, IRIX and the {+SGI +}cube logo {+are trademarks of Hewlett Packard Enterprise Development LP." (SGI's marks passed to Silicon Graphics International in 2009 +}and [-their-]{+with+} [-owner-]{+it to Hewlett Packard Enterprise in 2016)+} (R-PACK-008.C11).
@ C12 edit
~ Rules the pack shares with another pack's stylesheet (for example the Motif bevels of `cde`) MUST come from a stylesheet partial [-(R-PACK-018.C9),-]{+(R-PACK-018.C9) — as built the pack's rules are its own and include none —+} and the conformance corpus MUST hold a case `irix-screen` rendering `irix-desktop` with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -9,3 +9,3 @@
 
-1. `python/tests/test_retro_packs.py`: `irix`'s `pack.json` has the `framework`, `version` and import modules
+1. `python/tests/test_retro_packs.py` (`IrixPackTests`): `irix`'s `pack.json` has the `framework`, `version` and import modules
    of C1, the default device, sizes and chrome of C2, the light tokens C3 names (the dark ones the same) and
@@ -17,3 +17,3 @@
    Retro group directly after `win31` (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's examples and element samples and asserts,
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: irix …") renders the pack's examples and element samples and asserts,
    through computed styles and element geometry: the `desktop` frame's content is 1280 × 1024 (R-DEV-001.TC-2);
@@ -24,3 +24,3 @@
    `AboutIrix` from the pack's own files with no network request (C2, C3, C4, C5, C6, C7, C11).
-4. The gallery's `irix` Examples tab lists `irix-desktop`, `irix-running`, `irix-winterm`, `irix-jot` and
+4. The gallery's `irix` Examples tab lists (as built in #133 only `irix-desktop`; #134 adds the others) `irix-desktop`, `irix-running`, `irix-winterm`, `irix-jot` and
    `irix-system-manager` before the shared examples, each rendering without a diagnostic, and the example site's
--- a/prose.md
+++ b/prose.md
@@ -11,5 +11,7 @@
 The colour values of C3 are taken from the reference screenshots when the pack is built and recorded as
-built, rather than fixed here from memory. The owner named in the trademark notice (Silicon Graphics'
-marks passed to Silicon Graphics International and then to Hewlett Packard Enterprise) is to be checked
-before a release.
+built, rather than fixed here from memory. As built (#133) they are the default
+scheme's khaki active frame, grey inactive one, blue desktop and grey Motif panels, read from the GUI Gallery's
+screenshots. The trademark notice names Hewlett Packard Enterprise, which holds SGI's marks: they passed to
+Silicon Graphics International with SGI's assets in 2009 and to Hewlett Packard Enterprise when it acquired that
+company in 2016. The import module is `SGIMotif`, not `Motif`, which already selects the `cde` pack.
 
```
