---
title: "Canvas of named mockups"
spec_version: 0.26.21
status: draft
updated: 2026-12-16
page_id: WEB.5
---

# Canvas of named mockups

The infinite canvas (F-20; SRC-12#s10, SRC-15): several named mockups as frames on a surface that
zooms from 10 % to 400 % and pans, with a minimap and optional sections. The active mockup is the one
the outline, the gallery and the inspector act on; the others are drawn as previews. A mockup's name is
the key SpecItOut tools import it by, so names are unique and the canvas warns about default ones. The
canvas reads and writes its state through the design document (R-EDIT-005).

### R-TOOL-011 — The canvas: mockitdown-canvas

**Requires:** R-TOOL-003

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

**R-TOOL-011.TC-1 — Zoom and pan**

Browser test (`canvas.spec.mjs`, IT-69) on `pages/designer.html` with a document of three fit mockups
("Sign in" at 0, 0, "Inbox" at 600, 0, the active one, "Settings" at 0, 500): the frames stand at
their `x` and `y` (at 50 % from (-20, -40): 10, 20 and 310, 270 px), the active one holding the
designer's editor and the others a `mockitdown-mockup`; the toolbar's zoom control lists 10 % to 400 %
and Fit, reaches 10 % and 400 % and no further, nor do Cmd/Ctrl+minus and plus there or `zoom` set to 8
or 0.01; Cmd/Ctrl+plus, plus, minus give 150, 200, 150 %, Cmd/Ctrl+1 100 %; Cmd/Ctrl+wheel of -100 px
zooms by e^0.3 about the pointer, the canvas point under it staying, and the control shows "135%";
Cmd/Ctrl+0 and Fit fit all frames with 40 px margins, centred; `reveal("Inbox")` centres and fits it,
`reveal("Nope")` throws `there is no mockup named "Nope"`; Shift+2 fits the selected button (at 400 %,
centred) and, with nothing selected, the active mockup; a click on the Settings frame makes it active;
Preview mode keeps the canvas with three read-only frames and its list reveals Inbox; Code mode hides
it. A second test: a wheel of ±100 px at 200 % pans ±50 units each way, space-drags and middle-drags of
60 and 40 px pan 30 and 20 units each way without selecting, the minimap shows three frames in the
bottom right corner, dragging its viewport rectangle pans by the distance over its scale each way, and
a click on the Settings mark centres the viewport on that frame.

Every fit check reads the canvas once it has settled: `rendered` awaited, two animation frames (so a
resize it caused is observed), `rendered` again (#167). A third test (C15, #167): the frames measured
again at 300 % and at 400 % (a change of the canvas's `appearance` redraws and measures them) have the
boxes they have when measured at 100 % (Inbox's fit frame lays out 97.5 px wide at 100 % and 97 px at
300 %); a view fitted to Inbox at 278 % keeps its zoom and position when the frames are measured there,
and Inbox stays fitted and centred.

A fourth and a fifth test (C16, #190) run a code change and a fit in one task, so the fit always comes
while the measuring is pending, whatever the machine's speed; the fourth checks this by the frame's box,
still the one from before the change. The new code's texts are many times as wide as the old ones in any
font. Fourth: `reveal` of the active and of an inactive mockup, `fit()`, `fitSelection()` with nothing
selected, a second measuring (the canvas's `appearance` changed) and a rename after the fit, each leave
the settled view fitted to the measured boxes; `fitSelection()` on a button not rendered yet ends centred
on the button; `reveal` while Code mode hides the canvas is fitted once Design mode shows it. Fifth: a
view set after the fit, also to the same values, the fitted mockup deleted, or the middle button held
keep the view as it was; without a fit a measuring does not change the view.

`node:test` (`canvas.test.ts`, IT-69): `clampZoom`, `stepZoom` up and down through every step,
`zoomAt` about a point, `centreAt`, `fitView` (200 %, clamped to 10 %, an empty box at 100 %),
`unionBox`, `viewBox`, `zoomRendering` and `minimapMapping` with its two conversions, all with
hand-computed values.

**R-TOOL-011.TC-2 — Crisp at 400 %**

Browser test (`canvas.spec.mjs`, IT-69): the Settings text at 200 % is twice and at 400 % four times
its 100 % height (±1 px); the canvas's world is scaled by 1, 2 and 1 and the frame's CSS `zoom` is 1, 1
and 4, so no transform scales above 2 (F-20.AC1); a screenshot of the text at 400 % matches, within a
mean channel difference of 8, the same mockup laid out alone at CSS `zoom` 4.

**R-TOOL-011.TC-3 — Both appearances in a frame's width**

Browser test (`canvas.spec.mjs`, IT-69) on `pages/designer.html` at 1280 × 800 with a document of two
phone mockups 480 units apart ("Sign in" at 40, 160 and "Trails" at 520, 160 in the section "Phones",
0, 0, 960 × 1120) and a fit mockup ("Note" at 40, 1240 in "Notes", 0, 1200, 960 × 600), in Preview
mode: with Light every rendering has one cell and the phone frames are 393 wide; with Both every
rendering has two cells, every frame keeps its x, y and Light width (393, 393 and Note's own), no two
frames intersect, each lies inside its section, and a phone frame is no taller than in Light; Light
again gives back the Light widths, and Both after Dark the same Both widths.

**Realizes.** F-20

| | Statement |
|---|---|
| C1 | The package MUST define the custom element `mockitdown-canvas`, which shows every mockup of its session's document as a frame (part `frame`, `data-mockup`) at the mockup's `x` and `y`, one canvas unit being one CSS pixel at 100 %, as wide as its rendering's device, or a fit rendering's own width, with the mockup's name above it (part `label`) at the same size at every zoom. |
| C2 | The `zoom` property MUST hold the zoom factor, clamped to 0.1 to 4. |
| C3 | Cmd/Ctrl with the wheel and a pinch gesture MUST zoom about the pointer, Cmd/Ctrl+plus and minus MUST step through 10, 25, 50, 75, 100, 150, 200, 300 and 400 % about the viewport's centre, and the composite designer's toolbar MUST have a zoom control (part `zoom`) offering the same steps and Fit and showing the current zoom. |
| C4 | `fit()` and Cmd/Ctrl+0 MUST fit every frame in the viewport with a margin of 40 CSS pixels, Cmd/Ctrl+1 MUST set 100 %, and Shift+2 (`fitSelection()`) MUST fit the selected element, else the active mockup, every fit centred and within the zoom range of C2. |
| C5 | `reveal(name)` MUST centre and fit the named mockup, and MUST throw for a name the document does not hold. |
| C6 | The canvas MUST pan with the wheel or trackpad scroll, Shift turning a vertical wheel horizontal, by dragging with the space bar held, by dragging with the middle button, and by dragging in the minimap, and a pan drag MUST NOT reach the editor as a click. |
| C7 | A minimap (part `minimap`) MUST show every frame (part `minimap-frame`) and the viewport's rectangle (part `minimap-viewport`) in the bottom right corner of the canvas, and a click in it MUST centre the viewport there. |
| C8 | Up to 200 % the canvas MUST scale the frames with a CSS transform; above it, it MUST lay them out again at the zoomed size with the CSS `zoom` property and no transform scale, so that text stays sharp. |
| C9 | In Design and Preview modes the composite designer MUST use the canvas as its view (its `canvas` property), the active mockup's frame showing the designer's editor in Design mode, and every other frame, and every frame in Preview mode (the canvas's `preview` attribute), a read-only `mockitdown-mockup`. |
| C10 | A click on an inactive frame MUST make its mockup the session's active one (F-20.C5). |
| C11 | The canvas's `view` (`{zoom, x, y}`, the canvas point at the viewport's top left corner) MUST start as the document's `view` and MUST NOT be written back to the document, and every change of it MUST dispatch `mockitdown-view` (bubbling, composed, `detail: {zoom, x, y}`). |
| C12 | The arithmetic of C2 to C8 MUST be held by `mockitdown/design` (`clampZoom`, `stepZoom`, `zoomAt`, `fitView`, `zoomRendering`, `minimapMapping`), which uses no DOM. |
| C13 | The editor's selection and hover outlines, inline text field and drop marks MUST stay on their elements in a scaled or zoomed canvas. |
| C14 | When the canvas's `appearance` is `both`, the canvas MUST give each frame the width of one rendering (C1), the light and dark cells sharing it side by side as R-APP-003.C2 lays them out, so that a frame covers no more of the canvas than with one appearance; a fit rendering's width MUST be its frame's own width, unaffected by the frame's narrowing. |
| C15 | The canvas MUST measure a frame's width (C1) as the frame lays out at 100 %, whatever the zoom when it measures, so that a frame's box, and a view fitted to it (C4, C5), do not change with the zoom at which the frames were last measured. |
| C16 | A fit (C4, C5) made while a frame waits to be measured, or while the canvas is hidden, MUST be made again once the frames are measured, on the box the fitted frames or element have then, unless the view was set, panned or zoomed since the fit or a pointer drag or pinch is under way on the canvas. |
| V1 | A canvas holding three mockups zooms from 10 % to 400 % and pans in every direction, and the mockups' text stays sharp (F-20.AC1). |

---

### R-TOOL-012 — Mockup frames: labels, moving, renaming and placement

**Requires:** R-TOOL-011, R-EDIT-007

Each mockup is a frame with its name above it (SRC-15#p1.c1). The name is the key SpecItOut tools
import a mockup by, so it is unique, kept exactly as written, and a default name earns a warning in the
Mockups list (SRC-12#s10).

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items R-EDIT-007, R-TOOL-011 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**As built (#42).** The canvas moves a frame by its label and renames it in place; the session holds the
rules (`renameMockup`, `newMockup`) and `mockitdown/design`'s frames.ts the arithmetic. A move starts
after 3 px so that a click or a double-click on a label never moves it. Snapping works per axis: the
nearest edge of another frame within 6 screen pixels (6 / zoom canvas units) wins over the 8-unit grid.
A new mockup is placed by the frames' measured sizes, which the canvas lends the session as `measure`;
without a canvas the options' `width` and `height` stand in.

**R-TOOL-012.TC-1 — Rename refused**

Browser test (`frames.spec.mjs`, IT-70) on `pages/designer.html` with mockups `Sign in`, `Inbox`,
`Message`: double-click `Message`'s label, type `Inbox`, Enter; the field stays open beside the refusal
"A mockup named “Inbox” already exists", the names are unchanged and no `mockitdown-rename` fires
(F-20.AC2); renaming to `inbox` succeeds (case-sensitive), closes the field, fires one
`mockitdown-rename` `{from: "Message", to: "inbox"}`, and Cmd/Ctrl+Z gives the old name back; Esc
cancels a rename.

**R-TOOL-012.TC-2 — Moving and placing**

Browser test (`frames.spec.mjs`, IT-70) on `pages/designer.html` with three phone mockups (393 units
wide): dragging `Message`'s label by (13, 21) px at 100 % moves it from (0, 1200) to the grid's
(16, 1224); by (473, -3) to Inbox's left edge 485 (4 units away; the grid would give 488); with Alt by
(5, 3) freely to (490, 1227); the mockup's `x` and `y` and the frame's position follow; a click without
a drag moves nothing; three undos give back each position. `session.newMockup()` with Inbox active adds
`Mockup 1` at (958, 0), 80 units right of Inbox, the rightmost frame of its row, and the Mockups list
marks only that row with the warning.

**R-TOOL-012.TC-3 — Naming, placing and snapping rules**

`node:test` (`frames.test.ts`, IT-70) with hand-computed values: `newMockupName` (none, a gap, a
lowercase name that does not count, the next number), `isDefaultName`, `renameRefusal` (taken, case
different, its own, empty), `snapMove` (grid, Alt, an edge within 6 px at 100 % but not at 200 %, a left
edge), `newMockupPlace` (the rightmost frame overlapping the active one vertically, a frame below and
one ending where the active one starts not counting, no active frame). The session: `renameMockup`
refusals notify nothing and leave no step, a rename notifies `rename`, the active mockup and
`view.active` follow, undo and redo notify `rename` back and forth; steps before a rename still undo
on the renamed mockup; a move is one step of kind `move`; `newMockup` places by `measure`, becomes
active, notifies `change` of kind `mockups` and undoes and redoes, and without `measure` places by the
options' sizes.

**Realizes.** F-20

| | Statement |
|---|---|
| C1 | Each frame MUST carry a label above it with the mockup's name, and dragging the label by 3 CSS pixels or more MUST move the frame, setting the mockup's `x` and `y` through `session.moveMockup` when the drag ends, except in Preview mode; a press and release without such a drag MUST NOT move it. |
| C2 | While a frame moves, each of its axes MUST snap to the nearest edge of another frame within 6 CSS pixels of either of its edges, else to an 8-unit grid; Alt held MUST suspend snapping. |
| C3 | A double-click on the label MUST open an inline field (part `rename-field`) holding the name, Enter MUST rename the mockup to its text, Esc MUST cancel, and leaving the field MUST rename to an accepted text and cancel a refused one; not in Preview mode. |
| C4 | A mockup's name MUST be a non-empty string, case-sensitive and possibly holding spaces, unique within the document; an empty name MUST be refused with the message "A mockup's name must not be empty". |
| C5 | Renaming to a name another mockup holds MUST be refused with the message "A mockup named “<name>” already exists" beside the field (part `rename-error`), the field kept open and the name unchanged. |
| C6 | A rename MUST notify `rename` (R-EDIT-006.C5) and a move MUST notify `change` with the kind `move`. |
| C7 | A move and a rename MUST each be one undo step (R-EDIT-007). |
| C8 | A new mockup MUST be named `Mockup <n>`, `<n>` being the smallest number from 1 that no mockup's name uses, and placed at the active mockup's `y`, 80 canvas units to the right of the rightmost frame that overlaps the active mockup vertically (the active one included), or at (0, 0) when there is no active mockup, and MUST become the active mockup. |
| C9 | The Mockups list (R-TOOL-002.C8) MUST mark each mockup whose name has the form `Mockup <n>` (`data-default-name`) with a warning icon (part `name-warning`) whose title says that SpecItOut tools import mockups by name. |
| C10 | Undoing a rename MUST notify `rename` from the new name to the old one and redoing it from the old name to the new one, neither notifying `change`. |
| C11 | `session.renameMockup(from, to)` MUST rename a mockup as C4 to C7 say, `session.newMockup(code, options)` MUST add one as C8 says with the code `VStack {}` by default, notifying one `change` of kind `mockups` and one undo step, and the session's `measure` (set by the canvas showing it) MUST give the frames' sizes it places by, a frame it does not measure counting as its options' `width` and `height`, else 0. |
| C12 | The rules of C2, C4, C5, C8 and C9 MUST be held by `mockitdown/design` (`snapMove`, `renameRefusal`, `newMockupName`, `newMockupPlace`, `isDefaultName`), which uses no DOM. |
| V1 | Renaming a mockup to a name another mockup holds is refused with a message, and the names stay as they were (F-20.AC2). |

---

### R-TOOL-013 — The active mockup and inactive previews

**Requires:** R-TOOL-012, R-TOOL-002

One mockup at a time is editable (SRC-12#s10, SRC-15#p1.c2): it is the one the outline, the gallery and
the inspector act on. The others render as plain previews, which keeps large canvases fast. New,
duplicate and delete are session commands, so a host's Mockup menu can offer them (SRC-16 D39).

As built (#43): a copy goes where a new mockup would go if the copied mockup were active, so duplicating
the active mockup places the copy exactly as `newMockup` would, and the copy becomes active. Deleting the
active mockup hands the activity to its neighbour in document order, so that a run of deletes walks
through the document; the active mockup moves on before the `change` is told, so no component reads the
removed one. Deleting the last mockup leaves none active and sends no `active` notification (as undoing
the first mockup of an empty document does); the outline, the inspector and the editor redraw on the
`change` of kind `mockups` instead.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items R-TOOL-002, R-TOOL-012 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

Copies are named `<name>-copy` (`Inbox-copy`, then `Inbox-copy-2`), a plain mark for the designer to
rename (SRC-21#answers), as a duplicated element's identifier is (R-EDIT-008.C2).

**R-TOOL-013.TC-1 — Activation**

Browser test (`mockups.spec.mjs`, IT-71) on `pages/designer.html` with its sample (`Sign in`, `Inbox`
active): clicking the `Sign in` frame makes it active, then clicking the `Inbox` frame makes it active
again; each time the outline shows the active mockup's tree and the inspector its Mockup tab with its
device (F-20.AC4), and only the active frame holds the `mockitdown-editor` (`data-active`), the other a
`mockitdown-mockup`; choosing `Sign in` in the Mockups list activates it (`aria-current` on its row), and
Enter on the `Inbox` row activates `Inbox`.

**R-TOOL-013.TC-2 — Mockup commands**

`node:test` (`mockup-commands.test.ts`, IT-71) with hand-computed values: `duplicateMockupName`
(`Inbox-copy`, `Inbox-copy-2`, a gap filled, `Inbox Copy` that does not count, a copy of a copy
`Inbox-copy-copy`);
`newMockup`, `duplicateMockup` (`Inbox-copy` at (860, 0), then `Inbox-copy-2` at (1240, 0), options and
unknown keys copied, a named mockup copied beside itself) and `deleteMockup` (the next, then the previous
mockup made active, a named inactive one leaving the active mockup, the last one leaving none) each
record one undo step with a `change` of kind `mockups` and undo to the previous document; refusals
change nothing; `session.run` with `{mockup}`; `session.commands` lists the three with their labels and
enabled states. Browser part (`mockups.spec.mjs`): `run("duplicateMockup")` and `run("deleteMockup")`
update the frames and the Mockups list and each undoes with Cmd/Ctrl+Z.

**Realizes.** F-20

| | Statement |
|---|---|
| C1 | A click on a frame, or a click, Enter or Space on a row of the Mockups list, MUST make its mockup the active one through `session.setActive`, clear the selection and notify `active` (R-EDIT-006.C5). |
| C2 | The outline, the gallery and the inspector MUST show the active mockup and follow every change of it, and MUST show no mockup once the last one is deleted. |
| C3 | The canvas MUST render the active mockup as a `mockitdown-editor` with a highlighted frame, and every other mockup as a read-only `mockitdown-mockup` with its options. |
| C4 | The session MUST offer the commands `newMockup`, `duplicateMockup` and `deleteMockup`, listed in `session.commands` (R-EDIT-009.C8) before `undo` with the labels "New Mockup", "Duplicate Mockup" and "Delete Mockup" and no shortcut, `newMockup` always enabled and the other two whenever there is an active mockup, each one undo step notifying `change` with the kind `mockups`. |
| C5 | `duplicateMockup(name)` MUST copy the named mockup, the active one by default, with its code, its options and every other key, name the copy `<name>-copy`, or `<name>-copy-<n>` with the smallest free `<n>` from 2 when that name is taken, place it as a new mockup is placed (R-TOOL-012.C8) beside the mockup it copies, and make the copy the active mockup. |
| C6 | `deleteMockup(name)` MUST remove the named mockup, the active one by default; deleting the active mockup MUST make the next mockup in document order active, else the one before it, else none, the active mockup changing before `change` is notified; undoing it MUST put the mockup back at its place, active again if it was. |
| C7 | `duplicateMockup` and `deleteMockup` MUST refuse, changing and notifying nothing, a name no mockup holds and, without a name, a session with no active mockup; `session.run` MUST pass them the argument `mockup`. |
| C8 | The naming rule of C5 MUST be held by `mockitdown/design` as `duplicateMockupName`, which uses no DOM. |
| V1 | Activating a mockup on the canvas loads it into the outline and the inspector (F-20.AC4). |

---

### R-TOOL-014 — Sections and the canvas round trip

**Requires:** R-TOOL-013, R-EDIT-005

Optional named rectangles behind groups of mockups (SRC-12#s10), for example "Onboarding flow", which a
Markdown export can turn into headings. The canvas's own state — zoom, position, active mockup — is part
of the document, so a designer reopens it where they left off.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items R-EDIT-005, R-TOOL-013 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**As built (#44).** The rules are in `mockitdown/design` (`design/sections.ts`) and the session; the
canvas only draws sections and forwards drags and renames. A section is addressed by its index in the
document's `sections`, since names need not be unique. The view is written by the designer's `toJSON()`
only when it differs from the one the document opened with, which is what keeps an opened and unedited
document byte-identical when written back.

**Adding and deleting sections (SRC-21#answers).** A section is chosen by clicking its label, and the
designer's menus offer New Section (around the active mockup, named in the inline field) and Delete
Section (the current one). Deleting a section removes only the rectangle: the mockups it enclosed stay
where they are, so a section added and deleted again leaves the document unchanged.

**As built (#90).** The current section is held by the session (`currentSection`,
`setCurrentSection`), as the active mockup is, so that `deleteSection` and the commands' enabled state
need no canvas; it is kept as the section object, so it follows its section when an undo or another
deletion shifts the indices. A click on a label that does not become a drag makes the section current;
New Section and Delete Section change it with their one `change` of kind `sections`, which the canvas
redraws from, so only `setCurrentSection` notifies `section`. A host's menu runs the commands through
`designer.run`, which differs from `session.run` only for New Section without a name. An empty list of
sections is written as none when the document had none, which is what makes an added and deleted
section leave the document byte-identical.

**R-TOOL-014.TC-1 — Round trip**

Browser test (`sections.spec.mjs`, IT-72) on `pages/designer.html`: three phone mockups and a section;
a frame moved and renamed, another activated by a click, a zoom step and a wheel pan; `toJSON()` written
with `writeDesign` holds the positions, names, options, code, the section unchanged and the view (zoom
0.75, the canvas's position, the active mockup); a fresh designer opening it shows the same view and
active mockup and writes the same text (F-20.AC3, F-20.AC7); the sample opened and written back without
an edit is the sample. Unit part (`sections.test.ts`): `saveView` writes nothing for an unchanged view,
writes the view and the active mockup with an unknown view key kept after them, follows the active
mockup, adds no `view` to a document without one until something differs, and records no undo step.
Every expected value is written by hand before the code runs.

**R-TOOL-014.TC-2 — Sections**

Browser test (`sections.spec.mjs`, IT-72): the sections layer comes first in the world, behind the
frames; `newSection("Onboarding")` encloses the active frame with 40 units of margin, its label at the
top-left, and undoes in one step; dragging the label moves the section, snapped to the grid and freely
with Alt, and the frame wholly inside it, but not the ones partly outside; dragging a corner resizes it
on both axes; a double-click renames it, an empty name refused beside the field; each undoes in one
step with Cmd/Ctrl+Z. Unit part (`sections.test.ts`): `sectionAround`, `framesInside` with edges
included, `snapSectionMove`, `resizeSectionBox` with the minimum size, `documentView`; the session's
`newSection` (creating `sections`, its undo removing the key), `moveSection` carrying the frames wholly
inside and undoing to the written text with an unknown section key kept, `resizeSection`,
`renameSection`, the refusals changing nothing and the `change` of kind `sections`. Every expected value
is written by hand before the code runs.

**R-TOOL-014.TC-3 — New Section and Delete Section**

Unit part (`sections.test.ts`, `node:test`), every expected value written by hand before the code
runs: `setCurrentSection(0)` notifies `section` once and refuses an index no section has, and is no step;
`newSection("Flow")` makes its section current, notifying one `change` only, and undoing it leaves no section current; `deleteSection()` removes the current section,
leaves every frame's position as it was, notifies one `change` of kind `sections` and leaves no section
current; undo restores the section and redo removes it again; `deleteSection(5)` on a document of one
section and `deleteSection()` with no current section are refused with no step and no notification;
`session.commands` lists New Section and Delete Section after Delete Mockup and before Undo with no
shortcut, Delete Section disabled until a section is current; `session.run("newSection", {name})` and
`session.run("deleteSection", {section: 0})` run them; `newSectionName` gives `Section 1` and `Section 3`;
a document without `sections` with a section added and deleted writes the text it was read from (C15).

Browser part (`sections.spec.mjs`) on `pages/designer.html`: a click on a section's label marks it
`data-current`, which Preview hides; `designer.run("newSection")` with no name opens the inline field over the
new section's label, Enter with `Checkout` names it, Esc on a second one keeps `Section 2`; Delete
Section removes the current section and its layer while the frames stay at their positions; a
document whose only section was added and deleted writes back as it was opened (F-20.AC8).

**Realizes.** F-20

| | Statement |
|---|---|
| C1 | The canvas MUST draw each section of the document as a named rectangle in a layer behind the frames (parts `sections`, `section` with `data-section` its index), its name as a label at its top-left corner inside it (part `section-label`), also in Preview mode. |
| C2 | The session MUST offer the command `newSection(name)`, which adds a section enclosing the active mockup's frame (its size from `session.measure`) with a margin of 40 canvas units at the end of the document's `sections`, creating the list when the document has none, as one undo step, and returns `{section}`, its index. |
| C3 | Dragging a section's label MUST move the section and every frame lying wholly inside it; dragging its edges MUST resize it; a double-click on its label MUST rename it; each MUST be one undo step. |
| C4 | `toJSON()` MUST write the canvas's zoom, its position and the active mockup's name to the document's `view` through `session.saveView(view)`, keeping its other keys, and `open` MUST restore them. |
| C5 | Sections and the view MUST survive `open` followed by `toJSON()` unchanged when nothing was edited. |
| C6 | `saveView` MUST leave the document as it is when the zoom (clamped, 1 when absent), the position (0 when absent) and the active mockup (the one `view.active` names, else the first) are those the document opens with, MUST write `zoom`, `x`, `y` and `active` otherwise, and MUST be no step of the history. |
| C7 | A section's moved corner and its dragged edges MUST snap to the 8-unit grid, freely with Alt held, and a resize MUST keep the opposite edges and a width and height of at least 40 canvas units; the canvas MUST offer a resize handle on every edge and corner (part `section-handle`, `data-edge` one of `n`, `s`, `e`, `w`, `ne`, `nw`, `se`, `sw`) and none of it in Preview mode. |
| C8 | The session MUST make the changes of C3 through `moveSection(index, x, y)`, `resizeSection(index, box)` and `renameSection(index, name)`, each notifying one `change` of kind `sections` with an empty `mockup` and `code`, as do their undo and redo, and a move, resize or rename to the section's current state MUST change nothing. |
| C9 | `newSection` and `renameSection` MUST refuse an empty name with "A section's name must not be empty", `newSection` MUST refuse a session with no active mockup, and the section commands MUST refuse an index no section has and a box without finite `x` and `y` and positive `w` and `h`, changing and notifying nothing; section names need not be unique. |
| C10 | `mockitdown/design` MUST hold the rules of C2, C3 and C7 without the DOM: `sectionAround`, `framesInside`, `snapSectionMove`, `resizeSectionBox` and `documentView`. |
| C11 | A click on a section's label MUST make that section the current section (attribute `data-current` on its `section` part), `newSection` MUST make the section it adds current, and Preview mode MUST show no current section. |
| C12 | The session MUST offer the command `deleteSection(index)`, the current section by default, which removes the section from the document's `sections`, leaves every frame where it is, as one undo step notifying `change` of kind `sections`, and leaves no section current; it MUST refuse an index no section has, and a call without an index when no section is current, changing and notifying nothing. |
| C13 | `session.commands` MUST list `newSection` and `deleteSection` after the mockup commands and before `undo`, labelled "New Section" and "Delete Section" with no shortcut, `newSection` enabled whenever there is an active mockup and `deleteSection` whenever a section is current, and `session.run` MUST run them with `{name}` for `newSection` and `{section}` for `deleteSection`. |
| C14 | When the composite designer runs New Section without a name (`designer.run("newSection")`, which runs every other command as `session.run` does), it MUST add the section named `Section <n>` (`newSectionName` of `mockitdown/design`), `<n>` being one more than the number of sections before it, and open the canvas's inline field over its label (`canvas.editSectionName(index)`) to name it, an empty or cancelled name keeping the name `Section <n>`. |
| C15 | Deleting the last section of a document opened without `sections` MUST remove the key, so that a section added and then deleted leaves the document as it was (F-20.AC8). |
| C16 | The session MUST offer the current section of C11 as `session.currentSection`, its index or null, and `session.setCurrentSection(index)`, null for none, which MUST refuse an index no section has, MUST notify `section` with the detail `{section}` when the current section changes, and MUST be no step of the history. |
| C17 | An undo or redo that removes the current section MUST leave no section current, and the current section MUST follow its section when another section's removal or return changes its index. |
| V1 | Saving and reloading a canvas of three mockups and a section restores every mockup's name, position, options and code, the section and the view (F-20.AC3, F-20.AC7), and a section added and then deleted leaves the document as it was (F-20.AC8). |

---

### R-TOOL-015 — New mockups from templates

**Requires:** R-TOOL-012, R-TOOL-013, R-TOOL-003, R-WEB-004

**Requirement.** A new mockup starts from a template of a common app layout rather than an empty stack:
the Add button in the Mockups list, the Commands menu's New Mockup and `designer.run('newMockup')` open a
picker of the example patterns the gallery shows for the active mockup's pack, with Blank first.

**Rationale.** The developer found adding a mockup non-obvious, and "rarely would someone want to start
completely from scratch" (SRC-27#templates). The gallery's example patterns already are the prebuilt layouts
— sign-in, settings, dashboard, list and detail, mail, chat, calendar, kanban, data table, product page,
wizard, and each operating-system pack's own desktops and applications — and already know which packs
show which (R-WEB-004.C14, C33, C34; ADR-25), so the picker reuses that rule (`templatesFor`) rather than a
second list. The session's `newMockup` keeps adding a blank mockup at once, so hosts without the picker and
the tests that call it are unchanged; only the designer's own entry points open the picker. The templates
are fetched from an address the host names (`templates-href`), as the gallery page fetches them, so the
package does not bundle the patterns.

**Verification.** TC-1: unit tests of `templatesFor` against a hand-written index (order, `packs`, `omit`,
`variants`) and browser tests of the picker on `pages/designer-demo.html`.

**As built (#138).** The rules are in `design/templates.ts`, which the gallery page's `patterns.js` re-exports
under its own names. A template keeps every rendering option the gallery passes from its entry, not only
`device` and `chrome`: the Mac app of `swiftui` shows its menu bar only with `menubar` and `app`. Blank is
added in the picker's pack too, since the picker is the active mockup's. A failed index is tried again at the
next opening, so a lost connection does not cost the templates until a reload. The titles of the system
examples run to several lines (the longest has 190 characters); they wrap rather than being cut, and the
full-screen examples are scaled into the preview, which is drawn once the focus has rested on a template
for 90 ms, so that a held arrow key stays quick.

**As built (#198).** Beside a Mac mockup of `swiftui` a Blank one is a Mac mockup too, since the picker's pack is then SwiftUI
for macOS. The list of templates is not narrowed: a template of the pack's own that names a device brings its platform with it.

**As built (#214).** The shared wide layouts (mail client, admin console, Kanban board, chat, product page, calendar)
name the desktop, which made a Mac mockup of them beside an iPhone or iPad one. They now follow the gallery's rule
(R-PACK-047.C7): an iPad beside a mockup for iOS or iPadOS, the platform's own form beside one for the watch, the headset
or the TV, the desktop beside a Mac mockup. The preview shows the same. Packs without platforms are as they were.

**R-TOOL-015.TC-1 — Templates and the picker**

1. Unit test: `templatesFor` on a hand-written index of five entries — two shared, one omitting `nls`,
   one naming `gsos` in `packs`, one with a `variants` entry for `win1` — gives for `gsos` the gsos entry
   then the shared ones in order; for `nls` leaves out the omitted one; for `win1` gives the variant's
   `file`.
2. Browser test on `pages/designer-demo.html`: the Mockups tab's Add button opens the picker with Blank
   focused and the sample's pack's templates after it; Down moves to Sign-in form and the preview shows
   it; Enter adds a mockup named as R-TOOL-012.C8 says, whose code is `shared/patterns/sign-in.mockitdown`'s,
   active and selected on the canvas, and one undo removes it.
3. The Commands menu's New Mockup and `designer.run('newMockup')` open the same picker; Esc closes it and
   adds nothing; `designer.run('newMockup', {code: "Text(\"x\")"})` adds at once.
4. With `templates-href` naming a missing file the picker offers only Blank and shows the reason; choosing
   Blank adds `VStack {}`. With the index back and a template's file missing, choosing that template keeps
   the picker open with the reason and adds nothing.
5. Without a listener a standalone outline's Add button adds a blank mockup (R-TOOL-002.C16).

6. The keys: Up from Blank wraps to the last template, Home and End go to the ends, `kan` finds Kanban
   board, Tab goes round Cancel, Create and the focused template, and Create and a double-click add the
   focused one; Cancel, a click beside the picker, a click outside the designer and Preview mode close it
   with nothing added, and Cmd/Ctrl+Z and Delete pressed in it change nothing.
7. With a `swiftui` mockup active the pack's own examples come before the shared ones, in a list that
   scrolls inside the designer's box; the Mac app's template gives its mockup the options `pack`, `device`,
   `menubar` and `app`; the index is requested once for two openings. A host's `templates` replace the
   index, which is then not requested.

Tests: `typescript/tests/unit/templates.test.ts` (step 1, the options, the index's problems, the title
search) and `typescript/tests/browser/templates.spec.mjs` (steps 2 to 7, Chromium).

The platform (#198): `tests/unit/designer-platforms.test.ts` and `tests/browser/designer-platforms.spec.mjs` (IT-107): with a
macOS mockup active, Blank is previewed and added with `device: desktop`; a template of the pack's own,
or of the host's, that names a device keeps it. The shared layouts that name the desktop (#214): each of the six is added with
`device: tablet` beside an iPhone or iPad mockup of `swiftui`, `desktop` beside a Mac one, the platform's only form beside a watch,
headset or TV one, and `desktop` in `mui`, which has no platforms; where two platforms of a pack have the device, `platform` names
the active mockup's. In the browser Chat beside an iPhone mockup is previewed and added on an iPad.

**Realizes.** F-20

| | Statement |
|---|---|
| C1 | `mockitdown/design` MUST offer `templatesFor(entries, pack)`, using no DOM, that gives the entries of a patterns index (`shared/patterns/index.json`'s `patterns`) shown for `pack` as R-WEB-004.C14, C33 and C34 give them: the entries naming `pack` in `packs` first, then the shared ones without `packs`, each group in index order, those whose `omit` names `pack` left out, and each one's `file` its variant for `pack` when `variants` names one; the gallery page's `pages/patterns.js` MUST use it rather than a copy of the rule. |
| C2 | The designer MUST take the attribute `templates-href`, the address of a patterns index whose `file` entries are resolved against it, and the property `templates`, an array of `{id, title, code, options}` that, when set, MUST be offered instead of the index; Blank staying first; the index MUST be fetched once, when the picker first opens, and again only after `templates-href` changed or at the next opening after a failure; a failed fetch or an unreadable index MUST leave only Blank offered, with the reason shown in the picker (`part="template-error"`); without both the picker MUST offer only Blank and show no reason. |
| C3 | The picker's pack MUST be the active mockup's `pack` option, else the document's default pack, else `base`; its templates MUST be Blank (`VStack {}`, no options) first, then the entries `templatesFor(entries, pack)` gives, each showing its `title`. |
| C4 | The Add button of the Mockups list (R-TOOL-002.C16), the Commands menu's New Mockup (R-TOOL-003.C22) and `designer.run('newMockup')` without a `code` argument MUST open the template picker (`part="template-picker"`, `role="dialog"`, `aria-modal="true"`, labelled "New mockup"), centred over the view, outside Preview mode; `designer.run('newMockup', {code, options})` and `session.run('newMockup')`, with or without `{code, options}`, MUST still add a mockup at once without the picker; `designer.run('newMockup')` MUST return `{picker: true}`, or an `error` in Preview mode, and a change of mode, of the document or of the templates MUST close an open picker. |
| C5 | The picker MUST list its templates as a `listbox` (`part="template-list"`, each `option` with `part="template"` and `data-template` its `id`, Blank's id `blank`) and show the focused template rendered read-only beside the list (`part="template-preview"`, a `mockitdown-mockup` in the picker's pack with the template's options); it MUST open with Blank focused, Up and Down moving the focus (wrapping), Home and End to the first and last, typed characters searching the titles (one that starts with them, else one with a word that does, case ignored), Enter or a double-click choosing the focused template, a Create button (`part="template-create"`) choosing it too, and Esc, a Cancel button or a click outside the picker closing it with nothing added, the focus returned to where it was. |
| C6 | Choosing a template MUST read its file (relative to `templates-href`) and add it through `session.newMockup(code, options)` (R-TOOL-012.C11) as one undo step, named and placed as R-TOOL-012.C8 says and made active, its options the entry's `device`, `chrome`, `menubar`, `app` and `windowed` (R-WEB-004.C14), or a host template's `options`, and, when the picker's pack is not the document's default pack, `pack`, Blank included, and, for a template that names no device in its options or its code, the default device of the platform of the active mockup (R-PACK-047.C11) where the new mockup would otherwise be on another; with a mockup on a platform active, a shared entry's `device` MUST be the one R-PACK-047.C7 draws it with on that platform, an entry naming the pack in `packs` and a host template keeping theirs, and `platform` MUST be written where the device is one the active mockup's platform shares with the platform the new mockup would otherwise be on; a file that cannot be read MUST keep the picker open with the reason shown in `template-error` and add nothing. |
| C7 | The picker's markup and behaviour MUST be held in a module of the designer's elements (`designer-templates.ts`) that does not import the designer element, the rules of C1 and C3 in `mockitdown/design` (A-WEB-5.K2). |
| C8 | The open picker MUST keep the keyboard: Tab and Shift+Tab MUST move only between the focused template, Cancel and Create, and no key pressed in it MUST reach the designer's shortcuts (R-EDIT-007.C10, R-EDIT-008). |
| C9 | The picker MUST lie inside the designer's box, its list scrolling on its own and showing each title whole, the list above the preview when the picker is narrower than 560 CSS pixels, and the preview MUST be scaled down to show the whole mockup. |
| V1 | Choosing the Sign-in form template from the Add button adds a mockup whose code is the sign-in pattern's, in the active mockup's pack, and makes it active; one undo removes it (F-20.AC10). |
| V2 | A pack that omits a shared pattern (nls) is not offered it, and a pack with a variant of it is offered the variant's file. |

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.26.21 | 2026-12-16 | as built (#214): a shared template naming a device the active mockup's platform lacks is added on that platform, by the gallery's rule |
| 0.26.17 | 2026-12-16 | as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows |
| 0.26.4 | 2026-12-15 | as built (#190): a fit made while a frame waits to be measured is made again on the measured box, unless the view changed since (C16 new; TC-1: two tests; prose) |
| 0.25.9 | 2026-12-14 | as built (#167): a frame's width is measured as laid out at 100 %, whatever the zoom, so a fitted view stays fitted (C15 new; TC-1: a third test and settled fit checks; prose) |
| 0.23.11 | 2026-12-14 | as built (#138): a template keeps all its entry's rendering options, Blank takes the picker's pack, a failed index is tried again; the picker's keys and size (C8, C9) |
| 0.19.3 | 2026-11-29 | as built (#135): with the appearance both a frame keeps one rendering's width, the light and dark cells side by side in it (C14 new; TC-3 new; prose) |
| 0.14.5 | 2026-11-28 | as built (#90): the current section through session.currentSection and setCurrentSection (C16, notifying section), following its section and cleared by an undo removing it (C17); designer.run and canvas.editSectionName for New Section without a name (C14); deleting the last section of a document opened without sections removes the key (C15); TC-3 verifies C11-C17 |
| 0.14.0 | 2026-11-28 | SRC-21 answers (#85, #88, #90): the sapui5 ObjectPageLayout holds its header and AnchorBar; copies named <name>-copy; New Section and Delete Section |
| 0.13.23 | 2026-11-28 | as built (#44): the sections layer, its parts and the label inside the top-left corner (C1); newSection's frame size, place and result (C2); toJSON through session.saveView, other view keys kept (C4); saveView writes only a changed view (C6); grid snapping, minimum size and handles of a section drag (C7); moveSection, resizeSection, renameSection and the change of kind sections (C8); refusals, names need not be unique (C9); the rules in mockitdown/design (C10); TC-1 and TC-2 name their tests (IT-72) |
| 0.13.22 | 2026-11-28 | as built (#43): Enter or Space on a Mockups row, through setActive (C1); no mockup shown after the last is deleted (C2); labels, no shortcut, order and enabled states in session.commands (C4); the copy holds code, options and other keys, placed beside the mockup it copies, made active (C5); deleteMockup's next active mockup and undo (C6); refusals and the run argument mockup (C7); duplicateMockupName in mockitdown/design (C8); TC-1 and TC-2 name their tests (IT-71) |
| 0.13.21 | 2026-11-28 | as built (#42): label drag of 3 px or more through moveMockup, not in Preview (C1); per-axis nearest edge within 6 px over the 8-unit grid (C2); rename field part, Enter, Esc, leaving (C3); the empty-name refusal (C4); refusal beside the field, part rename-error (C5); placement with no active mockup, the new mockup active (C8); data-default-name and part name-warning (C9); undo and redo of a rename notify rename (C10); session.renameMockup, newMockup and measure (C11); rules in mockitdown/design (C12); TC-1 and TC-2 name their tests, TC-3 the unit rules (IT-70) |
| 0.13.20 | 2026-11-28 | as built (#41): frames with labels and natural widths (C1); zoom control part and steps about the centre (C3); fitSelection, fits clamped and centred (C4); Shift+wheel, minimap drag, no click after a pan (C6); minimap parts, bottom right (C7); CSS zoom above 200 % (C8); the designer's editor in the active frame, read-only frames, the canvas property (C9); click activates (C10); view from the document, mockitdown-view (C11); arithmetic in mockitdown/design (C12); editor outlines in a scaled canvas (C13); TC-1 and TC-2 name their tests (IT-69) |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.11.0 | 2026-11-27 | re-checked against R-TOOL-003 (SRC-18): unaffected; re-checked against R-EDIT-007, R-TOOL-011 (SRC-18): unaffected; re-checked against R-TOOL-002, R-TOOL-012 (SRC-18): unaffected; re-checked against R-EDIT-005, R-TOOL-013 (SRC-18): unaffected |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.3 | 2026-11-26 | re-stamped with the items it cites after the audit's prose clarifications; no obligation changes (audit #51) |
| 0.10.0 | 2026-11-26 | Page created (ING-1) |
| 0.26.17 | 2026-12-16 | as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows |
| 0.26.4 | 2026-12-15 | as built (#190): a fit made while a frame waits to be measured is made again on the measured box, unless the view changed since (C16 new; TC-1: two tests; prose) |
| 0.25.9 | 2026-12-14 | as built (#167): a frame's width is measured as laid out at 100 %, whatever the zoom, so a fitted view stays fitted (C15 new; TC-1: a third test and settled fit checks; prose) |
| 0.23.11 | 2026-12-14 | as built (#138): a template keeps all its entry's rendering options, Blank takes the picker's pack, a failed index is tried again; the picker's keys and size (C8, C9) |
| 0.19.3 | 2026-11-29 | as built (#135): with the appearance both a frame keeps one rendering's width, the light and dark cells side by side in it (C14 new; TC-3 new; prose) |
| 0.14.5 | 2026-11-28 | as built (#90): the current section through session.currentSection and setCurrentSection (C16, notifying section), following its section and cleared by an undo removing it (C17); designer.run and canvas.editSectionName for New Section without a name (C14); deleting the last section of a document opened without sections removes the key (C15); TC-3 verifies C11-C17 |
| 0.14.0 | 2026-11-28 | SRC-21 answers (#85, #88, #90): the sapui5 ObjectPageLayout holds its header and AnchorBar; copies named <name>-copy; New Section and Delete Section |
| 0.13.23 | 2026-11-28 | as built (#44): the sections layer, its parts and the label inside the top-left corner (C1); newSection's frame size, place and result (C2); toJSON through session.saveView, other view keys kept (C4); saveView writes only a changed view (C6); grid snapping, minimum size and handles of a section drag (C7); moveSection, resizeSection, renameSection and the change of kind sections (C8); refusals, names need not be unique (C9); the rules in mockitdown/design (C10); TC-1 and TC-2 name their tests (IT-72) |
| 0.13.22 | 2026-11-28 | as built (#43): Enter or Space on a Mockups row, through setActive (C1); no mockup shown after the last is deleted (C2); labels, no shortcut, order and enabled states in session.commands (C4); the copy holds code, options and other keys, placed beside the mockup it copies, made active (C5); deleteMockup's next active mockup and undo (C6); refusals and the run argument mockup (C7); duplicateMockupName in mockitdown/design (C8); TC-1 and TC-2 name their tests (IT-71) |
| 0.13.21 | 2026-11-28 | as built (#42): label drag of 3 px or more through moveMockup, not in Preview (C1); per-axis nearest edge within 6 px over the 8-unit grid (C2); rename field part, Enter, Esc, leaving (C3); the empty-name refusal (C4); refusal beside the field, part rename-error (C5); placement with no active mockup, the new mockup active (C8); data-default-name and part name-warning (C9); undo and redo of a rename notify rename (C10); session.renameMockup, newMockup and measure (C11); rules in mockitdown/design (C12); TC-1 and TC-2 name their tests, TC-3 the unit rules (IT-70) |
| 0.13.20 | 2026-11-28 | as built (#41): frames with labels and natural widths (C1); zoom control part and steps about the centre (C3); fitSelection, fits clamped and centred (C4); Shift+wheel, minimap drag, no click after a pan (C6); minimap parts, bottom right (C7); CSS zoom above 200 % (C8); the designer's editor in the active frame, read-only frames, the canvas property (C9); click activates (C10); view from the document, mockitdown-view (C11); arithmetic in mockitdown/design (C12); editor outlines in a scaled canvas (C13); TC-1 and TC-2 name their tests (IT-69) |
| 0.12.12 | 2026-11-27 | re-checked with the items it cites after the #81 audit: unaffected (#81) |
| 0.11.0 | 2026-11-27 | re-checked against R-TOOL-003 (SRC-18): unaffected; re-checked against R-EDIT-007, R-TOOL-011 (SRC-18): unaffected; re-checked against R-TOOL-002, R-TOOL-012 (SRC-18): unaffected; re-checked against R-EDIT-005, R-TOOL-013 (SRC-18): unaffected |
| 0.10.8 | 2026-11-27 | re-checked after the renderer split: unaffected (#53) |
| 0.10.3 | 2026-11-26 | re-stamped with the items it cites after the audit's prose clarifications; no obligation changes (audit #51) |
| 0.10.0 | 2026-11-26 | Page created (ING-1) |
