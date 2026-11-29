---
id: R-EDIT-009.CR-9
target: R-EDIT-009
kind: revision
version: 0.18.0
date: 2026-11-29
issue: "#132"
summary: "#132: the designer's own commands menu (toolbar and right-click on canvas and outline) for every session command, inline prompts for wrap, convert and extract; R-EDIT-009.C8 lets a host add menus too; R-WEB-008.C6 names the menus (SRC-25)"
from: 098dc2507b4c
to: 01489d4e29a1
---

## Clauses

@ meta.source
- [SRC-21, SRC-12, SRC-16]
+ [SRC-21, SRC-12, SRC-16, SRC-25]
@ C8 edit
~ `session.commands` MUST list every command of the session (delete, duplicate, cut, copy, paste, move up, move down, wrap, unwrap, convert, extract component, new mockup, duplicate mockup, delete mockup, new section, delete section, undo and redo, R-TOOL-013.C4, R-TOOL-014.C13) with its name, label, shortcut (`Mod` for Cmd/Ctrl, null for none) and whether it is enabled for the current selection (wrap for a `VStack`, convert for one selected element of the pack), and `session.run(name, args)` MUST run one, with `{name}` for wrap, convert and extract component, `{text}` for paste `{mockup}` for duplicate mockup and delete mockup, `{name}` for new section and `{section}` for delete section, refusing an unknown [-name,-]{+name;+} [-so-]{+the+} [-that-]{+designer+} [-a-]{+offers+} [-host-]{+every+} [-can-]{+one+} [-offer-]{+of+} them in its own [-menus.-]{+commands menu (R-TOOL-003.C19–C22), and a host MAY add its own menus through `session.run` or `designer.run`.+}

## Files

(none)
