---
id: R-PACK-029.CR-6
target: R-PACK-029
kind: revision
version: 0.19.11
date: 2026-11-29
issue: 74
summary: "as built (#74): the blackberry pack built: the 480 x 360 screen with the case outside on every form, the Precision theme repeated in dark, the banner with its indicators, the Home screen with the application grid or the dock, the title bar, lists with date separators and the focus highlight, the BlackBerry menu at the right, dialogs with stacked buttons, the added elements, the examples blackberry-desktop (blackberry-screen), blackberry-running, blackberry-messenger and blackberry-calendar, the period with nine shared examples omitted, the BlackBerry logo and its notice; TC-1, TC-M1"
from: 5d982f359d5a
to: 765119501e0f
---

## Clauses

@ C1 edit
~ The pack `blackberry` MUST imitate BlackBerry OS [-5-]{+5.0+} on the BlackBerry Bold 9700 (2009) with its default Precision theme, with `framework` naming it, `version` "BlackBerry OS 5.0", and the import modules `BlackBerry`, `BlackBerryOS` and `RIM`, listed in the Mobile group after `wince` (R-PACK-008.C9).
@ C2 replace
- Its default device MUST be `phone` with the size 480 × 360 points (the Bold's landscape screen), chrome `none`.
+ Its default device MUST be `phone` at 480 × 360 points showing the whole screen: the Bold's landscape screen at one point per pixel, chrome `none`, with the device's case (`case` `#1C1C1C`) drawn as an outline outside the screen (R-DEV-001.C4); the devices `tablet`, `desktop` and `wide` MUST be the same screen.
@ C3 edit
~ Its light tokens MUST use the Precision theme: [-home-]{+the banner and the Home+} screen [-and-]{+dark,+} [-banner-]{+a+} [-dark-]{+gradient+} [-(`#1B1B1B`-]{+from `dark-2` `#3A3A3A`+} to [-`#3A3A3A`-]{+`dark-1`+} [-gradient),-]{+`#1B1B1B` with white text (`on-dark`),+} lists white {+(`bg`) +}with black [-text,-]{+text and thin `divider` `#D4D4D4` rules,+} the focus highlight a [-blue -]gradient from {+`hl-1` +}`#2F7BC9` to{+ `hl-2`+} `#1A4F8B` with white [-text,-]{+text (`on-hl`), title bars a light grey gradient from `title-1` `#F4F4F4` to `title-2` `#D2D2D2`, date separators `date-bg` `#E6E6E6`, buttons a gradient from `btn-1` `#FBFBFB` to `btn-2` `#CFCFCF`,+} and text {+set +}in [-a BBAlpha-like sans (`BBAlpha-]{+`BBAlpha+} Sans` with sans-serif [-fallbacks);-]{+fallbacks, 20 points on a 24-point line;+} its dark tokens [-MAY-]{+MUST+} repeat the light [-ones.-]{+ones, as the Precision theme had no dark variant.+}
@ C4 edit
~ The {+status +}banner{+ (`Banner`, 28 points tall; `kind: "home"` 60 points with the time in large type)+} MUST run across the [-top:-]{+top of every screen:+} the [-carrier name,-]{+time,+} the date and [-time-]{+the carrier (`Text`)+} at [-the-]{+its+} left, [-and-]{+then after a `Spacer`+} the [-signal,-]{+`Indicator`s+} [-connection-]{+(a glyph and its count, `kind: "signal"` the network+} type [-and-]{+before the bars) with the+} battery [-indicators -]at [-the-]{+its+} right; the [-home-]{+Home+} screen{+ (`HomeScreen`)+} MUST show [-a-]{+the+} [-dock-]{+dark+} [-row-]{+wallpaper+} [-of application icons (or-]{+with+} the full grid of [-icons)-]{+the+} [-over-]{+applications (`IconGrid`, rows of six `AppIcon`s on a dark translucent panel) or+} the [-wallpaper,-]{+dock row (`Dock`) along the bottom,+} the focused icon{+ (`.selected()`)+} framed by the highlight [-with-]{+and only+} its name {+shown, +}above the [-dock.-]{+icons.+}
@ C5 replace
- Lists MUST show one row per item with a thin separator, the focused row in the blue highlight; there is no touch: focus is shown by the highlight alone.
+ Lists (`ListField`) MUST show one row per item (`ListRow`: its glyph at the left, the title in bold over the subtitle, the detail at the right) with a thin rule below it, grey date separators (`kind: "date"`), and the focused row (`.selected()`) in the blue highlight with white text; there is no touch: focus is shown by the highlight alone. An application's screen (`MainScreen`) MUST show the banner, its title bar (`TitleBar`: the application's glyph and its title in bold, a subtitle below it, its children at the right) and its fields on white.
@ C6 edit
~ The menu [-(the-]{+of the+} BlackBerry [-key)-]{+key (`MenuPopup`, open)+} MUST open[- as a full-height list-] at the right of {+a `MainScreen`, +}the [-screen,-]{+full height of it, as a white list 230 points wide, its+} items{+ (`MenuItem`)+} with their [-icons,-]{+glyphs,+} the focused one [-highlighted;-]{+in the highlight;+} dialogs{+ (`Dialog`)+} MUST be [-centred-]{+rounded grey+} boxes {+in the middle of the screen +}with [-an-]{+the+} [-icon,-]{+glyph at the left of+} the message and a vertical stack of [-buttons.-]{+buttons below it, the first focused.+}
@ C7 edit
~ Choice fields{+ (`ObjectChoiceField`)+} MUST show their {+label at the left and the +}value [-between-]{+at+} [-angled-]{+the+} [-brackets or-]{+right+} with a{+ small+} down arrow, check boxes [-as-]{+(`CheckboxField`)+} square boxes with a tick, [-and-]{+radio buttons (`RadioButtonField`) circles,+} edit fields [-with-]{+(`EditField`) their label and the text on+} a thin [-underline-]{+underline,+} [-or-]{+and+} [-box.-]{+buttons (`ButtonField`) a word on a light grey gradient in a thin rounded frame, in the highlight when focused.+}
@ C8 edit
~ The pack MUST define at least `HomeScreen`, {+`MainScreen`, +}`Banner`,{+ `Indicator`,+} `Dock`, `AppIcon`, `IconGrid`, `TitleBar`, `ListField`, `ListRow`, `MenuPopup`, `MenuItem`, `Dialog`, `ButtonField`, `CheckboxField`, {+`RadioButtonField`, +}`ObjectChoiceField`, `EditField`, [-`LabelField`,-]{+`LabelField` (a line of text, a sender's name in bold),+} `SeparatorField`, [-`Indicator`-]{+`ActivityIndicator` (a ring in the highlight)+} and [-`ActivityIndicator`.-]{+`GaugeField` (a sunken track filled with the highlight); its icons MUST be the pack's own full-colour glyphs.+}
@ C9 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own [-elements whose generic sample would show nothing of its job,-]{+elements,+} and the gallery MUST show at least one complete example of the [-system-]{+system:+} [-(a-]{+the+} pattern{+ `blackberry-desktop`+} of `shared/patterns/` with `"packs": ["blackberry"]`, [-R-WEB-004.C14).-]{+device `phone` and chrome `none` (R-WEB-004.C14): the Home screen with the home banner (the time, the date, the carrier, the new-message, BlackBerry Messenger, signal and battery indicators) and the grid of eighteen applications, BlackBerry Messenger focused.+}
@ C10 edit
~ Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9), and the conformance corpus MUST hold a case `blackberry-screen` rendering the example of the previous clause [-(R-REPO-004.C2).-]{+with its entry's options (R-REPO-004.C2), generated by `python/tools/gen_conformance.py` from that pattern file.+}
@ C11 insert after C10
+ The gallery MUST show, after `blackberry-desktop`, an application running and two more application mimics (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["blackberry"]`, device `phone` and chrome `none`: `blackberry-running`, Messages full screen under the banner with its messages under date separators, the newest focused, and the BlackBerry menu open at the right with Reply focused; `blackberry-messenger`, a BlackBerry Messenger chat with the contact's picture, name and status in the title bar, the conversation and the message being typed in an edit field at the bottom; and `blackberry-calendar`, Calendar's day view with the hours in a table and a reminder `Dialog` with Open, Snooze and Dismiss; the pack's example-site page (`packs/blackberry.md`, in the Mobile section) MUST show `blackberry-desktop` and `blackberry-running`.
@ C12 insert after C11
+ The pack MUST declare its period (R-PACK-031): the palette `truecolor` (the Bold's colour screen), the core icons for documents and notes, people, contacts, the calendar, clocks and alarms, checklists, mail, messaging, settings, the web, folders, media, pictures, the camera, the phone, maps, the calculator, keys, deleting, replying and forwarding, connections, the alert icons, the check mark and the chevrons and arrows drawn as its own glyphs, no magnifier (a search field is a plain edit field), other icons as their words, and photographs shown (`photo`); the shared examples `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` MUST omit the pack (R-PACK-031.C6), as a 480 × 360 handheld screen had no faithful form of them, and the others MUST be shown in the pack's own controls.
@ C13 insert after C12
+ The pack MUST draw the BlackBerry logo, its seven pebbles, as its glyph `blackberry-logo` (ADR-16), also inside the `bbm` (BlackBerry Messenger) and `app-world` (BlackBerry App World) glyphs, and declare the notice "BlackBerry, BlackBerry Bold, BlackBerry Messenger, BlackBerry App World, BrickBreaker and the BlackBerry logo are trademarks of BlackBerry Limited." (R-PACK-008.C11).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The blackberry pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -8,5 +8,18 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `blackberry`'s `pack.json` has the
-   `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
-   light and dark tokens of C3, and every element C8 names (C1, C2, C3, C8).
+1. `python/tests/test_retro_packs.py` (one test class per pack, here `BlackberryPackTests`): `blackberry`'s
+   `pack.json` has the `framework`, `version` and import modules of C1, the default device, sizes and chrome of
+   C2 (480 × 360 for every form, chrome `none`), the light tokens of C3 (`bg` white, `fg` black, `dark-1`,
+   `dark-2`, `on-dark`, `hl-1`, `hl-2`, `on-hl`, `sel`, `on-sel`, `accent`, `divider`, `title-1`, `title-2`,
+   `title-fg`, `menu-bg`, `date-bg`, `field-bg`, `btn-1`, `btn-2`, `case` `#1c1c1c`), a font starting with
+   `"BBAlpha Sans"` and ending in `sans-serif`, dark tokens equal to the light ones, and every element C8 names
+   with its role; the `Banner` sample is the home banner with the time, the date and the carrier before the
+   `Spacer` and the new-message indicator before the battery after it, and the `Indicator` sample the `signal`
+   kind reading 3G; the `Dock` sample holds six `AppIcon`s and the `IconGrid` sample at least twelve, one
+   selected in each; the `ListField` sample holds a `date` row, one selected row, the detail 10:31a and the
+   `msg-unread` glyph; the `MenuPopup` sample is open without a caret, its items Open, Reply and Forward first,
+   one selected, with the open, reply, forward and delete glyphs; the `Dialog` sample has no header, the
+   `alert-question` glyph, its message and the buttons Save, Discard and Cancel; the `ObjectChoiceField` sample
+   shows its label and the `arrow-down` glyph, the `CheckboxField` sample is checked, the `EditField` sample shows
+   To:, `ActivityIndicator()` is circular and `SeparatorField()` a separator; the stylesheet holds the parts of
+   C3 to C7; the pack is placed after `wince`, last in the Mobile group (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
@@ -14,4 +27,17 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the focused `ListRow` has the blue highlight gradient; the `MenuPopup` is anchored at the right edge; the `Banner` is at the top with the battery indicator at the right (C4, C5, C6, C7).
+3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: blackberry shows the Home screen, the banner,
+   lists, the menu and dialogs …") renders the pack's gallery examples and its element samples and asserts,
+   through computed styles and element geometry: the pack's four examples first, in order; the screen's client
+   size is 480 × 360 inside an outline; the banner at the top of every example, as wide as the screen, a
+   gradient holding `rgb(58, 58, 58)` and `rgb(27, 27, 27)` with white text, the time first at its left and the
+   battery within 14 points of its right; the Home screen's wallpaper dark, its grid of eighteen icons in three
+   rows, one focused with the highlight `rgb(47, 123, 201)` to `rgb(26, 79, 139)` and only its name shown, white,
+   above the icons; the dock's icons in one row and the focused name above the dock; the title bar's gradient
+   from `rgb(244, 244, 244)`, its title bold; in Messages the title bar directly under the banner, one focused
+   row in the highlight with white text, the other rows with a one-point rule and no highlight, the date row
+   `rgb(230, 230, 230)`; the menu flush with the screen's right, top and bottom, narrower than half the screen,
+   white, one item highlighted; the dialog sample's icon left of its message, its three buttons stacked, the first
+   in the highlight and the second not, its corners rounded; the choice field's arrow right of its value with no
+   box; a square check box with a one-point frame; an edit field with only an underline; a focused button
+   rounded in the highlight; in dark the same white list and dark banner (C2–C7).
 4. The conformance case `blackberry-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -20 +46,17 @@
    and renders in the Examples tab without a diagnostic (C9).
+6. `python/tests/test_retro_packs.py` (`BlackberryPackTests`): the pack's own examples are, in index order,
+   `blackberry-desktop`, `blackberry-running`, `blackberry-messenger` and `blackberry-calendar`, each with
+   `packs: ["blackberry"]`, device `phone`, chrome `none` and a title starting "BlackBerry OS 5: " (the mimics
+   naming Messages, BlackBerry Messenger and Calendar), holding the parts C9 and C11 name and rendering light and
+   dark without a diagnostic; each screen starts with its one banner; the omitted shared examples of C12; the
+   period of C12 (`truecolor`, the mapped icons, each a glyph of the pack, no magnifier, text fallback,
+   `photo`); the seven-path `blackberry-logo` glyph, its pebbles inside the `bbm` and `app-world` glyphs, and the
+   notice of C13; the example-site page holds both desktops' bodies. `SystemExamplesTests` lists `blackberry` in
+   its built and running packs (R-PACK-008.TC-2); `test_period.py` no longer counts `blackberry` pending;
+   `TrademarkTests` finds `blackberry` drawing a logo with its notice (R-PACK-008.TC-3) (C11–C13).
+7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: blackberry shows applications running …"):
+   BlackBerry Messenger's title bar lies directly under the banner, its five conversation lines below it, each
+   sender's name bold, the contact's `rgb(26, 79, 139)`, and the edit field at the bottom of the screen;
+   Calendar's table holds at least sixteen cells and its reminder dialog is centred in the screen with its three
+   buttons stacked. `period.spec.mjs` checks `blackberry` light and dark like every pack with a period
+   (R-PACK-031.TC-1) (C11, C12).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The blackberry pack looks like the real system
-verifies: [C4, C5, C6, C7]
+verifies: [C4, C5, C6, C7, C11, C12]
 ---
@@ -7,4 +7,8 @@
 Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
-Examples, light and dark) beside BlackBerry OS 5 Precision theme screenshots on the Bold 9700, and confirm each part C4, C5, C6, C7 describes is recognisable;
-record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the
-clause).
+Examples, light and dark) beside BlackBerry OS 5.0 screenshots of the Bold 9700 in the Precision theme and the
+BlackBerry Smartphone Simulator (the Home screen with its banner, dock and application grid, Messages with the
+BlackBerry menu, a BlackBerry Messenger chat, Calendar's day view, a reminder and a dialog), and confirm each
+part C4, C5, C6, C7 describes is recognisable; compare `blackberry-desktop`, `blackberry-running`,
+`blackberry-messenger`, `blackberry-calendar` and the shared sign-in, settings and wizard with the same
+screenshots (C11, C12); record any difference in the issue as a finding (fixed in the same issue, or a
+follow-up bug citing the clause).
```
