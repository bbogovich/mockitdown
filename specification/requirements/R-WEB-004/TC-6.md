---
id: TC-6
title: Elements and Examples tabs
verifies: [C16, C17, C18, C20, C33]
---

`gallery-examples.spec.mjs`: default tab Elements; `#pack=carbon&tab=examples` opens Examples with the first example in the viewport and no element card visible; switching pack keeps the tab; the index links scroll to each example; `packGallery.tab()` resolves. With `#pack=gsos&tab=examples` the examples whose entry names `gsos` come first, in index order, then the shared examples, and the in-tab index lists them in the same order; with `#pack=carbon` the order is the index's (C33).
