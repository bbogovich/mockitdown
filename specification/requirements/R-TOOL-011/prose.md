The infinite canvas of SRC-15 (SRC-12#s10). Mockups are HTML, so they stay sharp at every zoom level:
frames are scaled with transforms up to 200 % and laid out again beyond, where a scaled bitmap would blur.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items R-TOOL-003 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

As built (#41): the active mockup's frame shows the designer's own editor, slotted into the canvas,
so selection, drag and drop and the inline text field work on the canvas as they did in the view; the
editor measures how much its ancestors scale it and keeps its outlines on their elements. A
rendering fills the width it is given, its device frames shrinking to fit, so a frame is given the
rendering's natural width: the device's width, or a fit rendering's own.

As built (#135): with the appearance `both` a rendering has two cells, and the frame still takes the
width of one of them (the widest device or fit width), not their sum: the frame's position and the
sections are the document's, which Preview does not change, so a frame twice as wide covered its
neighbour and ran out of its section. The page stylesheet lays the light and dark cells side by side in
that width, each at about half size; two fit cells, which keep their own size, wrap one below the
other. Above 200 % the frames are
laid out again with the CSS `zoom` property, which lays text out and draws it at the zoomed size. The
view the user pans and zooms to is the canvas's own; saving it in the document is left to the work on
canvas documents.

As built (#167): a frame's width is measured as it lays out at 100 %. Above 200 % the frames are laid
out again at the zoom, where text measures slightly differently (Inbox's fit frame of the canvas test is
97.5 px wide at 100 % and 97 px at 300 %), so a width taken at the zoom of the moment made a frame a unit
narrower or wider depending on when it was measured; a view fitted just before a measuring at that zoom
was left off centre (2.7 px at 278 %). The canvas lifts the frames' CSS `zoom` while it reads their
widths and puts it back before the next rendering step.

As built (#190): a fit is made at once on the boxes the frames have, so the view answers the key or the
call without a wait, and is made again when the frames are measured if a measuring was pending: after a
change of code a frame keeps its old width until its new content is rendered, and the view stayed fitted
to that. The second fit dispatches its own `mockitdown-view`, and only when the view differs. A person
who moved the view in between keeps it.
