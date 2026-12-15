---
id: TC-2
title: ForEach by the corpus and evaluator tests
verifies: [C1, C4, C5, C6]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C6: conformance `lang-foreach`, `edit-foreach`; `python/tests/test_evaluate.py`, `typescript/tests/unit/evaluate.test.ts` ("let, if/else and ForEach over lists, counts and dicts").

2. C4, C5: `python/tests/test_diagnostics.py` `CollectorTests.foreach_reports_once` and `CodeTests`; the `foreach` code is among the corpus's listed codes.
