---
id: R-PACK-026.CR-6
target: R-PACK-026
kind: revision
version: 0.19.8
date: 2026-11-29
issue: 71
summary: "as built (#71): the newton pack built: the 320 x 480 screen upright with the case outside, the other forms on their side, the LCD tones and the backlit screen, the button bar with the keyboard and clock, the Notepad, status bars, slips, pickers, the Extras drawer, Dates and the keyboard, the added elements, the examples newton-desktop (newton-screen), newton-running and newton-dates, the period with six shared examples omitted, the logo and its notice; TC-1, TC-M1"
from: 06bf65c7aab3
to: 167597b08e42
---

## Clauses

@ C2 edit
~ Its default device MUST be `phone` at 320 × 480 points [-(the-]{+showing+} [-320-]{+the+} [-×-]{+whole+} [-480-]{+upright+} [-screen),-]{+screen,+} chrome `none`,{+ with the MessagePad's case drawn as an outline outside the screen (R-DEV-001.C4),+} so that the generator files it under [-Mobile.-]{+Mobile; the devices `tablet`, `desktop` and `wide` MUST be the same screen on its side, 480 × 320 points, chrome `none`.+}
@ C3 edit
~ Its light tokens MUST use the MessagePad's greyscale LCD: background {+and `paper` +}`#C8CCBE` (the grey-green screen), [-ink-]{+`ink`+} `#1A1A1A`, [-greys-]{+and+} [-in-]{+the+} four [-steps-]{+greys+} between [-them;-]{+them `lcd-1` `#A5A89D`, `lcd-2` `#82857C`, `lcd-3` `#60615C` and `lcd-4` `#3D3E3B`;+} its dark tokens MUST show the backlit [-screen-]{+screen:+} [-(light-]{+`paper`+} [-ink-]{+`#1F3A33`+} [-on-]{+(dark blue-green), `ink` `#D8EEE4` and the greys `#445E56`, `#69827A`, `#8EA69D` and `#B3CAC1`; the case (`case`) MUST be `#1A1A1A` in both; text MUST be set in the Newton system font (`Espy Sans` with sans-serif fallbacks), and `Ink` in+} a [-dark-]{+pen-like+} [-blue-green-]{+hand+} [-`#1F3A33`).-]{+(`font-ink`).+}
@ C4 edit
~ The screen{+ (`MessagePad`)+} MUST end in the button bar {+(`ButtonBar`) +}along the bottom:{+ the `ButtonBarItem`s+} Names, Dates, Extras, Undo, Find and Assist, each an icon above its name, [-and-]{+then+} the keyboard {+button (`KeyboardButton`) +}and {+the +}clock{+ (`ButtonBarClock`)+} at the [-right.-]{+right; an unpositioned application MUST fill the screen above it, and slips and the `Keyboard` MUST float over it with `.position(x:y:)`.+}
@ C5 edit
~ The Notepad MUST show a lined note page whose notes {+(`Note`) +}are separated by a [-rule-]{+bar (`NoteRule`)+} carrying the date at its left ("11/23"), text in the Newton system font and, through `Ink`, handwriting-like [-ink strokes;-]{+ink;+} a folder tab [-("Unfiled-]{+(`FolderTab`, "Unfiled+} Notes") MUST sit at the top {+right over a rule across the screen; an application's `StatusBar` MUST run along its bottom with the clock at the left, its buttons and pickers, and the action and filing buttons and the close box at the +}right.
@ C6 edit
~ A slip [-(a-]{+(`Slip`, a+} dialog) MUST be a floating box with a [-thick-]{+three-point+} black border with rounded corners and a close box (an X in a circle) at its bottom right; {+`CloseBox` MUST draw the same X in a circle; +}a picker MUST be a label preceded by a [-diamond,-]{+diamond with its choice after it,+} opening a list [-with-]{+in+} a {+one-point +}border [-and-]{+with+} a check mark on the chosen item.
@ C7 replace
- Buttons MUST be rounded rectangles with a one-point border, check boxes squares, and the Extras drawer a grid of application icons with names, under a title bar with folder tabs.
+ Buttons (`TextButton`) MUST be rounded rectangles with a one-point border, check boxes squares and radio buttons circles, an input line (`InputLine`) its bold label before a dotted line, and the Extras drawer (`ExtrasDrawer`) a grid of application icons (`AppIcon`) in rows of four with their names, under a folder tab, with its status bar at the bottom; `DateHeader` MUST show Dates' day in bold between the arrows to the previous and next day, and `Keyboard` the typewriter keyboard's keys in five rows in a slip.
@ C8 edit
~ The pack MUST define at least {+`MessagePad`, +}`Notepad`, `Note`, `NoteRule`, `Ink`, `ButtonBar`, `ButtonBarItem`,{+ `KeyboardButton`, `ButtonBarClock`,+} `ExtrasDrawer`, `AppIcon`, `FolderTab`, `Slip`, `CloseBox`, `Picker`, `TextButton`, `CheckBox`, `RadioButton`, `InputLine`, `Keyboard`, [-`StatusBar`-]{+`StatusBar`, `DateHeader`+} and [-`DateHeader`.-]{+`NewtonInfo`; its icons MUST be the pack's glyphs drawn in ink, an `AppIcon` 32 points tall above its name.+}
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `newton-desktop`+} of `shared/patterns/` with `"packs": ["newton"]`, [-R-WEB-004.C14).-]{+device `phone` and chrome `none` (R-WEB-004.C14): the Extras drawer open under the folder tab "Unfiled Icons" with eighteen applications, its status bar with the clock, Edit, Info and the close box, and the button bar.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `newton-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `newton-desktop`, the home screen with an application running and a second application mimic (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["newton"]`, device `phone` and chrome `none`: `newton-running`, the Notepad full screen above the button bar with three dated notes in typed text and ink and the keyboard slip open, and `newton-dates`, Dates with a day's meetings under its `DateHeader` and the meeting slip open over it (input lines, the Repeat picker, radio buttons and the alarm); the pack's example-site page (`packs/newton.md`, in the Mobile section) MUST show `newton-desktop` and `newton-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the palette of the LCD's six tones in light (`#1A1A1A`, `#3D3E3B`, `#60615C`, `#82857C`, `#A5A89D`, `#C8CCBE`) and of the backlit screen and the case in dark (`#1A1A1A`, `#1F3A33`, `#445E56`, `#69827A`, `#8EA69D`, `#B3CAC1`, `#D8EEE4`), the core icons for notes, folders, people, the calendar, the clock, undo, settings, mail, the In and Out Boxes, information, help, the keyboard, the telephone, the globe, applications, the calculator, the light bulb, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain input line), other icons as their words, and pictures dithered to ink and screen (`dither-1bit`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table` and `chat` MUST omit the pack (R-PACK-031.C6), as a 1997 handheld had no faithful form of them, and the others MUST be shown in the pack's own forms.
@ C13 insert after C12
+ The pack MUST draw the Newton logo, the light bulb of the Newton OS 2 era, as its glyph `newton-logo` (ADR-16), shown by `NewtonInfo`, the About slip of the Extras drawer, and declare the notice "Apple, Newton, the Newton logo and MessagePad are trademarks of Apple Inc." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The newton pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,13 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `newton`'s `pack.json` has the
-   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `NewtonPackTests`): `newton`'s `pack.json`
+   has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of C2 (320 × 480
+   for `phone`, 480 × 320 for `tablet`, `desktop` and `wide`, chrome `none`), the light tokens of C3 (`paper`
+   and `bg` `#c8ccbe`, `ink` and `fg` `#1a1a1a`, `lcd-1` to `lcd-4`, `case` `#1a1a1a`), the font `Espy Sans`
+   ending in `sans-serif`, the dark tokens of C3, and every element C8 names with its role; the `ButtonBar`
+   sample holds the six named items with their glyphs, then the keyboard button, then the clock; the `Notepad`
+   sample holds the folder tab "Unfiled Notes", then notes under `NoteRule` "11/23" with `Ink`, then the status
+   bar; the `Slip` sample is a dialog with its title, `CloseBox()` renders `data-variant="close"`; the `Picker`
+   sample is open with the chosen item selected; `Keyboard()` draws at least 40 keys among them q, p, a, l, z,
+   m, return, shift, space and del; the stylesheet holds the parts of C3 to C7; the pack is placed after
+   `android` in the Mobile group (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +22,14 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the screen background is `rgb(200, 204, 190)`; the `ButtonBar` is at the bottom of the screen with six items; a `Slip` has rounded corners and a border of at least 3 points (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: newton shows the MessagePad's screen, the button
+   bar, the Extras drawer and its slips …") renders the pack's gallery examples and its element samples and
+   asserts, through computed styles and element geometry: the screen's client size is 320 × 480 inside an
+   outline; the `MessagePad` background is `rgb(200, 204, 190)` with ink `rgb(26, 26, 26)`; the button bar is
+   at the bottom across the screen with the six items in order, each icon above its name, the keyboard and the
+   clock at its right; the Extras drawer fills the screen above it, the folder tab at the top right, at least
+   twelve icons three in a row, each above its name, the status bar at its bottom with the close box at the
+   right; a slip has a border of at least 3 points and rounded corners, its close box square and absolutely
+   placed at its bottom right; the close box is round; the picker's diamond is drawn, its list framed, the
+   chosen item's check drawn and the others' not; a button is rounded with a one-point border, a check box
+   square, a radio button round, an input line transparent; in dark the screen is `rgb(31, 58, 51)` with ink
+   `rgb(216, 238, 228)` (C2–C7).
 4. The conformance case `newton-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +38,15 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`NewtonPackTests`): the pack's own examples are, in index order,
+   `newton-desktop`, `newton-running` and `newton-dates`, each with `packs: ["newton"]`, device `phone`, chrome
+   `none` and a title starting "Newton OS 2.1: " (the mimics naming the Notepad and Dates), holding the parts C9
+   and C11 name and rendering light and dark without a diagnostic; each ends in the button bar's six items; the
+   omitted shared examples of C12; the period of C12 (the palettes, the mapped icons, no magnifier, text
+   fallback, `dither-1bit`); the `newton-logo` glyph, `NewtonInfo` drawing it, and the notice of C13; the
+   example-site page holds both examples' bodies. `SystemExamplesTests` lists `newton` in its built and running
+   packs (R-PACK-008.TC-2); `test_period.py` no longer counts `newton` pending; `TrademarkTests` finds `newton`
+   drawing a logo (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: newton shows applications running …"): the
+   Notepad fills the 320 × 480 screen above the button bar with the folder tab at the top right, at least two
+   note rules the first "11/23", ink in another font than the typed text, the keyboard slip's at least 40
+   framed keys above the button bar; Dates' header at the top and its slip's border at least 3 points.
+   `period.spec.mjs` checks `newton` light and dark like every pack with a period (R-PACK-031.TC-1) (C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The newton pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,4 +7,7 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside Newton OS 2.1 screenshots on the MessagePad 2000/2100, and confirm each part C4, C5, C6, C7 describes is recognisable;
-record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
+Examples, light and dark) beside Newton OS 2.1 screenshots on the MessagePad 2000/2100 (the Extras drawer, the
+Notepad with ink and the keyboard, Dates' day view and a meeting slip, the button bar, pickers and the About
+slip), and confirm each part C4, C5, C6, C7 describes is recognisable; compare `newton-desktop`,
+`newton-running`, `newton-dates` and the shared sign-in, settings and calendar with the same screenshots (C11,
+C12); record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
 clause).
--- a/prose.md
+++ b/prose.md
@@ -1,2 +1,2 @@
-**Requirement.** Apple Newton pack (F-3.C14, SRC-18#mobile).
+**Requirement.** Apple Newton pack (F-3.C14, SRC-18#mobile). As built (#71): the MessagePad 2100's upright 320 × 480 greyscale screen in its case, ink on the grey-green LCD and the backlit screen in dark; the button bar along the bottom; the Extras drawer, the Notepad with dated notes, typed text and ink, Dates, slips with the close box, pickers after a diamond and the keyboard slip; the Newton light-bulb logo on the About slip; three examples (the Extras drawer, the Notepad with the keyboard, Dates with a meeting slip), and six shared examples a 1997 handheld could not show left out.
 
```
