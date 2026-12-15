**Requirement.** An operating-system pack shows shared examples as its system would have: the pack
declares its period once — palette, icons, how pictures look (C1) — and the renderer applies it to every
mockup in the pack (C2, C3); the pack's stylesheet paints only period colours (C4) and draws controls the
system lacked as its nearest control (C5). A shared pattern that cannot be made faithful this way gets a
per-pack variant or is not offered for the pack (C6). The pack's own examples are faithful by
construction (C7).

**As built (#106).** A pack draws its own icons from `glyphs` (C8); `win1`'s are 16 × 16 pixel drawings
(the message-box hand, exclamation, question and asterisk, Calendar, Clock, Calculator, Paint and its
tools). A core icon its `period.icons` does not map becomes text (C9): beside a label it is left out — the
label already names it — and alone it reads as a word or a character (`Settings`, `►`, `+`), from the
`text` map of `shared/icons/icons.json`. Pictures keep their `<img>` and are dithered by an SVG filter the
figure carries (C10), the same markup in both renderers; the filter's levels come from the palette, so
`win1` reduces a photograph to the EGA levels, a 1-bit pack to its two colours and `nextstep`, whose
palette is grey only, to the grey of each pixel in its four greys. The gallery and the
index tests read `variants` and `omit` through one pure module, `typescript/pages/patterns.js` (C6).

**As built (#156).** Each channel is dithered by its own step. Until then all three were dithered by the
step of the channel with the most levels, so in `news` (5 red, 9 green and 5 blue levels) red and blue got half
the pattern they needed and their gradients showed bands; `amiga`, `cde`, `gsos`, `riscos` and `win95` were
affected too. Each channel is reduced by itself, so a picture can show a mix of channel levels that is not itself
one of the palette's colours, unless the palette holds every combination, as `news`'s does.

**As built (#162).** The dither keeps the picture's tone (C12). Until then the step between `n` levels,
`1 / (n − 1)`, was added to a range split into `n` equal parts, and uneven levels were treated as even, so the mean
of a flat area was off by up to 24 of 255 in `win1` and 83 in `win95`'s green, and a tone between `win95`'s 166
and 192 could be drawn with 128. Now each channel's tone is spread first, so that its levels lie at the starts of
equal parts, in a straight line between two levels: 144 in `win95`'s reds is half 128 and half 160, 163 half 160
and half 166. The spread is a table of the tone (C13): two entries for evenly spaced levels (`win1`), 16 for
levels on multiples of 17 (`gsos`, `riscos`), and one per byte where a level lies between two unequal gaps off any
coarser grid (`win95`, `cde`), which makes those packs' filters about 3 KB longer. The levels themselves were
written to four decimals and truncated by Chromium, so `win95`'s silver `#c0c0c0` came out as `#bfbfbf`; they are
now written to read back exactly. The 4 × 4 tile has 16 thresholds, so a mix is one of 17 proportions and the
mean lies within half a sixteenth of the gap; where a channel has more than 16 levels (`cde`) a part is narrower
than 16 bytes and the proportions coarser.

**Rationale.** SRC-23 asks that calendars, chats and the other shared examples be "degraded" to the
system, and that all examples be faithful to the original. ADR-25 chose pack-level period rules over a
copy of every pattern per pack. The modern systems need no degrading.

**Verification.** TC-1 checks palette and icons in a browser for every example a period pack shows;
TC-2 the index keys; TC-M1 is the side-by-side look.
