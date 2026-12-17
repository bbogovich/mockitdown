---
requirement: R-TOOL-003
title: The composite designer and its test page
status: implemented
version: 0.27.6
date: 2026-12-16
issue: 234
---

# R-TOOL-003 — The composite designer and its test page

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.6 | 2026-12-16 | implemented | #234 | The designer's rendered waits for its inspector (and, as before, its gallery), as C17 now says | [The designer element](../narrative/architecture/designer.md) |
| 0.26.17 | 2026-12-16 | implemented | #198 | C10: the toolbar shows the platform's name, on one line, whole in its tooltip (#198) | [The designer element](../narrative/architecture/designer.md) |
| 0.23.10 | 2026-12-14 | implemented | #138 | New Mockup in the Commands menu opens the template picker (C22) | [The designer element](../narrative/architecture/designer.md), [New mockups from templates](../narrative/architecture/templates.md) |
| 0.23.10 | 2026-12-14 | implemented | #137 | The split between the outline and the gallery (C2, C3, C23, C24): makeSplitResizable, clampSplit, shownSplit and drawSplitValue in designer-layout.ts, part split-resizer, layout.left.split; IT-55 TC-5 in designer-split.spec.mjs | [The designer element](../narrative/architecture/designer.md), [Testing](../narrative/testing.md) |
| 0.19.1 | 2026-11-29 | implemented | #135 | C9: Preview with Both shows every mockup without overlap, each canvas frame keeping one rendering's width (R-TOOL-011.C14) | [The canvas](../narrative/architecture/canvas.md) |
| 0.18.0 | 2026-11-29 | implemented | #132 | The commands menu (C19-C22): designer-commands.ts (DesignerCommands), the Commands button, the right-click / Shift+F10 / ContextMenu menu on the canvas and the outline, keyboard navigation, the inline prompt filled from session.commandChoices; IT-80 | [The designer element](../narrative/architecture/designer.md), [Testing](../narrative/testing.md) |
| 0.17.0 | 2026-11-28 | implemented | #129 | C18: help-href attribute and helpHref property; a Help link (a, part help) appended as the toolbar's last item while non-empty, removed when empty (drawHelp in designer-toolbar.ts); IT-55 TC-3 | [The designer element](../narrative/architecture/designer.md), [Testing](../narrative/testing.md) |
| 0.13.19 | 2026-11-28 | implemented | #41 | Design and Preview modes on the canvas (canvas property); Preview sets the canvas's preview attribute, its list reveals frames, the appearance toggle sets the canvas's appearance; the zoom control (part zoom) | [The designer element](../narrative/architecture/designer.md), [The canvas](../narrative/architecture/canvas.md) |
| 0.13.18 | 2026-11-28 | implemented | #40 | the status bar's diagnostic count is a button opening the diagnostics list (C12) | [The designer element](../narrative/architecture/designer.md), [The diagnostics list](../narrative/architecture/diagnostics-list.md) |
| 0.13.18 | 2026-11-28 | implemented | #39 | Code mode's code view editable, joined by CodeSync (C15) | [The designer element](../narrative/architecture/designer.md) |
| 0.13.17 | 2026-11-28 | implemented | #38 | Code mode shows the active mockup's code and diagnostics in a read-only mockitdown-code (C15) | [The designer element](../narrative/architecture/designer.md), [The code view element](../narrative/architecture/code-view.md) |
| 0.13.8 | 2026-11-28 | implemented | #29 | the gallery panel holds mockitdown-gallery, joined on open, given import-base and awaited by rendered (C16) | [The designer element](../narrative/architecture/designer.md) |
| 0.13.6 | 2026-11-28 | implemented | #27 | typescript/src/elements/designer.ts: mockitdown-designer owns a DesignSession (a new one per open) that its outline and editor join; toolbar (Design/Preview/Code radio group, Outline and Properties toggles, mockup name, pack and device), 240 px left column (outline over a gallery placeholder), view, 260 px properties placeholder, status bar (diagnostic count, breadcrumb of crumb buttons); resizable (drag, arrow keys, 120-640 px) and collapsible panels, layout property; slots toolbar/outline/gallery/view/inspector/status, slotted elements given the session; open(json)/document/toJSON() with DesignOpenError; mode attribute (unknown = design), Preview with mockitdown-mockup per mockup, mockups list and Light/Dark/Both toggle, Code mode read-only code; Delete/Backspace in the outline or view through session.delete(); dispatches the session's events once each. pages/designer.html with designer-sample.mkdesign; designer.spec.mjs (TC-1, TC-2), IT-55 | [The designer element](../narrative/architecture/designer.md), [Design documents and the design session](../narrative/architecture/design.md), [Testing](../narrative/testing.md) |
