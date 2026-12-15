---
title: The canvas
impl_version: 0.3.183
status: draft
updated: 2026-12-15
page_id: IMPL.CANVAS
---

# The canvas

Realizes **A-WEB-5** (P1: `mockitdown-canvas`; K1 its own shadow root; K2 no editing rule) and implements
**R-TOOL-011** C1 to C13 (#41): every mockup of a design document as a frame on an infinite canvas,
zoomed from 10 % to 400 % and panned with the mouse, the trackpad, the keyboard, a zoom control and a
minimap. It is [the designer](designer.md)'s view in Design and Preview modes (C9, R-TOOL-003.C9), with
the designer's [editor](editor.md) in the active mockup's frame. Moving frames by their labels,
renaming them in place and placing new mockups (R-TOOL-012) are on [Mockup frames](frames.md).

## Data flow

```mermaid
flowchart LR
  s["DesignSession"] -- "change · rename · active · diagnostics" --> c["mockitdown-canvas"]
  c -- "frame per mockup: x, y, label" --> w["world (transform)"]
  w --> fa["active frame: slot → designer's mockitdown-editor"]
  w --> fo["other frames: mockitdown-mockup (read-only)"]
  i["wheel · pinch · keys · space/middle drag · minimap"] --> c
  c -- "zoomAt · stepZoom · fitView · minimapMapping" --> g["design/canvas.ts"]
  g -- "view {zoom, x, y}" --> c
  c -- "zoomRendering: transform ≤ 2, CSS zoom above" --> w
  c -- "mockitdown-view {zoom, x, y}" --> d["designer: zoom control"]
  d -- "zoom = step · fit()" --> c
  fo -- "click: setActive(name)" --> s
  c -- "label drag: moveMockup · double-click: renameMockup · measure" --> s
```

## Files

| File | What it holds |
|---|---|
| `typescript/src/design/canvas.ts` | the view arithmetic, no DOM: `ZOOM_MIN`, `ZOOM_MAX`, `ZOOM_STEPS`, `FIT_MARGIN`, `TRANSFORM_MAX`, `clampZoom`, `stepZoom`, `zoomAt`, `centreAt`, `fitView`, `unionBox`, `viewBox`, `zoomRendering`, `minimapMapping`, `toMinimap`, `fromMinimap` (`CanvasView`, `CanvasBox`, `MinimapMapping`) |
| `typescript/src/elements/canvas.ts` | `CanvasElement` (`CANVAS_TAG`, `CANVAS_ATTRIBUTES`, `VIEW_EVENT`, and `MINIMAP_WIDTH`, `MINIMAP_HEIGHT` re-exported): `session`, `zoom`, `view`, `frames`, `rendered`, `fit()`, `reveal(name)`, `fitSelection()`; the frames, their measuring (`naturalWidth`), the view and the input |
| `typescript/src/elements/canvas-css.ts` (#95) | `CANVAS_CSS`, the canvas's shadow-root style sheet, specific to the canvas |
| `typescript/src/elements/canvas-minimap.ts` (#95) | `MINIMAP_WIDTH`, `MINIMAP_HEIGHT` and `CanvasMinimap`: the minimap's frames and viewport rectangle (`draw`, `queue` at the next animation frame) and its drag, reading the canvas and setting its view through `MinimapHost` |
| `typescript/src/elements/canvas-sections.ts` (#95) | `CanvasSections`, the sections layer and its drag (see [Sections and the saved view](sections.md)), and `MOVE_THRESHOLD` |
| `typescript/src/elements/canvas-rename.ts` (#95) | `CanvasRename`, the inline rename field on a frame's or a section's label (see [Mockup frames](frames.md)) |
| `typescript/src/elements/designer.ts` | the canvas in the `view` slot holding the editor, the `canvas` property, the zoom control (part `zoom`), Preview mode through the canvas's `preview` attribute, the list revealing frames, the appearance toggle as the canvas's `appearance` |
| `typescript/src/elements/editor.ts`, `editor-geometry.ts` | `#scale` (`scaleOf`): client pixels per CSS pixel of the editor, so its outlines, text field and drop marks stay on their elements in a scaled canvas (C13) |
| `typescript/src/elements/define.ts`, `src/mockitdown.ts`, `src/design/index.ts` | the tag defined and exported; the arithmetic exported from `mockitdown/design` |

## How it works

- **The view** (C2, C11): `{zoom, x, y}`, `(x, y)` being the canvas point at the viewport's top left
  corner, so a canvas point `c` is drawn at `(c - x) × zoom`. It starts as the document's `view` when the
  canvas joins a session (`documentView`); the canvas never writes it back itself, the designer's `toJSON()` does through `session.saveView` when it differs ([Sections and the saved view](sections.md), R-TOOL-014.C4). Every change goes through `#setView`, which clamps
  the zoom, redraws and dispatches `mockitdown-view`; the designer redraws its zoom control from it.
- **Frames** (C1, C9, C10): `#draw` reconciles one `div` per mockup (part `frame`, `data-mockup`) in
  document order inside the world, at `left: x; top: y`. With the `preview` attribute absent, the active
  mockup's frame holds the canvas's `<slot>`, so the canvas's child (the designer's editor, which stays
  in the designer's shadow root) is shown there; every other frame holds a `mockitdown-mockup` whose
  attributes are the fence options of `mockupOptions`, the canvas's `appearance` and its bases, and
  whose code is set only when it changed. A click on an inactive frame calls `session.setActive`.
- **Widths** (C1): a rendering's figure is an inline-size container whose device frames shrink to fit
  it, so its natural width is 0. After every redraw and every `diagnostics` notification (a render the
  change caused), `#remeasure` waits a microtask (so the editor has seen the same notification), awaits
  every frame's `rendered` and sets the frame's width to the rendering's natural width: one cell's
  `--mkd-w` device width, or a fit frame's laid-out width (`max-content`, so the same however narrow
  its cell), the widest when there are several. With the appearance `both` (C14) the two cells share
  that width side by side, each at about half size (R-APP-003.C2), and two fit cells wrap one below the
  other; summing the cells and the gap, as before #135, made the frame twice as wide at the same `x`, so
  it covered its neighbour and left its section. A hidden canvas is not measured; the resize observer
  measures again when it is shown. The widths are read at 100 % (C15, #167): above 200 % `#remeasure`
  clears every frame's CSS `zoom`, reads all the widths in one forced layout and puts the zoom back
  before the next rendering step, so nothing is drawn unzoomed and no resize is observed. Read at the
  zoom, text lays out slightly differently (the canvas test's Inbox is 97.5 px wide at 100 %, 97 px at
  300 %), so a frame's box changed with the zoom of its last measuring and a view fitted before it was
  left off centre.
- **Drawing the zoom** (C8): `zoomRendering(z)` gives `{transform: z, layout: 1}` up to 200 % and
  `{transform: 1, layout: z}` above it. The world gets `translate(-x·z, -y·z) scale(transform)`; each
  frame gets the CSS `zoom` `layout`, which lays it out again at that size (a frame's `left`/`top` are
  multiplied by its zoom, so the positions hold). `--mkd-canvas-zoom` on the world keeps the labels and
  the active outline at the same size on the screen.
- **Input** (C3, C4, C6): `wheel` (not passive) zooms with Cmd/Ctrl (a pinch arrives as Ctrl+wheel in
  Chromium) by `e^(-0.005 · deltaY)`, the delta capped at ±60 per event, about the pointer; otherwise it
  pans by the deltas over the zoom (lines × 16 px; Shift turns a vertical wheel horizontal). Safari's
  `gesturechange` scales the zoom the gesture began with. Keys on the canvas (so also from the editor
  inside it), never in a text field: Cmd/Ctrl+`=`/`+` and `-` step about the centre, Cmd/Ctrl+0 fits,
  Cmd/Ctrl+1 is 100 %, Shift+Digit2 calls `fitSelection`, Space held arms a pan. A capturing
  `pointerdown` on the host takes a middle press, or a left press with Space held, before the editor sees
  it, captures the pointer and pans; the click after a left pan is swallowed.
- **Fitting** (C4, C5): `fit()` fits the union of the frames' boxes (`#boxes`: position and
  `offsetWidth`/`offsetHeight`, which are layout sizes, unaffected by transforms and CSS zoom);
  `reveal(name)` one frame, throwing `there is no mockup named "…"`; `fitSelection()` the union of the
  selected nodes' elements in the slotted editor's shadow root (`data-mkd-node`, `data-mkd-derived`),
  converted from client to canvas coordinates, else the active frame. `fitView` clamps, so a small
  element ends at 400 %, centred.
- **A fit while a measuring is pending** (C16, #190): the three go through `#fitTo(read)`, where `read`
  gives the box. It fits at once and, while `#unmeasured` is set (from `#remeasure`'s call until its
  latest run has set the widths) or the viewport has no width, keeps `read` as `#refit`; the end of
  `#remeasure` calls `#fitTo` with it again, before `canvas.rendered` resolves. `read` finds a frame by
  its element, so a rename in between does not matter, and an element by the node ids selected at the
  fit. `#setView` clears `#refit`, so any later view (set, panned, zoomed) wins, and so does joining
  another session; it is dropped too when a pan, a label, section or minimap drag or a pinch is under
  way, which goes on from the view it started at.
- **The minimap** (C7): 160 × 110 px in the bottom right corner; `minimapMapping` scales the union of
  the frames and the viewport's box into it. A press outside the viewport rectangle centres the view
  there; a press anywhere then drags, the mapping frozen until release, panning by the distance over the
  scale. It is redrawn with the view and, through a resize observer, when a frame or the viewport
  changes size.
- **The modules** (#95): `canvas.ts` builds the shadow root with `CANVAS_CSS` and creates a
  `CanvasSections` (its layer first in the world, its listeners on the world before the frame labels'),
  a `CanvasMinimap` on the minimap element and a `CanvasRename`, each given a host object of closures
  over the element (its session, view, boxes, frames, the rename field). None imports `canvas.ts`, and
  none is exported from the package; every change still goes to the session (A-WEB-5.K2).
- **The editor in a canvas** (C13): the editor measures `k` = its overlay's client width over its
  `offsetWidth` (1 outside a canvas) and divides every client-rectangle offset and size by it; its
  outline borders and size tags are divided by `--mkd-editor-scale` so they keep their screen size.

## Use

```js
import { fitView, zoomAt } from "mockitdown/design";
designer.canvas.zoom = 2;              // about the viewport's centre
designer.canvas.fit();                 // all frames, 40 px margins
designer.canvas.reveal("Inbox");       // centre and fit; throws for an unknown name
canvas.addEventListener("mockitdown-view", (e) => status(e.detail.zoom));
```

## Tests

IT-69: `typescript/tests/unit/canvas.test.ts` (the arithmetic with hand-computed values) and
`typescript/tests/browser/canvas.spec.mjs` (TC-1 and TC-2 on `pages/designer.html` with three mockups).
TC-1's fit checks read the canvas once it has settled (`rendered`, two animation frames, `rendered`),
and a third TC-1 test measures the frames at 300 % and 400 % against 100 % (#167). Two more run a code change and a fit in one task, so the measuring is always
pending at the fit (#190). IT-55's Preview
check reads the previews from the canvas's frames. See [Testing](../testing.md).

## Debugging

- A frame is 0 px wide or clipped: `#remeasure` found no laid-out rendering (the canvas hidden, or the
  rendering not done); `canvas.frames` shows the boxes, `await canvas.rendered` waits for the measuring.
- A fitted view drifts off centre by about a unit times the zoom after a redraw: a frame's width was
  read at a layout zoom other than 100 % (see Widths); `canvas.frames` before and after
  `await canvas.rendered` shows the box that changed.
- `mockitdown-view` comes twice after one fit: the first is on the boxes before the pending measuring, the
  second on the measured ones (C16).
- Outlines are offset from their elements: the editor's `#scale` reads its overlay; a host stylesheet
  changing the overlay's box breaks the ratio.
- Ctrl+plus zooms the page instead: the focus is outside the canvas (the keys are the canvas's own;
  click on it first).
- The view jumps on `open`: the canvas takes the new document's `view`.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.57 | 2026-11-28 | Page written: `mockitdown-canvas`, the arithmetic in `design/canvas.ts`, the designer's canvas, zoom control and Preview on the canvas, the editor's scale, IT-69 (#41) |
| 0.3.58 | 2026-11-28 | Labels drag and rename their frames, the canvas measures frames for `session.measure`; see [Mockup frames](frames.md) (#42) |
| 0.3.60 | 2026-11-28 | The view is written back by the designer's `toJSON()` through `session.saveView`, and sections are drawn behind the frames; see [Sections and the saved view](sections.md) (#44) |
| 0.3.65 | 2026-11-28 | The session found and subscribed to through the shared `SessionLink` (`session-link.ts`): `leaving` releases `measure` and closes a rename, `joined` sets `measure`, restores the view and redraws (#89) |
| 0.3.74 | 2026-11-28 | `elements/canvas.ts` split: the style sheet into `canvas-css.ts`, the minimap into `canvas-minimap.ts`, the sections into `canvas-sections.ts`, the rename field into `canvas-rename.ts`; canvas.ts 763 lines (was 1085), behaviour unchanged (#95) |
| 0.3.75 | 2026-11-28 | The editor's scale computed by `scaleOf` in `editor-geometry.ts` (#96) |
| 0.3.92 | 2026-11-29 | A frame takes one cell's width (`naturalWidth`), so with the appearance Both the light and dark cells share it and no frame covers its neighbour (R-TOOL-011.C14) (#135) |
| 0.3.135 | 2026-12-14 | `naturalWidth` and the options' attributes moved to `elements/rendering.ts`, shared with the template picker; behaviour unchanged (#138) |
| 0.3.160 | 2026-12-14 | Frame widths are read at 100 %: `#remeasure` lifts the frames' CSS `zoom` while it measures, so a frame's box and a fitted view no longer change with the zoom of the last measuring (R-TOOL-011.C15); TC-1's fit checks wait for the settled canvas (#167) |
| 0.3.183 | 2026-12-15 | A fit made while a frame's measuring is pending, or while the canvas is hidden, is made again on the measured boxes, unless the view changed since: `#fitTo`, `#refit` (R-TOOL-011.C16) (#190) |
