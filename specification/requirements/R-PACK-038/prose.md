**Requirement.** Visi On pack (F-3.C13, SRC-29).

**Rationale.** Visi On was the first GUI for the IBM PC, shown in 1982 and released at the end of 1983 just before
the Macintosh. Its look is its own: a striped desktop, a global command line along the bottom instead of menus,
windows whose interiors are black with white text under white title bars and command lines, the VisiCorp V on
every application's window, and closed windows kept as boxes in the upper right. The CGA's 640 × 200 screen is shown 640 ×
400, each pixel two points tall, as the GUI Gallery shows it (SRC-29#versions). The V is VisiCorp's logo and is
drawn from SVG with a trademark notice (ADR-16 as revised); no source was found for
the holder of the marks after VisiCorp, which merged with Paladin Software in 1985, so the notice says so.

**As built (#148).** The GUI Gallery's pictures decided where the first reading differed from them. A vertical rule
is two pixels wide, so rules are equally thick both ways. The V belongs to applications only: Services, Archives,
Help and windows the user has named carry none. A closed window is one line; what looked like a kind below the name
is a second closed window. The prompt and command lines are black on white like the title bar, and Word's status
fields the reverse, white on black. The global commands follow one another four characters apart from the left edge.
A chosen Calc cell inverts its headings too. The V is one shape at every size; the small V of the pictures has
gaps in its strokes from the CGA's coarse pixels, which are not imitated.

**As built (#149).** Archives is nearly as wide as the screen, as the GUI Gallery's picture has it, so that all its
commands can be read; the Services window behind it is the one cut off. Cutting at a window's edge stays. Visi On Graph
marked a line's points with symbols: the pictures show the cross and the star of two series, and the third's slanted
cross (and those after it) are made up in the same manner. Word wraps at the ruler's `R`, not at the window's right
margin. Calc's layout follows the brochure of Visi On Calc, with the commands of `Enter`; no picture shows a formula on the
entry line, so its form, `Value:   D3+D4+D5`, is a reading.

**Verification.** TC-1 (automated: the pack, its desktop and conformance), TC-2 (automated: the running
applications and mimics), TC-M1 (visual comparison with the GUI Gallery's Visi On pages (SRC-29#refs)).

Built in two issues: #148 the pack and `visi-on-desktop` (every clause but C9), #149 `visi-on-running`
and the application mimics (C9). The examples' content (file names, documents, figures) is invented in the
period's manner.
