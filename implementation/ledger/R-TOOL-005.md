---
requirement: R-TOOL-005
title: Drag and drop onto the outline and the view
status: implemented
version: 0.23.9
date: 2026-12-14
issue: 136
---

# R-TOOL-005 — Drag and drop onto the outline and the view

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.23.9 | 2026-12-14 | implemented | #136 | C13: guardSelection in drag.ts keeps page text from being selected from the press on (root user-select with its -webkit- form, selectstart, the selection cleared); C7: a lost focus or release ends the drag; -webkit-user-select on cards and rows; drag-drop.spec.mjs TC-3 | [Drag and drop](../narrative/architecture/drag-drop.md), [Testing](../narrative/testing.md) |
| 0.13.10 | 2026-11-28 | implemented | #31 | C5: a dropped card is the sample's call of R-TOOL-006.C1 | [Drag and drop](../narrative/architecture/drag-drop.md), [New elements](../narrative/architecture/new-elements.md) |
| 0.13.9 | 2026-11-28 | implemented | #30 | Pointer drag and drop (typescript/src/elements/drag.ts): gallery cards onto the outline and the editor, outline rows within the outline; row-third and insertion-bar indicators, refusals with not-allowed and the reason; drops through session.drop; drag-drop.spec.mjs (TC-1, TC-2), IT-58 | [Drag and drop](../narrative/architecture/drag-drop.md), [The outline element](../narrative/architecture/outline.md), [The editor element](../narrative/architecture/editor.md), [The gallery element](../narrative/architecture/gallery-element.md), [Testing](../narrative/testing.md) |
