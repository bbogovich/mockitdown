---
id: TC-3
title: Published at /designer/
verifies: [C9, C10]
---

1. A unit test of the assemble script (`typescript/tests/unit/assemble-gallery.test.ts` or beside it)
   assembles into a temporary folder and finds `index.html` redirecting to `pages/designer-demo.html`,
   `pages/designer-demo.html`, `pages/designer-help.html`, `pages/designer-demo.mkdesign` and
   `dist/mockitdown.js` (C9).
2. A unit test reads `.github/workflows/pages.yml` and finds the designer assembled into
   `public/designer` after `npm run build` (C9).
3. The published-site check (`playwright.published.config.mjs`) opens `/designer/`, waits for
   `rendered`, and fails on a failed request, an error diagnostic or a help page that does not load;
   run by the Pages workflow on the push of the issue (C10).
