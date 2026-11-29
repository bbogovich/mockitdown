---
id: SRC-25
title: "Answer: the designer offers its own commands menu"
recorded: 2026-11-28
---

The developer's answer of 2026-11-28 to the question on issue #130 (comment 1), which asked how a visitor
of the designer demo reaches the seven commands that have no shortcut and no button (New Mockup,
Duplicate Mockup, Delete Mockup, New Section, Delete Section, Convert To…, Extract Component…). The
options offered were a commands menu in the demo page's top bar, a commands menu built into
`mockitdown-designer`, or no menu.

<a id="answer"></a>

> Menu in the designer

How it is read (recorded with the change, 2026-11-28):

- **Where** (`#where`): `mockitdown-designer` itself offers the menu — a Commands button in its toolbar
  and the same menu on a right-click in the canvas and the outline — so every application that embeds the
  designer reaches every command, not only the demo.
- **What** (`#what`): every entry of `session.commands`, in its order, each with its label and shortcut,
  disabled while its `enabled` state is false.
- **Arguments** (`#arguments`): commands that need a name (Wrap in Stack, Convert To…, Extract
  Component…) ask for it in a small inline prompt in place of the menu; New Section opens the inline
  name field the designer already has (R-TOOL-014.C14). Decided with the change; no further question.
- **Hosts** (`#hosts`): a host may still add its own menus through `designer.run` (R-EDIT-009.C8).
