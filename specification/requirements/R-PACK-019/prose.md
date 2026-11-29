**Requirement.** Amiga Workbench pack (F-3.C10, SRC-18#packs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

**As built (#66).** The pack is drawn without a stylesheet partial: no rule of it repeats another pack's. The menu strip is the top band of its box, so `.padding(.bottom, …)` under a `MenuStrip` leaves room for an open menu. The Amiga-key glyph is a neutral outlined "A" drawn in CSS, not a logo (ADR-16.D1). The blue of the screen title bar's text is the one place text is neither white nor black, as on the real screen.

**As built (#104).** The gallery example of C9 is now `amiga-desktop` (it was `amiga-workbench-screen`, which held the AmigaShell and the Clock); those run in `amiga-running`, beside the two mimics of C11. The conformance case `amiga-screen` follows the renamed pattern. The paint mimic keeps the four Workbench pens rather than a picture palette of its own, and its tools are drawn as characters in boolean gadgets; the real Amiga key, the period rules and the full faithfulness pass are #115's.

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
