---
id: R-PACK-031.CR-3
target: R-PACK-031
kind: correction
version: 0.24.5
date: 2026-12-14
issue: 156
summary: "as built (#156): each colour channel of a picture is dithered by the step between its own levels"
from: 823d6288f8ff
to: 6d6e52bcec93
---

## Clauses

@ C12 insert after C11
+ The picture filter of C10 MUST dither each colour channel by the step between that channel's own levels, `1 / (n − 1)` of the full range for a channel of `n` levels, centred on the picture's value, so that a channel with few levels is mixed as fully as one with many; the levels, evenly spaced or not, each take an equal share of the channel's range, and a channel of one level shows that level.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Period palette, icons and imagery
-verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11]
+verifies: [C1, C2, C3, C4, C5, C8, C9, C10, C11, C12]
 ---
@@ -23,3 +23,9 @@
    `period-win1-icons`, `period-win1-imagery` and `period-win1-controls` hold the markup both renderers
-   produce.
+   produce. What the filter adds to each channel, read from its markup (`DitherAmplitudeTests`, and the same in
+   the unit tests): for a palette of 2 red, 4 green and 3 blue levels the Bayer tile scaled by 1, 1/3 and 1/2
+   about its middle, with weight 1 and offset −1/2; for every shipped dithering pack, light and dark, `1 / (n − 1)`
+   per channel, its middle at 0, with the scaling only in `amiga`, `cde`, `gsos`, `news`, `riscos` and `win95`;
+   for the same number of levels in every channel, for greys and for `dither-1bit` the whole filter as it was with
+   one weight for all; for a channel of one level no scaling of its own (C12). It failed before #156 for those six
+   packs.
 2. `typescript/tests/browser/period.spec.mjs`: for every pack declaring a period with a list palette, each
@@ -36 +42,5 @@
    its centre within 2 points of the screen's (C5).
+4. The same browser test, in `news` (5, 9, 5 levels), `amiga` (2, 4, 3) and `win1` (4, 4, 4): a picture of flat
+   patches, 64 values of each channel, screenshot; the pixels show exactly the channel's levels, and in every
+   channel more than three quarters of the values are drawn as a mix of two levels (C12). Before #156 it was 45 %
+   of `news`'s reds and 31 % of `amiga`'s.
--- a/prose.md
+++ b/prose.md
@@ -17,2 +17,10 @@
 
+**As built (#156).** Each channel is dithered by its own step (C12). Until then all three were dithered by the
+step of the channel with the most levels, so in `news` (5 red, 9 green and 5 blue levels) red and blue got half
+the pattern they needed and their gradients showed bands; `amiga`, `cde`, `gsos`, `riscos` and `win95` were
+affected too. The step treats a channel's levels as evenly spaced: where they are not (`win95`'s 0, 128, 160, 166,
+192, 255), the mix is even but the tone is not exact. Each channel is reduced by itself, so a picture can show a
+mix of channel levels that is not itself one of the palette's colours, unless the palette holds every
+combination, as `news`'s does.
+
 **Rationale.** SRC-23 asks that calendars, chats and the other shared examples be "degraded" to the
```
