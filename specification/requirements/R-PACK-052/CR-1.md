---
id: R-PACK-052.CR-1
target: R-PACK-052
kind: correction
version: 0.30.2
date: 2026-12-17
issue: "#240"
summary: "as built (#240): apple2-desktop pack, Apple II DeskTop 1.1 (1986, About box and the Apple IIgs System Disk User's Guide; MouseDesk 1985 apart), after news; 560 x 192 drawn at 560 x 384, every device form; black on white, swapped in dark; menus Apple, File, View, Special, Startup, Selector with open-apple letters; striped active title bar, size box, counts in K; font stand-in, not a bitmap face; admin-console-compact, narrower three-column splits; Calculator mimic; History section in personal computers; TC-1, TC-M1"
from: d4c4bae13bba
to: 4c716aba0fbe
---

## Clauses

@ C1 edit
~ The pack `apple2-desktop` MUST imitate Apple II DeskTop 1.1, the desktop Apple shipped for the enhanced Apple IIe and the Apple IIc from MouseDesk by Version Soft, with `framework` naming it and MouseDesk, `version` "Apple II DeskTop 1.1", the import modules `AppleIIDeskTop`, `MouseDesk` and `A2Desktop`, and the menu label "Apple II DeskTop [-(<year>)" with-]{+(1986)",+} the year of its [-release-]{+About+} [-confirmed-]{+box+} [-at-]{+("Copyright+} [-a-]{+Apple+} [-primary-]{+Computer+} [-source;-]{+Inc., 1986 … November 26, 1986 Version 1.1") and of the Apple IIgs System Disk User's Guide (© 1986) that documents it, MouseDesk's own 1985 stated apart on the pack page;+} it MUST stand in the Retro group in its year's [-place-]{+place, after `news` and before `win2`+} (R-PACK-008.C9, R-PACK-012.C9).
@ C2 edit
~ Its default device MUST be the Apple II's double-high-resolution screen of 560 × 192 pixels drawn at the aspect ratio of the period's monitor (each pixel taller than [-wide),-]{+wide; as built: 560 × 384 points, each row of dots drawn twice, as GUIdebook's screenshots are, each dot on a 4:3 monitor about 2.2 times taller than wide, as the pack page works out),+} and its `screen` device the same screen with the [-desktop;-]{+desktop (as built: every device form the same 560 × 384 screen, chrome `none`);+} both stated on the pack page with their [-source.-]{+source (the Apple IIe Technical Reference Manual, "560 by 192, in black and white").+}
@ C4 edit
~ The pack MUST draw the desktop: the menu bar with the Apple menu and the File, View, Special, Startup and Selector menus as DeskTop 1.1 named them (confirmed at a source), the volume icons of the disks at the right, the Trash, and windows with their title [-bars,-]{+bars (the active one striped, an inactive one plain),+} close and [-grow-]{+size+} boxes, the counts of [-items-]{+items, of K in the disk+} and [-blocks-]{+of K available+} under the title, and icon and list views; its [-menus,-]{+menus (with the open-apple key's letters at the right, written ⌘ in a pattern),+} alerts, dialogs and controls in DeskTop's own forms, with its letters drawn in a [-bitmap-]{+font+} [-face-]{+stand-in+} [-of-]{+(a+} [-the-]{+narrow+} [-pack's own,-]{+sans-serif),+} not a copied [-font.-]{+font, as the other bitmap-era packs do.+}
@ C5 edit
~ The pack MUST declare its period (R-PACK-031): one bit per pixel, the pack's own glyphs for the icons DeskTop showed (disk volumes by kind, folders, ProDOS files by type, applications, the Trash), other icons as their words, and pictures dithered to black and white; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut [-off.-]{+off at the screen's right edge, also in wider letters (as built: `admin-console` in its shorter variant `admin-console-compact`; three columns side by side get a narrower sidebar and list).+}
@ C6 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["apple2-desktop"]`, device `screen`, chrome `none` and a title starting "Apple II DeskTop: ": `apple2-desktop-desktop`, the desktop with volumes, the Trash and a disk's window open; `apple2-desktop-running`, the desktop with a menu pulled down and a dialog of a desk accessory or a copy in progress; and one mimic of a well-known application or desk accessory that came with or ran from DeskTop [-(for-]{+(as+} [-example-]{+built: `apple2-desktop-calculator`,+} the Calculator [-or-]{+desk accessory over+} the [-Control Panel desk accessory),-]{+desktop),+} every file and figure invented; the conformance corpus MUST hold a case `apple2-desktop-screen` generated from `apple2-desktop-desktop` (R-REPO-004.C2).
@ C8 edit
~ The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a passage on the era page {+(as built: the section "Apple II DeskTop and MouseDesk" of the personal computers page, between NeWS and Windows 2) +}that tells of DeskTop, MouseDesk and the mouse on the Apple II beside `gsos` and `geos`, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,30 @@
+---
+id: TC-1
+title: The Apple II DeskTop pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+---
+
+1. Python test (`test_retro_apple2_desktop.py`): the pack's `framework`, `version` "Apple II DeskTop 1.1", the
+   modules `AppleIIDeskTop`, `MouseDesk` and `A2Desktop` and the menu label "Apple II DeskTop (1986)"; `import
+   MouseDesk` selects `apple2-desktop`; the pack stands in the Retro group after `news` and before `win2`.
+2. Every form of the device is the 560 × 192 screen drawn at 560 × 384 points with chrome `none`.
+3. The light tokens are black on white, the dark tokens the same two swapped, and no other colour is named in the
+   tokens or the stylesheet; the period is one bit, the pack's own glyphs for the volumes, folders, ProDOS files,
+   applications and the Trash, other icons as words, pictures dithered to black and white.
+4. The menu bar with the Apple menu and File, View, Special, Startup and Selector, the disk windows with their
+   striped title bars (plain when inactive), the line of counts under the title, the volumes down the right and the
+   Trash at the bottom right, and every other element declare a sample that renders without a diagnostic; the
+   letters are a font stand-in; the Apple logo is the pack's own glyph and the trademark notice is declared.
+5. The three examples `apple2-desktop-desktop`, `apple2-desktop-running` and `apple2-desktop-calculator` are shared
+   patterns for `apple2-desktop` only, with device `screen`, chrome `none` and a title starting "Apple II DeskTop: ",
+   rendering without a diagnostic in light and dark; no shared example omits `apple2-desktop`; the Reference page,
+   the gallery entry and the conformance case `apple2-desktop-screen` are generated.
+6. The pack page states the screen and its aspect, the menus, every token colour with its source and that DeskTop
+   had no dark mode; the History's timeline row and its section on the personal computers page link to the pack
+   page and back, and `check_history_links.py` passes.
+7. Browser test (`retro-apple2-desktop.spec.mjs`): in the gallery, the examples open on the 560 × 384 screen in
+   light and dark, black on white and swapped, with the menu bar across the top in DeskTop's order, the volumes down
+   the right edge, the Trash at the bottom right, the active window striped and the inactive one plain, and the File
+   menu pulled down with its open-apple letters; every shared example renders in the pack without a diagnostic and
+   with nothing past the screen's right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs`
+   audits the palette, the icons and the period's own controls.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,9 @@
+---
+id: TC-M1
+title: The pack looks like Apple II DeskTop 1.1
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside screenshots of Apple II DeskTop 1.1 (GUIdebook's), and record
+any difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
```
