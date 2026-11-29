---
id: R-PACK-033.CR-2
target: R-PACK-033
kind: correction
version: 0.19.28
date: 2026-11-29
issue: 134
summary: "as built (#134): the Desks Overview's menu bar across its top; System Manager's menu bar, bulleted categories on #3e7188 (the chosen one's bullet #00aa55), its page on #ffffe7 and its status line; the examples irix-running, irix-winterm, irix-jot and irix-system-manager as drawn, the example site also showing System Manager; TC-1 step 4 checks them"
from: 380eaf2a4104
to: ba2803aabdec
---

## Clauses

@ C7 edit
~ A `DirectoryView` (the file manager) MUST show a 4Dwm window with its `MenuBar`, the path field (a `TextField` in `path-bg` beside the drop pocket), the icon-size roller (a vertical `Thumbwheel`) at the left of the `IconView` (icons in rows on `view-bg`), an optional `ContentViewer` pane at its bottom showing a preview of the selected file on `viewer-bg`, and its `subtitle` (the count of files shown) along the bottom of the window; `DesktopOverview` MUST show {+its `MenuBar` (Overview, Desk, Window, Help), when it holds one, across its top and +}the desks (`Desk`){+ below it+} as small labelled rectangles in a row, holding their windows' outlines (`DeskWindow`), the current desk (`.selected()`) outlined in yellow (`desk-current` `#ffff00`).
@ C8 edit
~ The pack MUST define at least `IrixDesktop`, `Toolchest`, `ToolchestMenu`, `Window`, `MinimizedIcon`, `HomeIcon`, `FolderIcon`, `FileIcon`, `CdromIcon`, `DumpsterIcon`, `CameraIcon`, `MicIcon`, `DirectoryView`, `IconView`, `ContentViewer`, `DesktopOverview`, `Desk`, `DeskWindow`, `Thumbwheel`, `OptionMenu`, `MenuBar`, `MenuTitle`, `WinTerm` (a winterm terminal window), `JotWindow` (the jot text editor's window, with its menu bar), `SystemManager` (the System Manager window: {+its `MenuBar` across the top, the +}categories{+ on `manager-bg` `#3e7188`+} at the left, {+each a link with a round bullet in `bullet-off` `#555555`, +}the {+chosen one's (`.selected()`) in `bullet-on` `#00aa55`, the chosen category's page of +}tasks{+ on `page-bg` `#ffffe7` at the right, and its `subtitle` as the status line along the bottom+} of the [-chosen one at the right),-]{+window),+} `AboutIrix` (the About This System window: the machine, its processor and memory, the IRIX version and the SGI logo), `SgiLogo` and `Alert`, and the modifiers `.inactive()`, `.iconSize(_:)`, `.submenu()` and `.highlighted()`.
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and, as an operating-system pack (R-PACK-008.C10, C12), the gallery MUST show its own examples before the shared ones, each a pattern of `shared/patterns/` with `"packs": ["irix"]`, device `desktop` and chrome `none` (R-WEB-004.C14): `irix-desktop` (the full desktop: the Toolchest, the icons of C5 down the right edge and a Directory View of the home folder), `irix-running` (the same desktop with [-winterm-]{+the+} [-and-]{+Desks Overview showing two desks, the first current,+} jot [-open,-]{+inactive behind+} the active [-window-]{+winterm,+} [-over-]{+and+} an [-inactive one, a-]{+application+} minimised [-application icon and-]{+below+} the [-Desktop-]{+desktop+} [-Overview),-]{+icons),+} and the application mimics `irix-winterm` (a shell session in [-winterm),-]{+winterm: `uname -a` and the hardware inventory `hinv` of an Octane),+} `irix-jot` (a document open in [-jot)-]{+jot, its menu bar File, Edit, Search, Format and Help, in front of the inactive Directory View it was opened from)+} and `irix-system-manager` (System Manager with [-a-]{+Hardware+} [-category-]{+and Devices+} chosen) (SRC-26#apps);{+ in each, exactly one window is active and on top, every window lies inside the screen, and colours come from the pack's tokens;+} the example site's IRIX page MUST show `irix-desktop` and [-`irix-running`.-]{+`irix-running` (as built it also shows `irix-system-manager`).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -24,5 +24,15 @@
    `AboutIrix` from the pack's own files with no network request (C2, C3, C4, C5, C6, C7, C11).
-4. The gallery's `irix` Examples tab lists (as built in #133 only `irix-desktop`; #134 adds the others) `irix-desktop`, `irix-running`, `irix-winterm`, `irix-jot` and
+4. The gallery's `irix` Examples tab lists `irix-desktop`, `irix-running`, `irix-winterm`, `irix-jot` and
    `irix-system-manager` before the shared examples, each rendering without a diagnostic, and the example site's
-   IRIX page shows `irix-desktop` and `irix-running` (R-PACK-008.TC-2) (C9).
+   IRIX page shows `irix-desktop` and `irix-running` (R-PACK-008.TC-2) (C9). `IrixPackTests` checks each example's
+   index entry (title starting "IRIX 6.5: " and naming the application it mimics), the parts it must show, no
+   colour written in the pattern, exactly one active window per desktop, winterm drawn over jot with a minimised
+   application and two desks in `irix-running`, and the System Manager's chosen category and colours (C7, C8, C9).
+   `retro-packs.spec.mjs` (test "TC-1: irix shows winterm in front of jot …"), light and dark: each example's frame
+   is 1280 × 1024 on the blue desktop with the Toolchest at its top left; every window lies inside the screen; exactly
+   one is active, khaki and on top, the others grey; the Desks Overview's menu bar and two desks, the current one
+   outlined in yellow; the minimised icon down the right edge; winterm white on black in the fixed-width font with the
+   session's commands; jot's menu bar over at least ten lines on white; System Manager's menu bar, the categories on
+   teal with only the chosen one's bullet green, the page on pale yellow at the right, and the status line along the
+   bottom (C4, C5, C7, C8, C9).
 5. `period.spec.mjs` runs for `irix`: a shared example shown in the pack paints only period colours and shows only
--- a/prose.md
+++ b/prose.md
@@ -18,3 +18,6 @@
 Built in two issues: #133 the pack and `irix-desktop` (C1–C8, C10–C12 and C9's first example), #134
-`irix-running` and the application mimics (the rest of C9).
+`irix-running` and the application mimics (the rest of C9). The examples' application content (a build in
+winterm, the hardware inventory of an Octane, a week's notes in jot, System Manager's hardware tasks) is invented
+in the style of the period (R-PACK-031.C7); the System Manager's colours were read from the reference's About This
+System screenshot.
 
```
