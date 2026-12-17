---
id: TC-6
title: Designer wiring
verifies: [C16, C17]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C16, C17: `typescript/tests/browser/editor.spec.mjs`, `typescript/tests/browser/designer.spec.mjs`, `typescript/tests/browser/mockup.spec.mjs` (the gallery panel joins the session, `rendered` resolves; with the inspector's pack choices drawn: `designer-platforms.spec.mjs`, #234) and `typescript/tests/unit/elements.test.ts`.
