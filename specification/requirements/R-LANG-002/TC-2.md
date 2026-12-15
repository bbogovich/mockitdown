---
id: TC-2
title: String literals by the syntax tests
verifies: [C1, C2, C5, C6]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C5, C6: `python/tests/test_syntax.py` `SyntaxTests.closure_params_and_interpolation` and `errors_are_located`, `typescript/tests/unit/syntax.test.ts` ("multi-line strings drop the closing indentation; interpolation and unicode escapes"); conformance `lang-escape`, `lang-unicode`, `diag-syntax-unterminated-string`.
