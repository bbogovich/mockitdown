---
id: TC-2
title: Pattern variants and omissions
verifies: [C6]
---

`typescript/tests/unit/gallery-helpers.test.ts` (`patternsFor` of `typescript/pages/patterns.js`) with a
hand-written index: an entry with `"variants": {"win1": "x-win1.mockitdown"}` shows that file for `win1`
and the shared file for `win95`; an entry with `"omit": ["nls"]` is not listed for `nls` and is listed
for `win1`. `typescript/tests/browser/gallery-examples.spec.mjs` (TC-12 of R-WEB-004) does the same in
the gallery page, on an index served with such entries. The index tests (`python/tests/test_patterns.py`,
`typescript/tests/unit/patterns.test.ts`) fail on a variant file that is missing or does not render in
its pack without a diagnostic, and on an `omit` or `variants` naming a pack that is not shipped (C6).
