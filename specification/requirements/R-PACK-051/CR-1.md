---
id: R-PACK-051.CR-1
target: R-PACK-051
kind: correction
version: 0.30.1
date: 2026-12-17
issue: "#239"
summary: "as built (#239): psion pack, Psion Series 3a (1993, User Guide v1.0 July 1993); 480 x 160 at 960 x 320 with the key row in the case below; greys #b2b2b2, #000000 and the pack's #595959, case and key row in the same greys; menu bar dropped at the top centre; InfoMessage at the bottom right, the shared toast centred and segmented as round marks per R-PACK-031.C5; admin-console-short, tall examples continue below the screen; psion-data; trademark notice naming Motorola Solutions (2012), psion.com names no owner; History section Psion and the Series 3"
from: 95417ef30c83
to: 0ce7744f0623
---

## Clauses

@ C1 edit
~ The pack `psion` MUST imitate the Psion Series 3a (SIBO hardware, the EPOC16 system), with `framework` naming it, `version` "Psion Series 3a", the import modules `Psion`, `SIBO` and `EPOC16`, and the menu label "Psion Series 3a [-(<year>)" with-]{+(1993)",+} the year of the Series 3a's [-release-]{+User+} [-confirmed-]{+Guide+} [-at-]{+(version+} [-a-]{+1.0,+} [-primary-]{+July+} [-source;-]{+1993, "© Copyright Psion PLC 1991-1993") and of the system's About screen;+} it MUST stand first in the Retro Mobile group, before `newton` (R-PACK-008.C9, R-PACK-012.C10).
@ C2 edit
~ Its default device MUST show the Series 3a's whole screen of 480 × 160 pixels at a whole-number scale, with chrome [-`none`,-]{+`none` (as built: 960 × 320 points, two a pixel, in every device form),+} and MUST draw, below the screen as on the machine, the row of application keys (System, Data, Word, Agenda, Time, World, Calc, Sheet) as printed [-icons;-]{+icons in the case, outside the device size and not in the `fit` form;+} the size and the key row MUST be confirmed at a source and stated on the pack page.
@ C3 edit
~ Its light tokens MUST draw the Series 3a's greyscale liquid-crystal screen (its background and the black and grey it could [-show),-]{+show: as built `#b2b2b2` and `#000000` as GUIdebook's screenshots show them, and the pack's own `#595959` for the grey plane no screenshot shows),+} and its dark tokens an inverted [-screen;-]{+screen (the screen's grey and black swapped); the case and the key row are drawn in the same three greys;+} every colour a token names MUST be stated on the pack page with the source it was read from, and the page MUST say the Series 3a had no dark mode.
@ C4 edit
~ The pack MUST draw the System screen: the applications as columns of icons with their names, each column listing that application's files below it, the running application in bold and an open file in bold at the top of its column; the status window at the side with the time and date (EPOC's clock, visible in almost every application); and the {+highlight +}bar [-of-]{+on+} [-applications-]{+one+} [-and-]{+application+} [-files-]{+or+} [-moved-]{+file, set+} with [-the arrow keys and selected as on the machine.-]{+`.selected()`.+}
@ C5 edit
~ The pack MUST draw the Series 3a's own controls in their forms: menus as a row of menu titles in a bar [-above-]{+dropped over the top of+} the screen's [-content-]{+content, at its centre as on the machine,+} with each menu dropping below its title, its items with their Psion-key shortcuts (Psion+letter) at the right; dialogs as framed boxes with a title, each line a prompt with its choice list (shown with the left and right arrow keys' marks), text editor, number or date; and buttons in a dialog as the key they stand for (Enter, Esc, a [-letter).-]{+letter); the Series 3a's information message at the bottom right of the screen (`InfoMessage`); the shared toast as a framed message box in the middle of the screen and a segmented picker as a row of round marks (R-PACK-031.C5).+} Its elements MUST cover what the shared vocabulary's examples need, each without a diagnostic.
@ C6 edit
~ The pack MUST declare its period (R-PACK-031): a greyscale screen without colour, the pack's own glyphs for the icons the Series 3a showed (its applications' icons on the System screen and the key row, files, the clock), other icons as their words, and pictures dithered to the screen's greys; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut [-off.-]{+off at the screen's right edge, also in wider letters (as built: `admin-console` in its shorter variant `admin-console-short`; examples taller than the 160-pixel screen continue below its lower edge as in a scrolled window, as on the other small-screen packs).+}
@ C7 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["psion"]`, chrome `none` and a title starting "Psion Series 3a: ": `psion-desktop`, the System screen with the built-in applications and their files and the status window; `psion-running`, an application open full screen (Agenda's day view, or Word with a document) with a menu dropped; and one more mimic of a well-known built-in application [-(Data's-]{+(as+} [-records,-]{+built:+} [-Sheet's-]{+`psion-data`,+} [-spreadsheet-]{+Data+} [-or-]{+adding+} [-Calc),-]{+a record to a card index),+} every person, document and figure invented; the conformance corpus MUST hold a case `psion-screen` generated from `psion-desktop` (R-REPO-004.C2).
@ C8 edit
~ The pack MUST declare the trademark notice for Psion and Series 3a with their current owner as a source states it [-(R-PACK-008.C11);-]{+(R-PACK-008.C11; as built: "Psion and Series 3a were trademarks of Psion PLC, which Motorola Solutions acquired in 2012.", from the User Guide's notice and Engadget's report of 15 June 2012; psion.com in 2026 names no owner);+} it MUST NOT draw any Psion logo it cannot draw as its own glyph (ADR-16).
@ C9 edit
~ The pack MUST have its page (in the Retro Mobile section), Reference page and gallery entry like every Retro Mobile pack; the History MUST give it a timeline row on the overview and a section on the handhelds era page {+(as built: "Psion and the Series 3", before the Apple Newton; the later section on EPOC32 and Symbian links to it) +}that tells of Psion, the organiser, the Series 3 and its place before the Newton and Palm, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,27 @@
+---
+id: TC-1
+title: The Psion Series 3a pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9]
+---
+
+1. Python test (`test_retro_psion.py`): the pack's `framework`, `version` "Psion Series 3a", the modules `Psion`,
+   `SIBO` and `EPOC16` and the label "Psion Series 3a (1993)"; `import Psion` selects `psion`; the pack stands first
+   in the Retro Mobile group, before `newton`.
+2. Every form of the device is the 480 × 160 screen at two points a pixel (960 × 320) with chrome `none`; the
+   stylesheet draws the key row of the eight application buttons below the screen, outside the device size.
+3. The light tokens are the screen's grey, black and the grey between; the dark tokens the same three swapped; the
+   period is greys only, the pack's own glyphs for the applications, files and the clock, other icons as words,
+   pictures dithered to the three greys (`dither-palette`); the case and the key row are drawn in the same greys.
+4. The System screen, the status window, the menus with their Psion-key shortcuts, the dialog with its lines and
+   key buttons and every other element declare a sample that renders without a diagnostic; the trademark notice is
+   declared and no logo is drawn.
+5. The three examples `psion-desktop`, `psion-running` and `psion-data` are shared patterns for `psion` only, with
+   chrome `none` and a title starting "Psion Series 3a: ", rendering without a diagnostic in light and dark; no shared
+   example omits `psion`; the Reference page, the gallery entry and the conformance case `psion-screen` are generated.
+6. The pack page states the screen, the key row, every token colour with its source and that the Series 3a had no
+   dark mode; the History's timeline row and its section on the handhelds page link to the pack page and back.
+7. Browser test (`retro-psion.spec.mjs`): in the gallery, the examples open on the 960 × 320 screen in light and dark
+   with the screen's grey and black, the key row below the screen, the System screen's columns and the status window
+   inside the screen, and every shared example renders in the pack without a diagnostic and with nothing past the
+   screen's right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the palette, the
+   icons and the period's own controls.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,9 @@
+---
+id: TC-M1
+title: The pack looks like a Psion Series 3a
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside screenshots of a Series 3a (GUIdebook's), and record any
+difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
```
