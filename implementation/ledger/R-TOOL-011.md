---
requirement: R-TOOL-011
title: "The canvas: mockitdown-canvas"
status: implemented
version: 0.26.4
date: 2026-12-15
issue: 190
---

# R-TOOL-011 — The canvas: mockitdown-canvas

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.4 | 2026-12-15 | implemented | #190 | #fitTo (elements/canvas.ts) fits at once and, while a measuring is pending or the canvas is hidden, keeps the fit as #refit, which the end of #remeasure makes again on the measured boxes unless the view changed since or a drag is under way (C16); canvas.spec.mjs: two TC-1 tests that force the order (IT-69) | [The canvas](../narrative/architecture/canvas.md), [Testing](../narrative/testing.md) |
| 0.19.3 | 2026-12-14 | implemented | #167 | #remeasure (elements/canvas.ts) reads the frames' widths with their CSS zoom lifted, as laid out at 100 %, and puts it back before the next rendering step: a frame's box and a fitted view no longer change with the zoom of the last measuring (C15); canvas.spec.mjs: fit checks wait for the settled canvas, a third TC-1 test (IT-69) | [The canvas](../narrative/architecture/canvas.md), [Testing](../narrative/testing.md) |
| 0.13.20 | 2026-11-29 | implemented | #135 | naturalWidth (elements/canvas.ts) gives one cell's width, the widest device --mkd-w or fit frame's own max-content width, no longer the cells' sum plus the gap: in Preview with Both a frame keeps its Light width, the light and dark cells side by side in it (C14); canvas.spec.mjs TC-3 (IT-69) | [The canvas](../narrative/architecture/canvas.md), [Testing](../narrative/testing.md) |
| 0.12.12 | 2026-11-28 | implemented | #41 | mockitdown-canvas (elements/canvas.ts) over design/canvas.ts (clampZoom, stepZoom, zoomAt, fitView, zoomRendering, minimapMapping): frames at x, y with labels and natural widths, the designer's editor in the active frame, read-only mockups elsewhere, a click activates; Cmd/Ctrl+wheel, pinch, Cmd/Ctrl+plus/minus/0/1, Shift+2, fit, reveal; wheel, space-drag, middle-drag and minimap pans; transform up to 200 %, CSS zoom above; mockitdown-view; the designer's canvas and zoom control; the editor's scale; IT-69 | [The canvas](../narrative/architecture/canvas.md), [The designer element](../narrative/architecture/designer.md), [The editor element](../narrative/architecture/editor.md), [Testing](../narrative/testing.md) |
