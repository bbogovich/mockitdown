**Requirement.** Amiga Workbench pack (F-3.C10, SRC-18#packs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

**As built (#66).** The pack is drawn without a stylesheet partial: no rule of it repeats another pack's. The menu strip is the top band of its box, so `.padding(.bottom, …)` under a `MenuStrip` leaves room for an open menu. The Amiga-key glyph is a neutral outlined "A" drawn in CSS, not a logo (ADR-16.D1). The blue of the screen title bar's text is the one place text is neither white nor black, as on the real screen.

**As built (#104).** The gallery example of C9 is now `amiga-desktop` (it was `amiga-workbench-screen`, which held the AmigaShell and the Clock); those run in `amiga-running`, beside the two mimics of C11. The conformance case `amiga-screen` follows the renamed pattern. The paint mimic keeps the four Workbench pens rather than a picture palette of its own, and its tools are drawn as characters in boolean gadgets; the real Amiga key, the period rules and the full faithfulness pass are #115's.

**As built (#115).** Compared with the Workbench 1.3 and 1.0 screenshots on toastytech's Workbench 1.x pages: menus are blue on white and Intuition complements the highlighted item and the open menu's title (orange on black), which replaces the orange highlight of #66; the active window's title and the drag bar's two lines are blue on white, an inactive window's white on blue. The Amiga key is drawn from SVG in the stylesheet, the right Amiga key's outlined, slanted A in its key; the pack's notice still names the Amiga marks. The icons are the pack's own 16 × 16 glyphs in the four pens, drawn for the pack after the Workbench's style (a 3.5-inch disk, the RAM disk's chip, a drawer, a window for a tool, a page for a project, the Trashcan, and the Clock, Notepad, Calculator, Shell, Preferences and printer tools), not copies of the Workbench's bitmaps. The period palette adds the alert's red to the four pens, since the Guru Meditation is drawn on its own screen. The paint mimic keeps the four pens: Deluxe Paint also ran on a four-colour high-resolution screen, and a palette of its own per example would break the one palette a pack declares (R-PACK-031.C1, C4). A selected icon is still complemented by a CSS filter, which only approximates the swap of the pens.

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
