**Requirement.** Atari ST GEM pack (F-3.C13, SRC-18#refs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.


**As built (#67).** The pack draws the ST's medium-resolution screen point for point: one pixel is one
point wide and two tall, so horizontal rules are 2px and vertical rules 1px, and the icons — 32 × 32 pixel
bitmaps written as the pack's glyphs (`drive`, `trash`, `folder`, `program`, `document`, `exclamation`,
`question`, `stop`, `check` and `atari-logo`, their white parts the class `gem-w`) — stand 64 points tall.
A drive is a file drawer with its letter (the `DriveIcon`'s first argument, `kind`) on the drawer. The light
tokens name only the four colours and the dark ones only black and white: the dark desktop is the `desktop`
/ `desktop-dither` pair drawn as a one-pixel checkerboard. Scroll arrows and the full box are small SVG
drawings in the stylesheet; the mover, the slider wells and the grey dither of disabled items are
`repeating-conic-gradient` tiles of 2 × 4 px. The pack's examples are the desktop (`gem-desktop`, also the
conformance case `gem-screen`), the desktop with an application running (`gem-running`, a word processor
in the style of 1st Word Plus with the Control Panel accessory over it: TOS ran one application at a time,
with desk accessories over it) and a BASIC editor in the style of GFA BASIC 3 (`gem-basic`). The Desk
menu's Desktop Info box (`DesktopInfo`) shows the Atari logo, drawn in the pack's own glyph, so the pack
carries a trademark notice. The shared examples needed no variant and no omission: the period rules reduce
them to the four colours, the pack's icons and its controls, and pictures are dithered to black and white.
