---
id: F-22.CR-1
target: F-22
kind: additive
version: 0.18.0
date: 2026-11-29
issue: "#132"
summary: "#132: the designer's own commands menu (toolbar and right-click on canvas and outline) for every session command, inline prompts for wrap, convert and extract; R-EDIT-009.C8 lets a host add menus too; F-22.C8/AC7; R-WEB-008.C6 names the menus (SRC-25)"
from: 27e844c635c1
to: 481f4dcc2bbf
---

## Clauses

@ meta.source
- [SRC-24]
+ [SRC-24, SRC-25]
@ C8 insert after C7
+ Every command the designer offers can be run from a Commands menu in the designer's toolbar and from the same menu on a right-click in the canvas and the outline, a command that needs a name asking for it in place; so a command without a keyboard shortcut is reachable in the demo and in any application embedding the designer.
@ AC7 insert after AC6
+ In the designer demo a visitor makes, duplicates and deletes a mockup, makes and deletes a section, and converts and extracts an element using only the Commands menu or the right-click menu; a command that cannot apply to the selection is shown disabled.

## Files

(none)
