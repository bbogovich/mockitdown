---
id: TC-2
title: Pattern variants and omissions
verifies: [C6]
---

`typescript/tests/unit/gallery-helpers.test.ts` and `typescript/tests/browser/gallery-examples.spec.mjs`:
an index entry with `"variants": {"win1": "calendar-win1.mockitdown"}` shows that file for `win1` and the
shared file for `win95`; an entry with `"omit": ["nls"]` is not listed for `nls` and is listed for
`win1`; a variant file must exist (the index test fails on a missing one) (C6).
