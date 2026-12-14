**Requirement.** PERQ pack (F-3.C13, SRC-29).

**Rationale.** The PERQ (1980) was the first commercial graphical workstation, loosely after the Alto. POS F.1 is
chosen because the GUI Gallery shows it under PERQemu, so the pack can be compared with real screens; Accent
with the Sapphire window manager was richer but has no reference to compare against (SRC-29#versions). POS is
single-tasking and text based on a bitmapped screen: the pack's desktop is its command screen with the pop-up
menu, its running application DP, the Drawing Package, the one POS program with overlapping, resizable windows.

**As built (#146).** The pictures of PERQemu decided where the first reading differed from them. The face is named
`Fix13`, 9 × 13 pixels, as the Font Editor's panels give its width and height. A DP window is bordered by a band of the
50 % pattern with boxes in three corners, not by a black line, while every other POS program draws a black title band
over a hairline frame, so the pack has both `PerqWindow` and `PosWindow`. The confirmation is one of the Font
Editor's panels, CONFIRM over YES and NO, always on its screen. The buttons' legend has no frame. No picture shows
a check mark, so none is drawn, and none shows a selection in Pepper: it is inverted as DP, the Font Editor and the
directory tree invert theirs. The marks' holder is named after the machine's makers; no page stating the
trademark was found.

**As built (#147).** The pictures corrected C9 too: in DP's picture the window behind, not the one in front, is the
magnified one (the gallery's "top one" is the upper one on the screen), `CONFIRM` is a panel that is always there, not a
box over the letter, and the font's characters are a table, not a row. DP's crossings and corners have a white point
because it draws by inverting, and so does the pack. PERQemu garbles curves, so gates and the rings of inverted pins are
drawn as their whole shapes, and the strip of labels above the font, unreadable in the picture, is read as characters
with their octal codes; both are assumptions, like the inverted selection in Pepper.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's PERQ and PERQemu (POS F.1) pages (SRC-29#refs)).

Built in two issues: #146 the pack and `perq-desktop` (every clause but C9), #147 `perq-running`
and the application mimics (C9). The examples' content (file names, documents, figures) is invented in the
period's manner.
