**Requirement.** Sun NeWS pack (F-3.C13, SRC-30).

**Rationale.** NeWS was Sun's window system programmed in PostScript, by James Gosling and David Rosenthal: first
released in October 1986, a year before X11. Its look is spare and its own: white windows with wide plain borders
and italic titles, a circular close control, centred serif menus with `=>` for a submenu and a hard grey shadow,
and a round clock with no window around it, because a NeWS canvas could have any shape. Version 1.1 is imitated, not
the later X11/NeWS server of OpenWindows, whose desktop is OPEN LOOK (SRC-30#version). The colours, borders and
sizes were read from the pixels of a capture of NeWS 1.1 on a Sun 3/60; the palette is that screen's colour map,
without the few greys it adds.

The manuals settle what the capture leaves open. The yellow disc of the fancy clock is a fixed mark at twelve, not a
second hand, and its hands are 35 and 20 of the clock's 100 units long (the source of `roundclock`); the items of the
toolkit are drawn from the manual's figures. The load average is empty in the capture, an idle machine, and so it is
in every example of the pack. A pull-right menu popped up where the mouse was; here it stands at a fixed place, 30 points back
from its parent's right edge.

**As built (#151).** Backgammon is Sun's `gammontool` (`newsdemos(6)`), whose own manual page, `gammontool(6)` of
SunOS 4.1.3 (`https://man.freebsd.org/cgi/man.cgi?query=gammontool&sektion=6&manpath=SunOS+4.1.3`), settles the game:
the two message lines tell whose turn it is and any error, the player's pieces run from the top right to the bottom
right, and scores are kept, so the numbers beside the names are the score and not pieces borne off (the capture has a 1
with all fifteen of its pieces on the board). The page places the dice on the player's half and the doubling cube on the bar, but
neither it nor the capture shows how they look; the examples therefore stand between two rolls, undoubled, with no
piece on the bar. The wording of the message between rolls is not documented either and follows the capture's. The session
in `news-terminal` uses only operators and methods the NeWS manual documents; `/reshape` counts from the lower left corner.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the reference capture and the manuals (SRC-30#refs)).

Built in two issues: #150 the pack and `news-desktop` (every clause but C10), #151 `news-running` and the
application mimics (C10). The examples' content (host names, sessions, scores) is invented in the period's manner,
and the scanned photograph in the reference is not reproduced.
