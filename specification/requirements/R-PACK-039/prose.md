**Requirement.** Sun NeWS pack (F-3.C13, SRC-30).

**Rationale.** NeWS was Sun's window system programmed in PostScript, by James Gosling and David Rosenthal: first
released in October 1986, a year before X11. Its look is spare and its own: white windows with wide plain borders
and italic titles, a circular close control, centred serif menus with `=>` for a submenu and a hard grey shadow,
and a round clock with no window around it, because a NeWS canvas could have any shape. Version 1.1 is imitated, not
the later X11/NeWS server of OpenWindows, whose desktop is OPEN LOOK (SRC-30#version). The colours, borders and
sizes were read from the pixels of a capture of NeWS 1.1 on a Sun 3/60; the palette is that screen's colour map,
without the few greys it adds.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the reference capture and the manuals (SRC-30#refs)).

Built in two issues: #150 the pack and `news-desktop` (every clause but C10), #151 `news-running` and the
application mimics (C10). The examples' content (host names, sessions, scores) is invented in the period's manner,
and the scanned photograph in the reference is not reproduced.
