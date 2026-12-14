---
id: TC-3
title: The Mockups tab's Add button
verifies: [C8, C15, C16]
---

Browser tests (Chromium, `typescript/tests/browser/templates.spec.mjs`, "R-TOOL-002.C16: the Add button stays
in view …" and "TC-1 step 5: a standalone outline's Add …"):

1. On `pages/designer-demo.html` with twenty more mockups and the outline at its lowest (80 CSS pixels),
   the Mockups tab shows the Add button inside the pane above a list that scrolls, before and after the
   list is scrolled to its end.
2. A standalone outline over an empty document: Add dispatches `mockitdown-new-mockup`, bubbling, composed
   and cancelable, from the outline, and adds `Mockup 1` with the code `VStack {}`; when a listener cancels
   the event it adds nothing.
