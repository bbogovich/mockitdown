---
id: R-PACK-031.CR-5
target: R-PACK-031
kind: correction
version: 0.25.8
date: 2026-12-14
issue: 162
summary: "as built (#162): the dither keeps the picture's tone, its levels evenly spaced or not, and draws a level unmixed"
from: 6fca46398a7b
to: 90eb2c7ef390
---

## Clauses

@ C12 replace
- The picture filter of C10 MUST dither each colour channel by the step between that channel's own levels, `1 / (n − 1)` of the full range for a channel of `n` levels, centred on the picture's value, so that a channel with few levels is mixed as fully as one with many; the levels, evenly spaced or not, each take an equal share of the channel's range, and a channel of one level shows that level.
+ The picture filter of C10 MUST keep the picture's tone in each colour channel, its levels evenly spaced or not: the channel's tone is first spread so that its `n` levels lie at the starts of `n` equal parts of the byte range, in a straight line between two levels; the 4 × 4 Bayer threshold, below one part's width (`floor(255 / n)` of 255), is added; and the level of the part the sum falls in is drawn. A flat tone between two levels is thus a mix of those two whose mean lies within a sixteenth of the gap between them plus 2 (of 255), within an eighth plus 2 for a channel of more than 16 levels; a tone that is itself a level is drawn as that level alone; a 1-bit dither spreads the picture's grey from black to white over its two levels; and a channel of one level shows that level.
@ C13 insert after C12
+ The picture filter of C10 MUST write the spread of C12 as a table of the coarsest of the byte spacings 255, 85, 51, 17, 15, 5, 3 and 1 that a browser's byte table, linear between its entries and truncated, reads back within 1 of the straight line at every byte and exactly at every level, and MUST write each value, a level or a table entry, as thousandths just above the byte it stands for (0 and 255 exactly), so that a byte table that truncates (Chromium) or rounds gives back that byte.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Period palette, icons and imagery
-verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11, C12]
+verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11, C12, C13]
 ---
@@ -18,3 +18,3 @@
    (`placeholder`), through a 1-bit filter with levels `0 1` (`dither-1bit`), through `win1`'s filter with
-   levels `0 0.3333 0.6667 1` in both appearances (`dither-palette`), through a filter that first takes the
+   levels `0 0.334 0.667 1` and the spread `0 0.753` in both appearances (`dither-palette`), through a filter that first takes the
    picture's grey for a palette of the four greys (`period-d`, `dither-palette`), or unchanged (`photo`), and the
@@ -23,9 +23,12 @@
    `period-win1-icons`, `period-win1-imagery` and `period-win1-controls` hold the markup both renderers
-   produce. What the filter adds to each channel, read from its markup (`DitherAmplitudeTests`, and the same in
-   the unit tests): for a palette of 2 red, 4 green and 3 blue levels the Bayer tile scaled by 1, 1/3 and 1/2
-   about its middle, with weight 1 and offset −1/2; for every shipped dithering pack, light and dark, `1 / (n − 1)`
-   per channel, its middle at 0, with the scaling only in `amiga`, `cde`, `gsos`, `news`, `riscos` and `win95`;
-   for the same number of levels in every channel, for greys and for `dither-1bit` the whole filter as it was with
-   one weight for all; for a channel of one level no scaling of its own (C12). It failed before #156 for those six
-   packs.
+   produce. The dither read back from its markup as Chromium draws it
+   (`DitherToneTests`, and the same in the unit tests): the spread table linear between its entries and truncated,
+   the tile's thresholds added, the discrete part and its level truncated. For every shipped dithering pack, light
+   and dark, every level is drawn unmixed and the mean of every tone's 16 pixels is within a sixteenth of the gap
+   between the two levels around it plus 2 for `win1`, `win95` and `news`, an eighth plus 2 for the others; for
+   `win95`'s reds 144 is half 128 and half 160 and 163 half 160 and half 166; for even levels the spread is two
+   entries; for a 1-bit dither the grey is spread from black to white over the two levels; a channel of one level
+   always shows it (C12); the table has 2 entries for even levels, 52 for 0, 128, 192, 255 and 256 for levels a few
+   bytes apart, and every byte written as a level reads back as itself, truncated or rounded (C13). It failed before
+   #162: the functions did not exist, and the old filter's means were off by up to 24 (`win1`) and 83 (`win95`).
 2. `typescript/tests/browser/period.spec.mjs`: for every pack declaring a period with a list palette, each
@@ -46 +49,6 @@
    of `news`'s reds and 31 % of `amiga`'s.
+5. The same browser test, in `win1` (even levels), `win95` (uneven) and `news` (nearly even): a picture of every
+   tone of each channel, 0 to 255, as 8 × 8 patches (the other channels 0), screenshot; every pixel is one of the
+   channel's levels, a tone that is a level is drawn as that level alone, and every patch's mean is within a
+   sixteenth of the gap between the two levels around its tone plus 2 (C12). It failed before #162 in all three: the
+   means were off by up to 24 of 255 in `win1`, 83 in `win95` and 21 in `news`.
--- a/prose.md
+++ b/prose.md
@@ -17,9 +17,20 @@
 
-**As built (#156).** Each channel is dithered by its own step (C12). Until then all three were dithered by the
+**As built (#156).** Each channel is dithered by its own step. Until then all three were dithered by the
 step of the channel with the most levels, so in `news` (5 red, 9 green and 5 blue levels) red and blue got half
 the pattern they needed and their gradients showed bands; `amiga`, `cde`, `gsos`, `riscos` and `win95` were
-affected too. The step treats a channel's levels as evenly spaced: where they are not (`win95`'s 0, 128, 160, 166,
-192, 255), the mix is even but the tone is not exact. Each channel is reduced by itself, so a picture can show a
-mix of channel levels that is not itself one of the palette's colours, unless the palette holds every
-combination, as `news`'s does.
+affected too. Each channel is reduced by itself, so a picture can show a mix of channel levels that is not itself
+one of the palette's colours, unless the palette holds every combination, as `news`'s does.
+
+**As built (#162).** The dither keeps the picture's tone (C12). Until then the step between `n` levels,
+`1 / (n − 1)`, was added to a range split into `n` equal parts, and uneven levels were treated as even, so the mean
+of a flat area was off by up to 24 of 255 in `win1` and 83 in `win95`'s green, and a tone between `win95`'s 166
+and 192 could be drawn with 128. Now each channel's tone is spread first, so that its levels lie at the starts of
+equal parts, in a straight line between two levels: 144 in `win95`'s reds is half 128 and half 160, 163 half 160
+and half 166. The spread is a table of the tone (C13): two entries for evenly spaced levels (`win1`), 16 for
+levels on multiples of 17 (`gsos`, `riscos`), and one per byte where a level lies between two unequal gaps off any
+coarser grid (`win95`, `cde`), which makes those packs' filters about 3 KB longer. The levels themselves were
+written to four decimals and truncated by Chromium, so `win95`'s silver `#c0c0c0` came out as `#bfbfbf`; they are
+now written to read back exactly. The 4 × 4 tile has 16 thresholds, so a mix is one of 17 proportions and the
+mean lies within half a sixteenth of the gap; where a channel has more than 16 levels (`cde`) a part is narrower
+than 16 bytes and the proportions coarser.
 
```
