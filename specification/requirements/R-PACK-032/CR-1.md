---
id: R-PACK-032.CR-1
target: R-PACK-032
kind: correction
version: 0.17.5
date: 2026-11-28
issue: 108
summary: "as built (#108): C5 the two desktops' contents and order, C6 also C5's examples with the pattern text, C7 the colours and the forms of core elements, TC-1 the tests"
from: c54bc1d8c2cc
to: 1cbffa6bb465
---

## Clauses

@ C5 edit
~ Besides the screens of C4, the pack's full desktop (R-PACK-008.C10) MUST be the pattern `nls-desktop` — the whole display with its feedback [-line,-]{+line waiting (an empty echo, the view specification and the name register),+} one{+ file filling its single+} display area{+ with the bug at rest,+} and no command in progress — and its desktop with running applications MUST be `nls-running` — a collaborative session of [-split-]{+three+} display areas {+side by side (the file +}with the[- partner's-] bug and the [-video-]{+partner's+} [-inset;-]{+bug, a second view of the file under its own view specification, and the partner's television picture with `[TALK]` and `[QUIT]`) under the feedback line `SHARE SCREEN`;+} both name only [-`nls`.-]{+`nls`, and the gallery lists them before the screens of C4.+}
@ C6 edit
~ The `nls` pack's example-site page MUST show each example of C4 and {+C5, each mockup holding its pattern file's text unchanged, and +}no mockup drawing anything outside C1.
@ C7 insert after C6
+ The `nls` stylesheet MUST paint, in both appearances, only the colours of its period palette (C2), transparent, or the character colour, the field or black at less than full opacity (a lower brightness level), and MUST draw the core elements C1 names as: an icon as its text fallback (R-PACK-031.C9) in brackets, upper case (a rating's stars as asterisks, unbracketed, the unfilled ones dim); a picture as a dashed frame holding "picture:" and its name; an avatar as its initials in a square frame; a colour or a colour swatch as an outlined box; a chart's slices and areas as outlines over a fill at a low brightness level, its axes as lines; a switch as a square box marked "x" when on; a segmented control as words each after a square mark, the chosen one filled; a slider as a drawn line with an upright tick; a progress bar as an outlined box; a terminal without its window bar's coloured buttons; and a toast as a framed message centred on the screen.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,15 +3,28 @@
 title: NLS shows only the 1968 system
-verifies: [C1, C2, C3, C4, C5, C6]
+verifies: [C1, C2, C3, C4, C5, C6, C7]
 ---
 
-1. `python/tests/test_retro_packs.py` (`NlsPackTests`): the `nls` period block has a palette of field,
-   character and intensified colours per appearance, no icon mapped to a glyph, and `imagery`
-   `placeholder` (C2); every shared entry of `shared/patterns/index.json` omits `nls` (C3); the ten
-   `nls-` entries of C4 and C5 exist, name only `nls` and render without a diagnostic (C4, C5); every
-   element sample of `shared/reference/nls.json` renders without an `img`, a coloured swatch or a
-   gradient (C1).
-2. `typescript/tests/browser/period.spec.mjs` (R-PACK-031.TC-1) for `nls`: every example and sample paints
-   only palette colours (C1, C2); `typescript/tests/browser/gallery-examples.spec.mjs`: the `nls`
-   Examples tab lists exactly the `nls-` examples (C3, C4).
-3. The example-site build: `python/examples/site/docs/retro/nls.md` shows each example of C4 (C6).
+1. `python/tests/test_retro_packs.py` (`NlsPackTests`, expected values written by hand): `test_period` —
+   the `nls` period has the palette light `#1d201e`, `#d3d7cf`, `#eef1ea` and dark `#060706`, `#f1f4ee`,
+   `#ffffff`, no icon mapped (`icons` empty, no `glyphs`), `iconFallback` `"text"` and `imagery`
+   `placeholder` (C2); `test_tokens_are_one_colour_at_its_levels` — every colour token of the core
+   vocabulary is set by the pack, and every colour token is a palette colour, transparent, or the
+   character, intensified, field or black colour at less than full opacity, in both appearances (C1, C7);
+   `test_icons_are_bracketed_words` — an icon renders as `span.mkd-icon--text`, no SVG, and the stylesheet
+   brackets it (C1, C7); `test_shared_patterns_omit_nls` — every shared entry of
+   `shared/patterns/index.json` omits `nls` (C3); `test_examples` — the ten `nls-` entries of C4 and C5
+   exist in the order `nls-desktop`, `nls-running`, then C4's, name only `nls`, show their parts and
+   render without a diagnostic in both appearances (C4, C5); `test_samples_show_no_picture_swatch_or_gradient`
+   — every element sample of `shared/reference/nls.json` renders without an `img`, a gradient or an inline
+   colour, and every token an inline style names is a level of C7 (C1); `test_swatches_are_line_drawings`
+   — the stylesheet draws colours, swatches, pictures, chart bars, switches, sliders and progress bars
+   (C7); `test_example_site_page_shows_every_example` — `python/examples/site/docs/retro/nls.md` holds
+   each pattern file's text and imports no custom component (C6). `SystemExamplesTests` covers `nls`
+   (R-PACK-008.TC-2), and the `RetroPackChecks` mixin the samples and the `nls-screen` conformance case.
+2. `typescript/tests/browser/period.spec.mjs` (R-PACK-031.TC-1) for `nls`: every example and sample
+   paints only palette colours, light and dark, and draws the segmented control, toggle, search field and
+   toast as R-PACK-031.C5 says (C1, C2, C7); `typescript/tests/browser/gallery-examples.spec.mjs`
+   ("R-PACK-032 TC-1"): the `nls` Examples tab lists exactly the ten `nls-` examples, in index order, and
+   `source("calendar")` is `null` (C3, C4, C5).
+3. The example-site build (`ZensicalBuildTests`) renders the page of C6 without an error (C6).
 
--- a/prose.md
+++ b/prose.md
@@ -4,2 +4,9 @@
 "desktop" is the bare display and its "running applications" the shared-screen video session (C5).
+
+**As built.** The display had one character colour at a few brightness levels, so the pack's colours are
+the field, the character colour and its intensified level, and the character colour at a lower opacity
+for the dimmer levels (C7). Every icon falls back to its text, set in brackets like a command word
+(`[SETTINGS]`); a picture is a dashed frame holding its name; charts are outlines; a switch is a square
+box marked `x`. The example-site page holds the very text of the gallery patterns, so the page and the
+gallery cannot drift apart (C6).
 
```
