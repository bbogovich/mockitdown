---
id: TC-6
title: Mockup element
verifies: [C1, C6, C8, C9, C11, C12]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C1, C6, C8, C11, C12: `typescript/tests/browser/mockup.spec.mjs` and `typescript/tests/unit/elements.test.ts` (the tag, the diagnostics event, `code`, `diagnostics` and `rendered`, a fence error, an element error box).

2. C9: `typescript/tests/browser/library.spec.mjs` and `typescript/tests/browser/gallery-examples.spec.mjs` (a script with `</script` set by `code`).
