---
id: TC-2
title: Pack CSS by the pack tests
verifies: [C6]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C6: `python/tests/test_packs.py`, `test_no_duplicated_css_runs` and the browser test `typescript/tests/browser/gallery-render.spec.mjs`: every pack renders, `base` alone as a usable wireframe.
