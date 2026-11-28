**Requirement.** Windows 1.0 as it looked out of the box on an EGA screen: yellow menu bars, blue
captions, red scroll bars, a blue and cyan desktop and a cyan icon area (F-3.C11). The colours are read from
the developer's screenshot, SRC-18#image1; the monochrome look stays as the dark appearance.

**As built (#64).** The colours are tokens of the pack: besides the existing `menu-bg`, `caption-bg`,
`scroll-bg` and the others, `caption-title-bg` (the black title field), `caption-dot-dark` and
`caption-dot-light` (the active caption's dots, drawn as a 2 × 2 px tile of two conic gradients),
`menu-popup-bg` (an open menu's white box), `workspace` (the blue behind Cardfile's `CardStack`), and the
pairs `desktop` / `desktop-dither` and `icon-area` / `icon-area-dither` (each a one-pixel checkerboard, a
`repeating-conic-gradient` tiled at 2 × 2 px). In the dark appearance the dither colours equal their
partners, so the checkerboards and the dots vanish into the monochrome screen. The gallery example
`win1-calendar-cardfile` is also the conformance case `win1-screen`; `gen_conformance.py` turns such a
pattern into a `<pack>-screen` case through its `SCREEN_PATTERNS` table.

**Verification.** TC-1 (automated, including the colours of C3 and C4 as computed styles), TC-M1
(side by side with the screenshot).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
