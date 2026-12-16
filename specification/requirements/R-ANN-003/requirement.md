---
id: R-ANN-003
title: Overlay placement and free positioning
status: active
version: 0.26.18
rev: 7
page: ANN.1
slot: reqs
order: 999
source: [SRC-4, SRC-12]
constrained_by: [A-REND-1]
decisions: [ADR-15]
reverse_engineered: true
hash: 8f36026826a4
refs: [R-ANN-001, R-ANN-002]
pins: [specification@0.26.26]
---

C1: The renderer MUST attach annotation marks (R-ANN-001, R-ANN-002) to the modified view's own root element — not a wrapper — so the view keeps its place in its parent's layout; only a void root element (an image) MAY be wrapped.
C2: The renderer MUST name the decorated element as a CSS anchor (unique within the page) and draw its marks twice: in a screen-level layer positioned with CSS anchor positioning, and in a layer inside the element used only where anchor positioning is unsupported.
C3: Marks created inside an overlay layer (a modal dialog, a presented alert, confirmation dialog, sheet, cover, popover or inspector) and the marks of an overlay itself (a dialog, toast or floating action button) MUST be emitted after that layer, so their anchors precede them.
C4: `.position(x:y:)` MUST place the view's centre at (x, y) points in its nearest positioned container (canvas, z-stack, screen); `.position` without coordinates MUST warn and be ignored; `.rotationEffect(.degrees(n))` MUST rotate the view; `.zIndex(n)` MUST order overlapping views; canvas, z-stack, card and presented containers MUST isolate the stacking of their children.
C5: The anchor name MUST be `--mkd-<p>-<n>`, `<p>` being the first six hexadecimal digits of the SHA-1 of the pack id, a line feed and the block source (UTF-8), and `<n>` counting the figure's decorated elements from 1 in render order.
V1: A callout on a row inside a clipped list is fully visible in a browser with anchor positioning.
C6: A mark on a view inside a dialog MUST be drawn at that view, in browsers with and without CSS anchor positioning; the fallback layer of C2 MUST be positioned within the dialog, not within the screen.
