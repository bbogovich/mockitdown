---
id: TC-8
title: Images against an asset base URL
verifies: [C7]
---

Recorded by the audit follow-up of issue #210; no test was added for it, because the clause is tested already. C7 is exercised by the tests of `describe("images (R-WEB-001.C7, R-ASSET-001)")` in `typescript/tests/unit/render.test.ts`: "resolves a local path against the asset base URL and embeds nothing", "reports a local path as not found without an asset base URL" and "passes remote and data:image references through". C9 (current Chromium, Firefox and WebKit, and Node 22) is not verified by a test: the suite runs in Chromium only (R-WEB-005.C5), and `package.json` states `engines.node >= 22`.
