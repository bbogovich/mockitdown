---
id: R-PACK-054.CR-1
target: R-PACK-054
kind: correction
version: 0.31.1
date: 2026-12-19
issue: "#254"
summary: "R-PACK-054 as built (#254): label OS/2 Warp 4 (1996) from IBM's press release of 25 September 1996; screen and phone 640 x 480, desktop 800 x 600, wide and tablet 1024 x 768; WarpCenter, folder views, notebook (tabs along the top, page count for minor tabs) and PM controls named; title buttons taken as close, hide, maximise; examples os2-desktop, os2-running and os2-drives; notice from IBM's 2008 trademark list; TC-1 and TC-M1"
from: 5a5f2894b445
to: 8901f45045e8
---

## Clauses

@ C1 edit
~ The pack `os2` MUST imitate IBM OS/2 Warp 4 with its Workplace Shell, with `framework` naming it, `version` "OS/2 Warp 4", the import modules `OS2`, `WorkplaceShell` and `PresentationManager`, and the menu label "OS/2 Warp 4 [-(<year>)" with-]{+(1996)",+} the year of [-Warp-]{+IBM's+} [-4's-]{+press+} release [-confirmed-]{+of+} [-at-]{+25+} [-a-]{+September+} [-primary-]{+1996+} [-source;-]{+announcing Warp 4 "immediately available";+} it MUST stand in the Retro group in its year's place, after `cde` and before `openstep` (R-PACK-008.C9, R-PACK-012.C9).
@ C2 edit
~ Its default device MUST be the 800 × 600 desktop window the other desktop packs use, {+`wide` and `tablet` the 1024 × 768 window, +}and its `screen` [-device-]{+and `phone` devices+} the {+640 × 480 +}screen[- size-] of GUIdebook's Warp 4 [-screenshots,-]{+screenshots with chrome `none`, each+} stated on the pack page with its source.
@ C3 edit
~ The pack MUST draw Warp 4's look: window frames, title bars and their buttons (the system menu icon at the left; [-hide, maximise and close -]at the right {+the three boxes of GUIdebook's screenshots, taken +}as [-Warp-]{+close,+} [-4-]{+hide+} [-drew-]{+and maximise, the page saying no source names+} them); the WarpCenter bar along the top of the screen (`WarpCenter`, [-with-]{+`WarpButton`,+} [-its-]{+`WindowList`,+} [-buttons,-]{+`WarpCenterButton`,+} [-window-]{+`DriveMonitor`,+} [-list, clock and monitors);-]{+`WarpCenterClock`);+} the desktop{+ (`Desktop`)+} with its objects [-(`DesktopObject`),-]{+(`DesktopObject`); windows and+} folders{+ (`Window`, `Folder`)+} in icon, tree and details [-views;-]{+views (`IconView`, `FolderObject`, `TreeView`, `DetailsView`);+} the settings notebook [-(`Notebook`)-]{+(`Notebook`, `NotebookPage`)+} with its {+major +}tabs [-at-]{+along+} the [-side-]{+top, each in its colour,+} and [-its-]{+a+} [-major-]{+section's pages shown as the page count+} and [-minor-]{+the+} [-tabs;-]{+turned corner;+} and Presentation Manager's controls [-(push-]{+(`PushButton`,+} [-buttons,-]{+`CheckBox`,+} [-check-]{+`RadioButton`,+} [-boxes,-]{+`EntryField`,+} [-radio-]{+`ListBox`,+} [-buttons,-]{+`ComboBox`,+} [-entry-]{+`SpinButton`,+} [-fields,-]{+`Slider`,+} [-list-]{+`ScrollBar`, `ValueSet`, `StaticText`, `GroupBox`, `MenuBar`, `Pulldown`, `MessageBox`,+} and [-combo-]{+the+} [-boxes,-]{+OS/2+} [-spin-]{+window+} [-buttons, sliders, value sets, containers and menus)-]{+`OS2Window`)+} in their own forms; each colour a token names MUST be stated on the pack page with its source, and the names MUST be accepted as element names.
@ C6 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["os2"]`, device `screen`, chrome `none` and a title starting "OS/2 Warp 4: ": `os2-desktop`, the Warp 4 desktop with the WarpCenter, its objects and the OS/2 System folder open; `os2-running`, [-applications-]{+an OS/2 window and the Mouse settings notebook+} running on it [-(an-]{+with+} [-OS/2-]{+the WarpCenter's+} window{+ list open; and `os2-drives`, the Drives folder's drive C in tree view, a folder in details view+} and a [-settings-]{+message+} [-notebook, or another built-in application) with a menu open; and one more mimic of a well-known application of Warp 4 (the Drives folder's tree view, the Enhanced Editor or another),-]{+box,+} every document, person and address invented; the conformance corpus MUST hold a case `os2-screen` generated from `os2-desktop` (R-REPO-004.C2).
@ C7 edit
~ The pack MUST declare the trademark notice for OS/2, {+OS/2 +}Warp and Workplace Shell [-with-]{+as+} [-their-]{+trademarks+} [-current-]{+of+} [-owner-]{+International Business Machines Corporation,+} as [-a-]{+IBM's+} [-source-]{+copyright and trademark list of 2008+} states it [-(R-PACK-008.C11),-]{+(its current list no longer names them; R-PACK-008.C11),+} and MUST draw no IBM or OS/2 logo [-it cannot draw as its own glyph -](ADR-16).

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,31 @@
+---
+id: TC-1
+title: The OS/2 Warp 4 pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+---
+
+1. Python test (`test_retro_os2.py`): the pack's `framework`, `version` "OS/2 Warp 4", the modules `OS2`,
+   `WorkplaceShell` and `PresentationManager` and the menu label "OS/2 Warp 4 (1996)"; `import OS2` selects `os2`; the
+   pack stands in the Retro group after `cde` and before `openstep`.
+2. The default device is the 800 × 600 desktop window, `wide` and `tablet` the 1024 × 768 window, and the `screen`
+   and `phone` devices the 640 × 480 screen with chrome `none`.
+3. The light tokens hold the greys, the blue title bar, the blue desktop and the notebook's tab colours measured in
+   GUIdebook's Warp 4 screenshots; the dark tokens turn every grey round and keep the blues and the light text on
+   them; the period is colour, with the pack's own glyphs for the desktop's objects and other icons as words; the
+   letters are a font stand-in.
+4. The desktop and its objects, the WarpCenter with its button, window list, buttons, drive monitor and clock, the
+   window frame with its system menu and three title buttons, the folders' icon, tree and details views, the
+   notebook with its coloured tabs and page count, and the Presentation Manager controls by their names are
+   elements, each sampled one rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
+5. The three examples `os2-desktop`, `os2-running` and `os2-drives` are shared patterns for `os2` only, with device
+   `screen`, chrome `none` and a title starting "OS/2 Warp 4: ", rendering without a diagnostic in light and dark; no
+   shared example omits `os2`; the Reference page, the gallery entry and the conformance case `os2-screen` are
+   generated.
+6. The pack page states the release date, the screen sizes, every token colour with its source and that Warp 4 had
+   no dark mode; the History's timeline row and its section "OS/2 and the Workplace Shell" on the mainstream desktop
+   page link to the pack page and back, and `check_history_links.py` passes.
+7. Browser test (`retro-os2.spec.mjs`): in the gallery, the examples open on the 640 × 480 screen in light and dark,
+   with the blue desktop, the WarpCenter along the top, the focused window's title bar blue and the others grey, and
+   the window list open in the running example; every shared example renders in the pack without a diagnostic and
+   with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the
+   palette, the icons and the pack's own controls.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,9 @@
+---
+id: TC-M1
+title: The pack looks like OS/2 Warp 4
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside screenshots of OS/2 Warp 4 (GUIdebook's), and record any
+difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
--- a/prose.md
+++ b/prose.md
@@ -8 +8,7 @@
 (visual comparison with screenshots of OS/2 Warp 4).
+
+**As built.** IBM's press release of 25 September 1996 dates Warp 4, so the label is "OS/2 Warp 4 (1996)". The
+screenshots show three title buttons but no source names them; the pack takes them for close, hide and maximise and
+its page says so. They show no minor tab, so a section's pages appear as the page count and the turned corner, and
+no open pull-down, so the menu highlight is the pack's choice. IBM's trademark list of 2008 names OS/2, OS/2 Warp and
+Workplace Shell; the current one no longer does.
```
