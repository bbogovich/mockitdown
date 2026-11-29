---
id: R-TOOL-002.CR-6
target: R-TOOL-002
kind: revision
version: 0.20.0
date: 2026-11-29
issue: "#136"
summary: "designer drag selection, the left column's split and new mockups from templates (#136, #137, #138; SRC-27)"
from: 6463c709b1bf
to: 682593a57835
---

## Clauses

@ C8 edit
~ The outline MUST have two tabs, Elements (the tree) and Mockups, the latter listing the document's mockups by name in document order with the active one marked by [-`aria-current="true"`.-]{+`aria-current="true"`, below an Add button (C16).+}
@ C16 insert after V1
+ Outside Preview mode the Mockups tab MUST show an Add button (`part="add-mockup"`, accessible name "Add mockup", a `+` and the text Add) above the list; activating it MUST dispatch a cancelable `mockitdown-new-mockup` event (bubbling, composed) and, when no listener cancels it, run `session.run('newMockup')`, adding a blank mockup (R-TOOL-012.C11); the designer cancels it and opens its template picker instead (R-TOOL-015.C4).

## Files

(none)
