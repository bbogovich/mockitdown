---
id: TC-1
title: Period palette, icons and imagery
verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11, C12, C13]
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
   levels `0 0.334 0.667 1` and the spread `0 0.753` in both appearances (`dither-palette`), through a filter that first takes the
   picture's grey for a palette of the four greys (`period-d`, `dither-palette`), or unchanged (`photo`), and the
   pack token `--mkd-imagery` names the filter (C3, C10, C11). The same assertions in
   `typescript/tests/unit/period.test.ts`, with the same expected values; the conformance cases
   `period-win1-icons`, `period-win1-imagery` and `period-win1-controls` hold the markup both renderers
   produce. The dither read back from its markup as Chromium draws it
   (`DitherToneTests`, and the same in the unit tests): the spread table linear between its entries and truncated,
   the tile's thresholds added, the discrete part and its level truncated. For every shipped dithering pack, light
   and dark, every level is drawn unmixed and the mean of every tone's 16 pixels is within a sixteenth of the gap
   between the two levels around it plus 2 for `win1`, `win95` and `news`, an eighth plus 2 for the others; for
   `win95`'s reds 144 is half 128 and half 160 and 163 half 160 and half 166; for even levels the spread is two
   entries; for a 1-bit dither the grey is spread from black to white over the two levels; a channel of one level
   always shows it (C12); the table has 2 entries for even levels, 52 for 0, 128, 192, 255 and 256 for levels a few
   bytes apart, and every byte written as a level reads back as itself, truncated or rounded (C13). It failed before
   #162: the functions did not exist, and the old filter's means were off by up to 24 (`win1`) and 83 (`win95`).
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
5. The same browser test, in `win1` (even levels), `win95` (uneven) and `news` (nearly even): a picture of every
   tone of each channel, 0 to 255, as 8 × 8 patches (the other channels 0), screenshot; every pixel is one of the
   channel's levels, a tone that is a level is drawn as that level alone, and every patch's mean is within a
   sixteenth of the gap between the two levels around its tone plus 2 (C12). It failed before #162 in all three: the
   means were off by up to 24 of 255 in `win1`, 83 in `win95` and 21 in `news`.
