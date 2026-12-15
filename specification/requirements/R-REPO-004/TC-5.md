---
id: TC-5
title: Conformance corpus by its two suites
verifies: [C1, C8, C9, C10, C13]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C8, C9, C10, C13: `python/tests/test_conformance.py` (case files, the expected HTML and its final line feed, no machine path, no diagnostic outside the `diag` area, at least one inside it) and `typescript/tests/unit/conformance.test.ts` (the same corpus with the import map `{"": "."}`).
