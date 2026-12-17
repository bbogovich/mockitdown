---
id: TC-9
title: Published gallery
verifies: [C27, C28, C29, C30, C31]
---

Run by the Pages workflow after the site is assembled (`typescript/tests/browser/published.spec.mjs`,
pointed at a static file server over the assembled `public/` folder through `GALLERY_URL`):

1. `/gallery/` redirects to `/gallery/pages/index.html` (the home page, R-WEB-006); its gallery link
   opens `/gallery/pages/packs.html`, and `packGallery.state` becomes `ready`.
2. `renderAll()` for `base` and for `swiftui` on iOS and on macOS (Elements and Examples) resolves with no error
   diagnostic and no mockup without rendered content.
3. No request fails, and every request URL starts with the server's `/gallery/`.
4. The assembled `public/gallery/` holds `pages/index.html`, `pages/packs.html`, `dist/mockitdown.js`,
   `dist/shared/manifest.json`, `shared/reference/index.json` and `shared/patterns/index.json`.
5. The header tabs of `/definition/` (the first page of the documentation site, which has no page at
   `/`: the published root only redirects to `/demos/`) and of `/demos/` (example site) read User guide,
   Designer, Gallery, History, Definition, Specification, Implementation, Reference; both Designer tabs link to
   `/designer/`, both Gallery tabs to `/gallery/` and both History tabs to `/demos/history/` (R-PACK-012.C6).

The workflow fails, and nothing is deployed, when the test fails.
