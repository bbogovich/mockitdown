---
id: R-TOOL-002.CR-8
target: R-TOOL-002
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: ad2857bf8e5e
to: d2c7521a6228
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-4.md
@@ -0,0 +1,7 @@
+---
+id: TC-4
+title: The outline's own session and its events
+verifies: [C13]
+---
+
+Automated by "TC-4: an outline with no session makes its own over an empty document and dispatches its events; one that joined a session does not" in `typescript/tests/browser/outline.spec.mjs`: an outline with no session has one of its own over an empty document, and a change made in it reaches the document as a bubbling, composed `mockitdown-change` from the outline; an outline given a session through its `session` property joins it and dispatches nothing when that session changes.
```
