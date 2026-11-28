---
id: TC-1
title: NLS shows only the 1968 system
verifies: [C1, C2, C3, C4, C5, C6, C7]
---

1. `python/tests/test_retro_packs.py` (`NlsPackTests`, expected values written by hand): `test_period` —
   the `nls` period has the palette light `#1d201e`, `#d3d7cf`, `#eef1ea` and dark `#060706`, `#f1f4ee`,
   `#ffffff`, no icon mapped (`icons` empty, no `glyphs`), `iconFallback` `"text"` and `imagery`
   `placeholder` (C2); `test_tokens_are_one_colour_at_its_levels` — every colour token of the core
   vocabulary is set by the pack, and every colour token is a palette colour, transparent, or the
   character, intensified, field or black colour at less than full opacity, in both appearances (C1, C7);
   `test_icons_are_bracketed_words` — an icon renders as `span.mkd-icon--text`, no SVG, and the stylesheet
   brackets it (C1, C7); `test_shared_patterns_omit_nls` — every shared entry of
   `shared/patterns/index.json` omits `nls` (C3); `test_examples` — the ten `nls-` entries of C4 and C5
   exist in the order `nls-desktop`, `nls-running`, then C4's, name only `nls`, show their parts and
   render without a diagnostic in both appearances (C4, C5); `test_samples_show_no_picture_swatch_or_gradient`
   — every element sample of `shared/reference/nls.json` renders without an `img`, a gradient or an inline
   colour, and every token an inline style names is a level of C7 (C1); `test_swatches_are_line_drawings`
   — the stylesheet draws colours, swatches, pictures, chart bars, switches, sliders and progress bars
   (C7); `test_example_site_page_shows_every_example` — `python/examples/site/docs/retro/nls.md` holds
   each pattern file's text and imports no custom component (C6). `SystemExamplesTests` covers `nls`
   (R-PACK-008.TC-2), and the `RetroPackChecks` mixin the samples and the `nls-screen` conformance case.
2. `typescript/tests/browser/period.spec.mjs` (R-PACK-031.TC-1) for `nls`: every example and sample
   paints only palette colours, light and dark, and draws the segmented control, toggle, search field and
   toast as R-PACK-031.C5 says (C1, C2, C7); `typescript/tests/browser/gallery-examples.spec.mjs`
   ("R-PACK-032 TC-1"): the `nls` Examples tab lists exactly the ten `nls-` examples, in index order, and
   `source("calendar")` is `null` (C3, C4, C5).
3. The example-site build (`ZensicalBuildTests`) renders the page of C6 without an error (C6).

Manual: compare `nls-desktop`, `nls-running` and `nls-route-map` with stills of the 1968 demonstration
(Doug Engelbart Institute, "The Mother of All Demos") (C1, C5).
