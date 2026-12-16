---
id: TC-4
title: The outline's own session and its events
verifies: [C13]
---

Automated by "TC-4: an outline with no session makes its own over an empty document and dispatches its events; one that joined a session does not" in `typescript/tests/browser/outline.spec.mjs`: an outline with no session has one of its own over an empty document, and a change made in it reaches the document as a bubbling, composed `mockitdown-change` from the outline; an outline given a session through its `session` property joins it and dispatches nothing when that session changes.
