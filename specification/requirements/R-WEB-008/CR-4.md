---
id: R-WEB-008.CR-4
target: R-WEB-008
kind: revision
version: 0.20.0
date: 2026-11-29
issue: "#136"
summary: "designer drag selection, the left column's split and new mockups from templates (#136, #137, #138; SRC-27)"
from: aea963f60957
to: ad9b4caed030
---

## Clauses

@ C6 edit
~ The TypeScript project MUST include the help page `pages/designer-help.html`, using `pages/chrome.css`, with a link back to the demo and one section, each with an `id` and an `h2`, in this order, for: the designer's [-parts-]{+parts, the panels' resizers and the split between the outline and the gallery+} (`parts`); the canvas, its panning, zooming and minimap (`canvas`); mockups and frames,{+ the Add button and the template picker,+} new, duplicate, delete, rename, move (`mockups`); sections, new, delete, rename, move, resize, the current section (`sections`); selecting, by click, range and toggle selection, the outline and the breadcrumb (`selecting`); editing in the inspector, its arguments, variant and state, modifiers, identity and the mockup's options (`inspector`); editing the structure, delete, duplicate, cut, copy, paste, move, wrap, unwrap, convert and extract (`editing`); adding elements from the gallery, search, Add, dragging onto the canvas or the outline, the first-text field (`gallery`); the Commands menu and the right-click menu with their inline prompt, R-TOOL-003.C19-C22 (`commands-menu`); commands and shortcuts (`commands`); undo and redo (`undo`); Preview (`preview`); the code view (`code-view`); diagnostics (`diagnostics`); and saving work, the browser keeping edits, Save, Open, Reset (`saving`).
@ C12 insert after V1
+ The demo's `mockitdown-designer` MUST set `templates-href` to the published patterns index (`../shared/patterns/index.json` from `pages/`), so that its template picker (R-TOOL-015) offers the gallery's example patterns, served from the same folder as the demo (C8).

## Files

(none)
