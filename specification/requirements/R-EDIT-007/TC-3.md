---
id: TC-3
title: A burst of typing is one undo step
verifies: [C5]
---

Recorded by the audit follow-up of issue #210; no test was added for it, because the clause is tested already. C5 is exercised by "R-EDIT-007.C5, R-TOOL-007.C8: a burst of typing in one field is one undo step, keyed by node and field" in `typescript/tests/unit/inspect.test.ts`, by "the constants: 300 ms, the coalescing key `code`, the caret event" and "TC-1 (C1, C2): a burst of typing is applied 300 ms after the last keystroke" in `typescript/tests/unit/code-sync.test.ts`, and in a browser by `typescript/tests/browser/inspector.spec.mjs`.
