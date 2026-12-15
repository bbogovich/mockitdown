---
requirement: R-REND-014
title: Shape framing
status: implemented
version: 0.25.22
date: 2026-12-15
issue: 180
---

# R-REND-014 — Shape framing

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.25.22 | 2026-12-15 | implemented | #180 | No change in the renderer: the browser test of C10 in every pack leaves out a pack whose Group is its own element (mantine) | [Mantine — `shared/packs/mantine/`](../narrative/architecture/mantine.md), [Testing](../narrative/testing.md) |
| 0.25.7 | 2026-12-14 | implemented | #161 | C10: the base stylesheet's rules for a stack's children reach through a Group and a Group in a Group (display: contents), so a ZStack layers them in its alignment and an HStack or VStack lays them out as its own; IT-17 inspectGroupedStacks in every pack | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.25.6 | 2026-12-14 | implemented | #160 | base pack.css: min-width: 0 / min-height: 0 on each axis the inline style gives a length for, above a pack's .mkd-shape[data-el]; the paint pictures and the iPad page dots drawn as thin as their code; IT-17 lines of 1 and 4 points in every pack | [Rendering](../narrative/architecture/render.md), [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.24.4 | 2026-12-14 | implemented | #157 | base pack.css: a shape with a frame takes the stack's alignment (align-self: auto), an axis without one is filled (flex 1 1 auto along the stack, width 100% in a ZStack), read from the inline width: and height:; style.py and style.ts write no inline flex for a shape framed on one axis; news-terminal without its Spacers; corpus shape-frame-*; IT-17 | [Rendering](../narrative/architecture/render.md), [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
| 0.8.3 | 2026-11-25 | implemented | #9 | base pack.css: Circle is a size container whose ::before is a min(100cqw,100cqh) disc centred in the frame; Ellipse border-radius 50%, Capsule 9999px; a circle's .stroke()/.shadow() go to --mkd-shape-stroke and filter: drop-shadow (style.py/style.ts _is_circle); Ellipse in .background(in:)/.clipShape() 50%; sketch pack no longer wobbles circle/ellipse/capsule; IT-17 shape geometry in every pack | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
