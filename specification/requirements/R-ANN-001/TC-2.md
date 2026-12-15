---
id: TC-2
title: Callout clauses by the conformance corpus
verifies: [C1, C2, C3, C5]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C3, C5: the conformance cases of `shared/conformance/`, run by `python/tests/test_conformance.py` and `typescript/tests/unit/conformance.test.ts`: `annotate-callout`, `annotate-annotation-alias`, `annotate-callout-label`, `annotate-callout-label-side`, `annotate-callout-color` (C3) and `annotate-free-elements` (the `Callout` element, C5, with `annotate-position-zstack`); the browser test `typescript/tests/browser/annotations.spec.mjs` draws the marks.
