**Requirement.** BeOS pack (F-3.C13, SRC-18#refs). As built (#70): the 1024 × 768 screen in 32-bit colour with
the blue desktop, the Deskbar at the top right with the real BeOS logo (Be on blue, OS on red) on its Be menu and
the tray with the clock below it, as the R5 Deskbar shows them; windows with the yellow tab of the focus; the
Tracker's list and icon views; the Interface Kit's controls; three examples (the desktop, NetPositive and
StyledEdit with the Be menu open, MediaPlayer with Pulse).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
