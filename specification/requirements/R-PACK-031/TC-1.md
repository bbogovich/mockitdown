---
id: TC-1
title: Period palette, icons and imagery
verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11, C12]
---

Automated, written by the issue that builds the mechanism (#106) and grown by each pack issue:

1. `python/tests/test_period.py`: every operating-system pack of C1 that is shipped and whose own issue
   has declared it (`PENDING` lists the rest) declares `period` with a well-formed `palette`, `icons`
   whose values are among the pack's `glyphs`, `iconFallback` and `imagery`; every declared period is
   well-formed; the modern packs declare none (C1). Three packs written in the test, one per kind of
   rule, and `win1`: `Label("Find", systemImage: "magnifyingglass")` in a pack whose `period.icons` maps
   `magnifyingglass` renders the pack's glyph (`data-icon="period-a:lens"`), in a pack that does not map
   it renders the fallback glyph, and with `"text"` renders the word "Find" and no glyph;
   `Image(systemName: "gear")` alone renders the text "Settings"; an icon-only Button renders its label
   as text (C2, C8, C9). A picture renders as a `span.mkd-picture` and an avatar picture as its initials
   (`placeholder`), through a 1-bit filter with levels `0 1` (`dither-1bit`), through `win1`'s filter with
   levels `0 0.3333 0.6667 1` in both appearances (`dither-palette`), through a filter that first takes the
   picture's grey for a palette of the four greys (`period-d`, `dither-palette`), or unchanged (`photo`), and the
   pack token `--mkd-imagery` names the filter (C3, C10, C11). The same assertions in
   `typescript/tests/unit/period.test.ts`, with the same expected values; the conformance cases
   `period-win1-icons`, `period-win1-imagery` and `period-win1-controls` hold the markup both renderers
   produce. What the filter adds to each channel, read from its markup (`DitherAmplitudeTests`, and the same in
   the unit tests): for a palette of 2 red, 4 green and 3 blue levels the Bayer tile scaled by 1, 1/3 and 1/2
   about its middle, with weight 1 and offset −1/2; for every shipped dithering pack, light and dark, `1 / (n − 1)`
   per channel, its middle at 0, with the scaling only in `amiga`, `cde`, `gsos`, `news`, `riscos` and `win95`;
   for the same number of levels in every channel, for greys and for `dither-1bit` the whole filter as it was with
   one weight for all; for a channel of one level no scaling of its own (C12). It failed before #156 for those six
   packs.
2. `typescript/tests/browser/period.spec.mjs`: for every pack declaring a period with a list palette, each
   example its Examples tab shows and every element sample, rendered light and dark: every computed
   `color` (of an element holding text), `background-color`, gradient stop, `border-*-color`,
   `outline-color`, box-shadow colour and SVG `fill`/`stroke` of a visible element or its `::before` and
   `::after`, with alpha 1, is in the palette unless the element is drawn through the picture filter
   (C4); no rendered icon is a glyph of the shared icon set (C2); no `img` is unfiltered unless `imagery`
   is `photo` (C3). It failed before #106 for the shared patterns in `win1`.
3. The same browser test: in every period pack, a `Picker(.segmented)`, a `Toggle`, a `SearchField` and a
   `Toast` render as C5 says: the options' track transparent with no radius and a square, bordered mark
   before each option; the toggle's track square and bordered, its knob not shown; the search field's
   icon not shown, with neither a glyph nor text; the toast with no shadow, a border on every side and
   its centre within 2 points of the screen's (C5).
4. The same browser test, in `news` (5, 9, 5 levels), `amiga` (2, 4, 3) and `win1` (4, 4, 4): a picture of flat
   patches, 64 values of each channel, screenshot; the pixels show exactly the channel's levels, and in every
   channel more than three quarters of the values are drawn as a mix of two levels (C12). Before #156 it was 45 %
   of `news`'s reds and 31 % of `amiga`'s.
