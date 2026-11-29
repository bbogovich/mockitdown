**Requirement.** GEOS pack (F-3.C13, SRC-18#refs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.


**As built (#68).** The pack draws the C64's 320 × 200 high-resolution screen with each pixel two points
square, so every rule is two points thick and the icons — 24 × 21 bitmaps written as the pack's glyphs
(`disk`, `printer`, `wastebasket`, `geowrite`, `geopaint`, `desktop`, `geos-boot`, `document`, `picture`,
`preferences`, `calculator`, `notepad`, the geoPaint tools and patterns, the arrows, `check` and
`commodore-logo`; their white parts the class `geos-w`) — stand 48 points wide. The screen is black on white,
the deskTop a checkerboard of one C64 pixel, and the C64's light blue border is a 20-point outline outside the
screen, kept light blue in dark, where the screen is inverted. An unpositioned `MenuBar`, `Clock`, `Notepad`,
`DriveIcon` (up to three) and `BorderArea` fall into their places on the `DeskTop`; a running application is an
`AppScreen`, white, with its `MenuBar` at the top left and its `DocumentTitle` at the top right. `IconButton`
keeps the base pack's first argument, the icon, so shared examples' picture buttons find the pack's glyphs (or
their words); GEOS's labelled icons take `label:`. The pack's examples are the deskTop (`geos-desktop`, also
the conformance case `geos-screen`), geoWrite with the Calculator desk accessory over it (`geos-running`: GEOS
ran one application at a time, with desk accessories over it) and geoPaint (`geos-paint`). The GEOS info box
(`GeosInfo`) and the GEOS system file's icon show the Commodore logo, drawn in the pack's own glyph, so the pack
carries a trademark notice. The shared examples needed no variant and no omission: the period rules reduce them
to black and white, the pack's icons and its controls, and pictures are dithered to black and white.
