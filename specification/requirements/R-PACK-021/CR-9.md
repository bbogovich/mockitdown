---
id: R-PACK-021.CR-9
target: R-PACK-021
kind: correction
version: 0.19.23
date: 2026-11-29
issue: 114
summary: "as built (#114): the rainbow Apple logo (SVG mask painted with the stripes, now Color-menu colours) on the Apple menu, boot screen and About box (C3, C4); the Finder example renamed gsos-desktop with the System 6.0.1 menus (C10); C15 (new) the system examples gsos-desktop and gsos-running (Teach with Find File and the Calculator); C16 (new) the period: sixteen colours, own pixel icons, shared examples in GS/OS's forms; TC-1 steps 3 and 6, TC-2 (new), TC-M1"
from: 6c21b50d9f55
to: 73172ac4cd45
---

## Clauses

@ C3 edit
~ It MUST add colour tokens `gs-black`, `gs-dark-blue`, `gs-brown`, `gs-grey`, `gs-green`, `gs-blue`, `gs-orange`, `gs-light-grey`, `gs-red`, `gs-purple`, `gs-yellow`, `gs-pink`, `gs-light-green`, `gs-light-blue`, `gs-white` and `gs-mid-grey` for the 16 colours the Finder's Color menu offers, the same in both appearances, and tokens `logo-1` to `logo-6` for the six stripes of the [-striped-]{+rainbow+} [-glyph-]{+Apple+} [-that-]{+logo,+} [-stands-]{+top+} [-in-]{+to+} [-for-]{+bottom+} the [-Apple-]{+Color+} [-logo-]{+menu's+} [-on-]{+light green, yellow, orange, red, purple and blue, which titles+} the Apple menu and {+stands on +}the boot screen [-(ADR-16.D1).-]{+and in the About box, the logo's silhouette drawn as SVG in the pack's stylesheet and painted with the stripes (ADR-16.D1, D4).+}
@ C4 edit
~ A `BootScreen` MUST show the Apple IIgs boot display — the [-striped-]{+rainbow+} [-glyph-]{+Apple logo+} of C3, the "Welcome to the IIGS" text, a progress indication — with a row of the loaded extensions' icons (`ExtensionIcon`) along the lower left.
@ C10 edit
~ The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and the gallery MUST show at least one complete example of the system: the pattern [-`gsos-finder-desktop`-]{+`gsos-desktop`+} of `shared/patterns/` with `"packs": ["gsos"]`, device `screen` and chrome `none` (R-WEB-004.C14), the Finder desktop with its volume column, coloured icons, an alias and the Control Panel.
@ C15 insert after C14
+ The pack's own examples MUST be, in gallery order, `gsos-desktop` (C10, C12: the Finder with the Apple menu and the menus File, Edit, Windows, View, Disk, Special, Colors and Extras of System 6.0.1), `gsos-running` (Teach running, its menus File, Edit, Font, Style and Size, its document inactive behind the Find File and Calculator desk accessories, the Calculator active and its keypad on a red body; the Finder's volumes, Trash and windows absent, since the Finder quits when an application starts), and the mimics of C12, each with `"packs": ["gsos"]`, device `screen`, chrome `none` and a title starting "GS/OS: ", every menu bar starting with the Apple menu; the tool cells and the card's navigation buttons draw the pack's own icons (C16) or a single character, the pack's `trademarks` notice names Apple, the Apple logo, Apple IIGS and GS/OS, and the pack's example-site page shows `gsos-desktop` and `gsos-running` (R-PACK-008.C10, C11).
@ C16 insert after C15
+ The pack MUST declare its period (R-PACK-031): the sixteen colours of C3 in both appearances, every colour token of both appearances one of them (the dark one ink white on black, the desktop a dither of black and dark blue); its own 16 × 16 icons in the IIgs's pixel style — `appleLogo`, `application`, `document`, `folder`, `trash`, `printer`, `clock`, `calculator`, `disk`, `check`, the Control Panel's `general`, `monitor`, `sound`, `mouse`, `keyboard`, `slots` and `ram`, and the tools `pencil`, `spray`, `bucket`, `zoom`, `grid`, `undo`, `home`, `left`, `right`, `first`, `last`, `buttonTool` and `fieldTool` — which replace its former icon aliases, the core icons `doc`, `doc.text`, `folder`, `trash`, `printer`, `clock`, `number`, `gear`, `speaker`, `archivebox`, `externaldrive`, `checkmark`, `apple.logo`, `house`, `arrow.left`, `arrow.right`, `pencil`, `app`, `display`, `keyboard`, `memorychip`, `cube` and `square.grid.2x2` drawn through them and other icons as their words; pictures, a heat map's shades and a reaction's emoji dithered to the palette, charts in its series colours; and every shared example of `shared/patterns/` shown in GS/OS's own forms with no variant or omission (R-PACK-031.C6): a segmented control as radio buttons, a switch as a check box crossed when on, a search field as a plain framed box, a toast as a message box with the alert's double frame in the middle of the screen, a stepper as two framed buttons, avatars, tags, calendar events, banners and message bubbles as framed boxes, a sticky note the Note Pad's yellow, a terminal without a window bar, and an icon-only button whose icon is written as its word as a button as wide as the word.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -15,3 +15,3 @@
 3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: gsos …") renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: the `Desktop` sample's volume icons are in its right-hand column; an `AliasIcon` label has `font-style: italic`; an icon with `.iconColor(.red)` is drawn red (`rgb(221, 0, 51)`); the Apple menu glyph's stripes are the six `logo-` colours (C3, C4, C5, C6, C7, C8).
+   samples and asserts, through computed styles and element geometry: the `Desktop` sample's volume icons are in its right-hand column; an `AliasIcon` label has `font-style: italic`; an icon with `.iconColor(.red)` is drawn red (`rgb(221, 0, 51)`); the Apple menu's logo stripes are the six `logo-` colours, light green to blue (C3, C4, C5, C6, C7, C8).
 4. The conformance case `gsos-screen` exists and both variants match it; `test_no_duplicated_css_runs`
@@ -22,4 +22,4 @@
    `packs: ["gsos"]`, device `screen` and chrome `none`, each rendering without a diagnostic in the Examples
-   tab; the browser test finds two Finder windows in `gsos-finder-desktop`, the front one with a list
-   header of three columns; R-PACK-008.TC-2 passes for `gsos` (C12). In `test_retro_packs.py`
+   tab; the browser test finds two Finder windows in `gsos-desktop` (formerly `gsos-finder-desktop`), the front one with a list
+   header of three columns (its hidden sort mark not read); R-PACK-008.TC-2 passes for `gsos` (C12). In `test_retro_packs.py`
    (`GsosPackTests.test_application_mimics`, `test_desktop_has_a_list_window_over_the_first`,
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,35 @@
+---
+id: TC-2
+title: GS/OS system examples and period
+verifies: [C3, C4, C8, C10, C15, C16]
+---
+
+Automated, written by #114 (values by hand):
+
+1. `python/tests/test_retro_packs.py` (`GsosPackTests`): the logo tokens are `#11dd00`, `#ffff00`, `#ff6600`,
+   `#dd0033`, `#dd22dd` and `#2222ff` (C3); `test_period`: the palette is the sixteen colours of C3, `iconFallback`
+   `"text"`, `imagery` `"dither-palette"`, the core icons of C16 mapped to the pack's icons, `magnifyingglass` and
+   `search` not mapped, every icon C16 names among the `glyphs`, no `icons` aliases; `test_tokens_are_color_menu_colours`:
+   every colour token of both appearances is one of the sixteen, every colour token base sets is set by the pack,
+   the desktop a dither of `#2222ff` and `#66aaff` (black and `#000099` in dark), the stylesheet filters pictures
+   through `--mkd-imagery`; `test_apple_logo_and_trademarks`: the notice of C15, `Image(systemName: "apple.logo")`
+   drawing `gsos:appleLogo`, `AppleMenu`'s default icon `appleLogo`, no "neutral" or "striped glyph" in the
+   `AppleMenu` and `BootScreen` docs or the stylesheet, the Apple menu, boot screen and About box painting
+   `--mkd-logo-stripes` through the mask `--mkd-apple-logo`, an SVG data URL (C3, C4, C8, C16);
+   `test_system_examples`, `test_desktop_menus`, `test_running_applications`, `test_examples_name_only_color_menu_colours`,
+   `test_tools_draw_own_icons`, `test_no_shared_example_is_left_out` and `test_example_site_page_shows_both_desktops`:
+   the examples of C15 in order with their entries, menus and parts, Teach and Find File inactive behind the
+   Calculator, no Finder volume, Trash or window in `gsos-running`, no colour outside C3, the tools drawing the
+   pack's icons, no shared pattern omitting the pack or giving it a variant, both desktops' bodies on
+   `python/examples/site/docs/retro/gsos.md` (C10, C15, C16). `SystemExamplesTests` lists `gsos` among the packs
+   with a `-running` example (R-PACK-008.TC-2 step 1); `test_period.py` no longer lists `gsos` as pending.
+2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: gsos …"), light and dark: both desktops are the
+   whole 640 × 400 screen with the dithered desktop and the menu bar across its top, the Apple menu first, its
+   title at least 12 × 14 painted with the six logo colours through an SVG mask; every window lies inside the
+   screen below the menu bar and exactly one is active and drawn on top; the Finder's menus are those of C15 with
+   at least five volumes and the Trash; Teach's menus are File, Edit, Font, Style and Size, Harbour.Notes and
+   Find File inactive behind the active Calculator, no volume on the desktop; the `BootScreen` and `AboutBox`
+   samples draw the same logo, the boot screen's at least 40 points tall (C3, C4, C8, C15).
+   `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures and controls of C16 for
+   the pack, and `gallery-examples.spec.mjs` the Examples tab's order with `gsos-desktop` and `gsos-running` first
+   (C16).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The gsos pack looks like the real system
-verifies: [C4, C5, C6, C7, C8]
+verifies: [C4, C5, C6, C7, C8, C15, C16]
 ---
@@ -10 +10,4 @@
 clause).
+From #114 on, also the pack's own examples `gsos-desktop` and `gsos-running` and the shared calendar, chat
+and dashboard (R-PACK-031.TC-M1), light and dark, against the Finder, Teach and desk-accessory screenshots of the
+same page (C15, C16).
--- a/prose.md
+++ b/prose.md
@@ -23,3 +23,12 @@
 
-**Verification.** TC-1 (automated), TC-M1 (side by side with the GUI Gallery's screenshots).
+**As built (#114).** The developer reversed the neutral-glyph decision for the Apple desktops (SRC-23): the
+Apple menu, the boot screen and the About box now draw the rainbow Apple logo, its silhouette an SVG mask in
+the pack's stylesheet painted with the six stripes, which are now colours of the Color menu so that the pack
+keeps to the sixteen colours of its period (C16). The Finder example is renamed `gsos-desktop` and gains the
+System 6.0.1 menus (Windows, Disk, Colors, Extras); `gsos-running` shows what GS/OS could: one application —
+Teach — with desk accessories over it, since the Finder quits when an application starts. The pack draws its
+own pixel icons (the Control Panel's devices, the paint and card-stack tools) and writes other icons as words;
+the shared examples are degraded by stylesheet rules alone, so no shared pattern needs a variant or an omission.
+
+**Verification.** TC-1 and TC-2 (automated), TC-M1 (side by side with the GUI Gallery's screenshots).
 
```
