---
id: TC-2
title: Values by the unit tests
verifies: [C2, C4]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2, C4: `python/tests/test_expressions.py` `ExpressionTests.precedence_and_associativity`, `python/tests/test_evaluate.py` `ValueTests`, `typescript/tests/unit/evaluate.test.ts` ("arithmetic keeps…", "collections, tuples, dicts…"); conformance `lang-let-if`, `lang-expressions`.
