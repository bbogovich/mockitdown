---
id: R-WEB-008.CR-2
target: R-WEB-008
kind: revision
version: 0.18.0
date: 2026-11-29
issue: "#132"
summary: "#132: the designer's own commands menu (toolbar and right-click on canvas and outline) for every session command, inline prompts for wrap, convert and extract; R-EDIT-009.C8 lets a host add menus too; R-WEB-008.C6 names the menus (SRC-25)"
from: b80e552fc09d
to: a5a93c403bfe
---

## Clauses

@ meta.source
- [SRC-24]
+ [SRC-24, SRC-25]
@ C6 edit
~ The TypeScript project MUST include the help page `pages/designer-help.html`, using `pages/chrome.css`, with a link back to the demo and one section, each with an `id`, for: the canvas (panning, zooming, the minimap); mockups and frames (new, duplicate, delete, rename, move); sections (new, delete, rename, move, resize, the current section); selecting (click, range and toggle selection, the outline, the breadcrumb); editing (the inspector's arguments, variant and state, modifiers, identity and the mockup's options; delete; wrap, unwrap, convert and extract); adding elements from the gallery (search, Add, dragging onto the canvas or the outline, the first-text field); the code view; commands and [-shortcuts;-]{+shortcuts (the Commands menu and the right-click menu, R-TOOL-003.C19);+} undo and redo; Preview; diagnostics; and saving work (the browser keeps edits, Save, Open, Reset).

## Files

(none)
