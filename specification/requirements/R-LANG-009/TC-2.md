---
id: TC-2
title: Diagnostic locations
verifies: [C2]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2: `python/tests/test_diagnostics.py` `ContentTests.file_name_for_a_problem_in_a_file`; `typescript/tests/unit/diagnostics.test.ts`; `typescript/tests/unit/evaluate.test.ts` ("a syntax error in an imported file is reported with the file as its source").
