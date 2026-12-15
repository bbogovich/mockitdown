---
id: TC-7
title: TypeScript package
verifies: [C2, C4, C11, C12]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C2: `typescript/tests/unit/package.test.ts`, `typescript/tests/unit/serve.test.ts` (the build output `dist/` with its `shared/`).

2. C4, C12: `typescript/tests/unit/conformance.test.ts` (the corpus, with the Python field names of `<name>.json`).

3. C11: `typescript/tests/unit/diagnostics.test.ts`, `typescript/tests/unit/evaluate.test.ts` (a diagnostic in an imported file names that file) and conformance `import-component-extension`.
