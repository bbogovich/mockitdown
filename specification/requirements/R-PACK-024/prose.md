**Requirement.** RISC OS pack (F-3.C13, SRC-18#refs).

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
conformance, key colours and parts), TC-M1 (visual comparison with the real system).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.


**As built (#69).** The pack draws mode 20, 640 × 512 pixels one point each, in the sixteen Wimp colours of
the RISC OS 3 desktop palette, read from screenshots of RISC OS 3: the work area and title bar colours the
requirement first named (`#FFFFC0`, `#99BBEE`) are not Wimp colours, and the scroll bars' wells are mid grey,
so the tokens are the palette's cream `#EEEEBB` and grey `#999999`. RISC OS 3 had one look, so the dark tokens
repeat the light ones. The icons — the discs (`floppy`, `harddisc`, `ramdisc`, `apps`), the `palette`, the
Filer's `directory`, `application` and file types (`file-text`, `file-obey`, `file-basic`, `file-sprite`,
`file-draw`, `file-data`), the applications (`edit`, `draw`, `paint`, `calc`, `alarm`, `help`, `configure`,
`printer`), the white `arrow-*`, the menu `tick`, Draw's nine tools and `acorn-logo` — are the pack's glyphs,
drawn in the Wimp colours; the window furniture is drawn in the stylesheet. An unpositioned `IconBar` falls to
the bottom of the `Desktop`; device icons (`DiscIcon`, `kind` "device") stay at its left and the first
application icon after them starts the right-hand group. A check icon that is on shows RISC OS 3's dark blue
star rather than a tick, as the screenshots do, and a switch is drawn as one. The pack's examples are the
desktop (`riscos-desktop`, also the conformance case `riscos-screen`), Edit, its menus and the Task Manager
(`riscos-running`) and Draw with its save box (`riscos-draw`). The Task Manager's icon is the Acorn logo,
drawn in the pack's own glyph, so the pack carries a trademark notice. The shared examples needed no variant
and no omission: the period rules reduce them to the sixteen colours, the pack's icons and its controls.

**As built (#213).** RISC OS has no badges; the shared `admin-console` puts one on its bell. The pack's border is square and its icon
fills the button, so a badge over the corner, as other packs draw it, covered the icon's edge (C14).

**The badge of a text button (#216).** C14's rule for a picture button also moved the badge of a button with a word: it stood
over the button's top edge. A badge now stands after the word or beside the picture, inside the button, which widens for it (C14).
