---
requirement: R-EDIT-006
title: The design session and its events
status: implemented
version: 0.24.3
date: 2026-12-14
issue: 158
---

# R-EDIT-006 — The design session and its events

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.24.3 | 2026-12-14 | implemented | #158 | designer.spec.mjs: the outside outline has flex none, so the page's full column leaves it its 12rem (TC-2); no change in the code | [Testing](../narrative/testing.md) |
| 0.13.23 | 2026-11-28 | implemented | #90 | the notification kind section {section} (C4, C5) | [Sections and the saved view](../narrative/architecture/sections.md) |
| 0.13.9 | 2026-11-28 | implemented | #44 | change notifications of kind sections (empty mockup and code) for the section commands and their undo and redo. | [Sections and the saved view](../narrative/architecture/sections.md), [Design documents and the design session](../narrative/architecture/design.md) |
| 0.13.9 | 2026-11-28 | implemented | #30 | session.insert(code, parent, index) (C20) and session.move(nodes, parent, index) (C21); drop API childrenOf, isContainer, dropPosition, checkDrop, drop | [Design documents and the design session](../narrative/architecture/design.md), [Drag and drop](../narrative/architecture/drag-drop.md) |
| 0.13.8 | 2026-11-28 | implemented | #29 | DesignSession.insert(code, parent?): last child of the first selected node, else the end of the top level; change, insert, select of the new node (C20); unit test | [Design documents and the design session](../narrative/architecture/design.md), [The gallery element](../narrative/architecture/gallery-element.md) |
| 0.13.6 | 2026-11-28 | implemented | #27 | typescript/src/elements/designer.ts dispatches every select, change, insert, rename and diagnostics notification of its session once, as bubbling composed events from the designer, components inside it joining its session (C7, C8, C11; TC-2 in designer.spec.mjs); typescript/src/design/session.ts: session.delete() removes the selection as one change and selects the next sibling, else the previous one, else the parent, through applyOp(op, select) and bodySiblings in core/syntax/edit.ts (C19; design-session.test.ts TC-1); IT-55 | [Design documents and the design session](../narrative/architecture/design.md), [The designer element](../narrative/architecture/designer.md), [Testing](../narrative/testing.md) |
| 0.13.3 | 2026-11-28 | partial | #26 | typescript/src/elements/outline.ts: mockitdown-outline joins the nearest mockitdown-designer's session, else its host's session property, else an own session over an empty document (C11), and dispatches the DESIGN_EVENTS of an own session only (C7, C8 for the outline). Not yet: the designer's own dispatch and TC-2 (#E8) | [The outline element](../narrative/architecture/outline.md), [Design documents and the design session](../narrative/architecture/design.md) |
| 0.13.3 | 2026-11-28 | partial | #25 | typescript/src/elements/editor.ts: mockitdown-editor joins the nearest mockitdown-designer's session, else its host's session property, else one of its own (C11), and dispatches the DESIGN_EVENTS of a session of its own only, as bubbling composed CustomEvents with the notification's detail (C7, C8 for the editor); editor.spec.mjs. Not yet: the designer's own dispatch and TC-2 (#E8) | [The editor element](../narrative/architecture/editor.md), [Design documents and the design session](../narrative/architecture/design.md) |
| 0.13.3 | 2026-11-28 | partial | #24 | typescript/src/design/session.ts: DesignSession with the document, active mockup, selection, hover, last valid tree and diagnostics per mockup; apply, setCode, setOptions, moveMockup, select, hover, setActive, nodeFor, subscribe; one notification per state change, insert after an insert op; DESIGN_EVENTS; design-session.test.ts (TC-1), IT-52. Not yet: the components' DOM events (C7, C8, C11, TC-2) | [Design documents and the design session](../narrative/architecture/design.md), [Testing](../narrative/testing.md) |
