---
id: TC-2
title: Reference section by the generator and its tests
verifies: [C1, C2, C3, C4, C5, C7]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C3, C4: `python/tools/gen_reference.py --check` (the Reference pages and `shared/reference/*.json` are current), `python/tests/test_examples.py`, `typescript/tests/unit/reference.test.ts` and `test_packs.py` (every sample renders without a diagnostic).

2. C5, C7: `python/tests/test_site_nav.py` (the navigation groups and the order of the packs read from `python/tools/pack_groups.py`) and `typescript/tests/browser/published.spec.mjs`, `gallery-home.spec.mjs`.
