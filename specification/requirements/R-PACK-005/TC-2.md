---
id: TC-2
title: Pack selection by the corpus
verifies: [C1, C2, C3, C4]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C2, C3, C4: conformance `option-pack-overrides-import`, `option-default-pack`, `import-module`, `import-module-alias`, `diag-module-conflict`, `diag-unknown-module`, `diag-unknown-pack-option`; `python/tests/test_pack_registry.py` `PackJsonKeyTests.modules_select_the_pack`; `python/tests/test_imports.py` `ModuleImportTests`.
