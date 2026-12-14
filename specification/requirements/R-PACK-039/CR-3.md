---
id: R-PACK-039.CR-3
target: R-PACK-039
kind: correction
version: 0.23.23
date: 2026-12-14
issue: 151
summary: "as built (#151): psterm's text black and from the edge, 80 by 34; the numbers on the Backgammon board are the score, over it two message lines; news-backgammon between two rolls, both positions legal; news-terminal's window as its program makes it"
from: caf23cf31b9a
to: f63f686b7189
---

## Clauses

@ C8 edit
~ The pack MUST define at least `NewsDesktop`, `LiteWindow`, `ScrollWindow`, `LiteIcon`, `LiteMenu`, `MenuItem`, `RootMenu`, `Terminal` (psterm: a LiteWindow titled "sun terminal emulator" by default, its text {+black +}in the fixed-width [-font,-]{+font from the left edge of the client area, 80 characters by 34 lines at 592 × 547 points,+} the cursor a black block), `Console` (a ScrollWindow titled "Console"), `RoundClock` (the fancy clock: a round white face in a wide `clock-rim` ring directly on the desktop, with no window, two broad pointed `clock-hand` hands set by `hour:` and `minute:`, and a fixed `clock-mark` disc on the rim at twelve; `variant: .plain` the plain clock with twelve ticks and thin hands), `LoadAverage` (a LiteWindow with the load as a graph over its middle rule), `LiteButton` (a capsule in a 1-point black outline), `Backgammon` (its panel of buttons and [-messages-]{+two message lines+} over the [-board),-]{+board, whose left edge names each player with the score),+} `ColorCube` (32 hues across, 10 saturations down, as the 225 colours show them) and `ItemPanel` (the toolkit's items, their labels bold: `LiteButton`; `CycleItem`, a square check box whose check stands out of it; `ArrayItem`, choices in one frame with the chosen one white on black; `SliderItem`, a thin line with the value over a mark that hangs from it; `TextItem`, the text on a rule; `MessageItem`), and the modifiers `.highlighted()`, `.submenu()` and `.closed()`, and MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job.
@ C10 edit
~ The gallery MUST show, after `news-desktop`, `news-running` (a terminal with a session in front of Backgammon, with the Color Cube, the Console, the load average and the clock) and the application mimics `news-backgammon` (Sun's Backgammon during a game, its [-eight or more-]{+nine+} buttons, [-messages,-]{+the player's colour and the line telling whose turn it is over the+} 24 points, {+the empty +}bar and [-pieces)-]{+the 15 pieces of each side, between two rolls)+} and `news-terminal` (a shell session in psterm showing the program and output of a short PostScript `psh` session, in front of the window that session [-made)-]{+made, which has the title, place and size the program gives it and shows what it draws)+} (SRC-30#refs);{+ both positions on the board MUST be reachable by legal moves;+} in each, every window lies inside the screen, the window in use is drawn last, and colours come from the pack's tokens; the example site's NeWS page MUST show `news-desktop` and `news-running`.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The news pack's running applications and mimics, automated
-verifies: [C10, C11]
+verifies: [C8, C10, C11]
 ---
@@ -10,3 +10,7 @@
    name, each with `packs: ["news"]`, device `desktop`, chrome `none` and its title, holding the parts C10 names,
-   rendering light and dark without a diagnostic and writing no colour; the example site's page for the pack holds
+   rendering light and dark without a diagnostic and writing no colour but a circle's stroke in the text's; the two
+   Backgammon boards are those that listed rolls and moves, each checked against the dice and the other side's points,
+   give from the starting position; the `psh` session is balanced, prints what its operators give, and the title, place,
+   size and circles of its window are the program's; the sizes `df` prints add up; the board's doc speaks of the score; the
+   example site's page for the pack holds
    the bodies of the desktop and the running example; `SystemExamplesTests` lists `news` in its built and running
@@ -15,5 +19,7 @@
    1152 × 900 screen and paints only the palette; `news-running` shows the terminal overlapping Backgammon and drawn
-   after it, with the Color Cube, the Console, the load average and the clock; `news-backgammon` shows at least eight
-   capsule buttons, 24 points, the bar and the pieces of both sides, at most 15 each; `news-terminal` shows the `psh`
-   session in the fixed-width font in front of the window it made; in each, every window lies inside the screen and
+   after it, with the Color Cube, the Console, the load average and the clock, each where the capture has it; it and
+   `news-backgammon` show nine capsule buttons in two rows, the message under them inside the 93-point panel, 24 points,
+   the bar and 15 pieces a side; a terminal holds 80 characters of 7 points a line, black, from its left edge; `news-terminal` shows the `psh`
+   session in the fixed-width font in front of the window it made, whose twelve circles lie inside it and pass through its
+   middle; in each, every window lies inside the screen and
    the window in use is drawn last; every icon is a pack glyph or its words (C10, C11).
--- a/prose.md
+++ b/prose.md
@@ -13,4 +13,13 @@
 toolkit are drawn from the manual's figures. The load average is empty in the capture, an idle machine, and so it is
-in `news-desktop`. A pull-right menu popped up where the mouse was; here it stands at a fixed place, 30 points back
+in every example of the pack. A pull-right menu popped up where the mouse was; here it stands at a fixed place, 30 points back
 from its parent's right edge.
+
+**As built (#151).** Backgammon is Sun's `gammontool` (`newsdemos(6)`), whose own manual page, `gammontool(6)` of
+SunOS 4.1.3 (`https://man.freebsd.org/cgi/man.cgi?query=gammontool&sektion=6&manpath=SunOS+4.1.3`), settles the game:
+the two message lines tell whose turn it is and any error, the player's pieces run from the top right to the bottom
+right, and scores are kept, so the numbers beside the names are the score and not pieces borne off (the capture has a 1
+with all fifteen of its pieces on the board). The page places the dice on the player's half and the doubling cube on the bar, but
+neither it nor the capture shows how they look; the examples therefore stand between two rolls, undoubled, with no
+piece on the bar. The wording of the message between rolls is not documented either and follows the capture's. The session
+in `news-terminal` uses only operators and methods the NeWS manual documents; `/reshape` counts from the lower left corner.
 
```
