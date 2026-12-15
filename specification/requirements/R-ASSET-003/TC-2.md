---
id: TC-2
title: Asset resolver by its unit tests
verifies: [C2, C3]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2, C3: `python/tests/test_assets.py` `LocalImageTests` and `ClassifyTests` (the type of a found file, a file that is not an image refused with the placeholder), `typescript/tests/unit/render.test.ts`; the conformance cases `diag-image-data-not-image`, `diag-image-missing` and `diag-image-scheme`.
