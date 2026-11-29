---
id: SRC-27
title: "Prompt: designer drag selection, a resizable left split, and new mockups from templates"
recorded: 2026-11-29
---

The developer's prompt of 2026-11-29, verbatim.

<a id="prompt"></a>

> designer - drag text select needs to be disabled when a user is dragging an element.  Currently if a user tries to drag a control from the lower left panel into the canvas, the text highlights across the page due to drag selection.  Split pane between outline view and control selection needs to be resizeable.  Adding a new mockup is non-obvious.  There should be an add button in the mockups panel.  Creating a new mockup should allow selection from prebuilt templates with common app design layouts, rarely would someone want to start completely from scratch.

<a id="reading"></a>

How it is read (recorded with the change, 2026-11-29):

- **Drag selection** (`#drag`): a bug against R-TOOL-005. A drag from the gallery, the outline or any
  other source started by the shared drag module must never select text in the page, while it is armed
  or running. Text fields and the code view still select text when no drag is in progress.
- **Left split** (`#split`): the outline and the gallery share the left column; the boundary between
  them is a resizer, dragged or moved with the keyboard, clamped, and kept in the designer's `layout`
  like the side panels' widths (R-TOOL-003).
- **Add button** (`#add`): the outline's Mockups tab gets a visible Add (+) button that starts a new
  mockup.
- **Templates** (`#templates`): a new mockup is chosen from a picker of templates — the example patterns
  the gallery already shows for the active mockup's pack (its own first, then the shared ones, with the
  pack's omissions and variants honoured) — with Blank first for the rare empty start. The Commands
  menu's New Mockup and `designer.run('newMockup')` open the same picker; `session.newMockup` and
  `session.run('newMockup')` stay as they are (a blank mockup) for hosts without the picker. Decided with
  the change; no further question.
