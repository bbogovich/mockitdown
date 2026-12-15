---
id: TC-4
title: Python package after the split
verifies: [C1, C4, C5]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1: `python/tests/test_shared.py`, `python/tests/test_markdown_ext.py`, `python/tests/test_cli.py`, `python/tests/test_api.py`.

2. C4, C5: `python/tests/test_examples.py` (the example site, `gen_reference.py --check`), `typescript/tests/unit/reference.test.ts`, `typescript/tests/browser/installation.spec.mjs`.
