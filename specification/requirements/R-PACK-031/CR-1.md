---
id: R-PACK-031.CR-1
target: R-PACK-031
kind: correction
version: 0.17.2
date: 2026-11-28
issue: 106
summary: "as built (#106): the pack's own icons (glyphs, C8), the text fallback (C9), the figure's picture filters and the imagery token (C10), placeholders and avatar initials (C11); C1 icons keys, C4 the colours checked and dithered elements, C5 the nearest controls measured; TC-1 and TC-2 name the tests"
from: 038698fc4d90
to: 653b7083ffbe
---

## Clauses

@ C1 edit
~ Every operating-system pack of R-PACK-008.C12 other than `swiftui`, `android`, `fluent`, `gtk` and `kde-plasma` MUST declare in its `pack.json` a `period` object with `palette` (the list of colours the system could show in the mode the pack imitates, as `#rrggbb`, or an object of `light` and `dark` lists when the pack's dark appearance uses other colours, or `"truecolor"` for a system with thousands of colours or more), `icons` (core icon [-name-]{+name, as written or as the shared glyph it resolves to+} → the name of one of the pack's own [-icons)-]{+icons, its `glyphs` of C8)+} with `iconFallback` (the pack icon, or `"text"`, used for a core icon the map does not name) and `imagery` (`"dither-1bit"`, `"dither-palette"`, `"placeholder"` or `"photo"`).
@ C2 edit
~ In a pack with a `period`, the renderer MUST draw a core icon through the pack's `period.icons`, else as `iconFallback` (the icon's accessible name as text when it is [-`"text"`),-]{+`"text"`, C9),+} never as the shared icon set's glyph.
@ C4 edit
~ In a pack whose `period.palette` is a list, every colour the pack's stylesheet paints for text, backgrounds, [-borders-]{+borders, outlines, shadows, gradient stops+} and shape fills{+ and strokes+} in a rendered mockup MUST be one of the palette's colours for that appearance, a {+colour that is not +}fully [-transparent colour,-]{+opaque,+} or a dither pattern of palette [-colours.-]{+colours (an element drawn through the pack's picture filter of C10).+}
@ C5 edit
~ A pack with a `period` MUST draw each core element its system lacked (for example a segmented control, a switch, a search field with a magnifier, a toast) as the system's nearest control in its own stylesheet (radio buttons, a check box, a plain field, a message box), so no modern affordance shows in a mockup of that [-pack.-]{+pack: a segmented control's options each with a radio mark and no track, a switch as a square box with no knob, a search field with no magnifier, a toast framed on every side, without a shadow and centred in the screen.+}
@ C8 insert after V1
+ A pack's `pack.json` MAY declare `glyphs`, its own icons (name → SVG markup drawn in a 16 × 16 box), inherited by packs extending it; in any pack the renderer MUST draw an icon whose name is one of the pack's glyphs as that glyph, filled with the current colour, its `data-icon` reading `<pack>:<name>`.
@ C9 insert after C8
+ Where `iconFallback` is `"text"`, the renderer MUST leave out an icon that stands beside a visible label (the title of a Label or Button, a field's icons, a tab's or an option's label) and MUST draw any other icon as a `span.mkd-icon--text` holding its text: the label of an icon-only Button or Label, else the element's `accessibilityLabel`, else the text the shared icon table's `text` map gives the icon's glyph, else the glyph's name in words.
@ C10 insert after C9
+ The renderer MUST mark the figure of a pack with a `period` with `data-period="true"` and `data-imagery`, and for a dither MUST place in the figure an SVG filter for each appearance it renders (`mkd-imagery-<pack>-<appearance>`: an ordered 4 × 4 dither reducing each colour channel to the levels of that appearance's palette; for `dither-1bit`, the grey picture reduced to the palette's darkest and lightest colours), named by the pack token `--mkd-imagery`, through which the base stylesheet draws every picture of the frame.
@ C11 insert after C10
+ With `imagery: "placeholder"` the renderer MUST draw a picture as a `span.mkd-picture` holding a `span.mkd-picture__label` (the image's alt text, else its name) and an avatar's picture as the avatar's initials.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,21 +3,33 @@
 title: Period palette, icons and imagery
-verifies: [C1, C2, C3, C4, C5]
+verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11]
 ---
 
-Automated, written by the issue that builds the mechanism and grown by each pack issue:
+Automated, written by the issue that builds the mechanism (#106) and grown by each pack issue:
 
-1. `python/tests/test_period.py`: every pack of C1 declares `period` with a well-formed `palette`,
-   `icons` whose values are icons the pack defines, `iconFallback` and `imagery` (C1). A mockup
-   `Label("Find", systemImage: "magnifyingglass")` in a pack whose `period.icons` maps
-   `magnifyingglass` renders the pack's icon, and in a pack that does not map it renders the fallback;
-   `"text"` renders the word "Find" and no glyph (C2). `Image("photo")` renders per `imagery` for one
-   pack of each kind (C3). The same assertions in `typescript/tests/unit/period.test.ts`, with the same
-   expected values.
-2. `typescript/tests/browser/period.spec.mjs`: for every pack with a list palette, each example its
-   Examples tab shows and every element sample, rendered light and dark: every computed `color`,
-   `background-color`, `border-*-color` and SVG `fill`/`stroke` of a visible element, with alpha 1, is in
-   the palette (C4); no rendered icon is a glyph of the shared icon set (C2); no `img` shows an unprocessed
-   photograph unless `imagery` is `photo` (C3). It fails today for the shared patterns in `win1`.
-3. The same browser test: in every period pack, a `Picker(.segmented)`, a `Toggle`, a search field and a
-   toast render without the base pack's modern look (no pill track, no switch knob, no magnifier glyph,
-   no floating toast), each as the control the pack names in its `doc` (C5).
+1. `python/tests/test_period.py`: every operating-system pack of C1 that is shipped and whose own issue
+   has declared it (`PENDING` lists the rest) declares `period` with a well-formed `palette`, `icons`
+   whose values are among the pack's `glyphs`, `iconFallback` and `imagery`; every declared period is
+   well-formed; the modern packs declare none (C1). Three packs written in the test, one per kind of
+   rule, and `win1`: `Label("Find", systemImage: "magnifyingglass")` in a pack whose `period.icons` maps
+   `magnifyingglass` renders the pack's glyph (`data-icon="period-a:lens"`), in a pack that does not map
+   it renders the fallback glyph, and with `"text"` renders the word "Find" and no glyph;
+   `Image(systemName: "gear")` alone renders the text "Settings"; an icon-only Button renders its label
+   as text (C2, C8, C9). A picture renders as a `span.mkd-picture` and an avatar picture as its initials
+   (`placeholder`), through a 1-bit filter with levels `0 1` (`dither-1bit`), through `win1`'s filter with
+   levels `0 0.3333 0.6667 1` in both appearances (`dither-palette`), or unchanged (`photo`), and the
+   pack token `--mkd-imagery` names the filter (C3, C10, C11). The same assertions in
+   `typescript/tests/unit/period.test.ts`, with the same expected values; the conformance cases
+   `period-win1-icons`, `period-win1-imagery` and `period-win1-controls` hold the markup both renderers
+   produce.
+2. `typescript/tests/browser/period.spec.mjs`: for every pack declaring a period with a list palette, each
+   example its Examples tab shows and every element sample, rendered light and dark: every computed
+   `color` (of an element holding text), `background-color`, gradient stop, `border-*-color`,
+   `outline-color`, box-shadow colour and SVG `fill`/`stroke` of a visible element or its `::before` and
+   `::after`, with alpha 1, is in the palette unless the element is drawn through the picture filter
+   (C4); no rendered icon is a glyph of the shared icon set (C2); no `img` is unfiltered unless `imagery`
+   is `photo` (C3). It failed before #106 for the shared patterns in `win1`.
+3. The same browser test: in every period pack, a `Picker(.segmented)`, a `Toggle`, a `SearchField` and a
+   `Toast` render as C5 says: the options' track transparent with no radius and a square, bordered mark
+   before each option; the toggle's track square and bordered, its knob not shown; the search field's
+   icon not shown, with neither a glyph nor text; the toast with no shadow, a border on every side and
+   its centre within 2 points of the screen's (C5).
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,5 +6,8 @@
 
-`typescript/tests/unit/gallery-helpers.test.ts` and `typescript/tests/browser/gallery-examples.spec.mjs`:
-an index entry with `"variants": {"win1": "calendar-win1.mockitdown"}` shows that file for `win1` and the
-shared file for `win95`; an entry with `"omit": ["nls"]` is not listed for `nls` and is listed for
-`win1`; a variant file must exist (the index test fails on a missing one) (C6).
+`typescript/tests/unit/gallery-helpers.test.ts` (`patternsFor` of `typescript/pages/patterns.js`) with a
+hand-written index: an entry with `"variants": {"win1": "x-win1.mockitdown"}` shows that file for `win1`
+and the shared file for `win95`; an entry with `"omit": ["nls"]` is not listed for `nls` and is listed
+for `win1`. `typescript/tests/browser/gallery-examples.spec.mjs` (TC-12 of R-WEB-004) does the same in
+the gallery page, on an index served with such entries. The index tests (`python/tests/test_patterns.py`,
+`typescript/tests/unit/patterns.test.ts`) fail on a variant file that is missing or does not render in
+its pack without a diagnostic, and on an `omit` or `variants` naming a pack that is not shipped (C6).
--- a/prose.md
+++ b/prose.md
@@ -7,2 +7,11 @@
 
+**As built (#106).** A pack draws its own icons from `glyphs` (C8); `win1`'s are 16 × 16 pixel drawings
+(the message-box hand, exclamation, question and asterisk, Calendar, Clock, Calculator, Paint and its
+tools). A core icon its `period.icons` does not map becomes text (C9): beside a label it is left out — the
+label already names it — and alone it reads as a word or a character (`Settings`, `►`, `+`), from the
+`text` map of `shared/icons/icons.json`. Pictures keep their `<img>` and are dithered by an SVG filter the
+figure carries (C10), the same markup in both renderers; the filter's levels come from the palette, so
+`win1` reduces a photograph to the EGA levels and a 1-bit pack to its two colours. The gallery and the
+index tests read `variants` and `omit` through one pure module, `typescript/pages/patterns.js` (C6).
+
 **Rationale.** SRC-23 asks that calendars, chats and the other shared examples be "degraded" to the
```
