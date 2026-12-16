---
id: TC-1
title: Every pack renders
verifies: [C2]
---

Automated by `typescript/tests/browser/gallery-packs.spec.mjs`: for every entry of the side panel (each pack, or each platform of a pack), select it, render and wait for all mockups (`window.packGallery.renderAll()`), and fail on any error diagnostic, any empty shadow root or zero-sized visible mockup, any element of `shared/reference/<pack>.json` available on the entry's platform or pattern of `shared/patterns/index.json` it shows missing.
