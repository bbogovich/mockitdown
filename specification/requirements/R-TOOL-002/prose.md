The primary means of selection (SRC-12#s5, SRC-13#p1.c2): the element tree of the active mockup, with
the row anatomy, the 14-pixel indent and the rounded selected row of the MockItOut designer's outline
(SRC-12#s15). A row reads like the code it stands for — `Button "Sign in" #submit`.

The tree follows the rendered structure, so a `ForEach` over three items shows three italic rows; each
selects the loop. Reordering rows by drag is R-TOOL-005; the Mockups tab becomes active in R-TOOL-013.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items R-EDIT-006 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**As built (#26).** The outline evaluates the active mockup itself, with the same options and imports
as the editor renders it, so it needs no editor on the page; a component's views and a `ForEach`'s
items get italic rows that stand for the construct, as their elements do in the editor. The keys follow
the usual tree pattern: Right on an open row goes to its first child, Left on a closed one to its
parent, and the selection follows the current row, so a selection made anywhere — a click in the
editor, a key here — shows in both. The first level starts open; deeper rows open as the selection
reaches them.

**As built (#138).** The Mockups tab begins with an Add button. The outline only announces the wish to add
(`mockitdown-new-mockup`): alone it adds a blank mockup, in the designer the template picker opens
(R-TOOL-015). The button stays above the list, which scrolls by itself, and a mockup that becomes active is
scrolled into view in it, so that a new one at the end of a long list is seen.
