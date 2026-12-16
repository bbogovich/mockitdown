---
id: TC-2
title: The gallery and the designer, automated
verifies: [C7, C8, C9]
---

1. Browser test: the side panel lists each platform's entry in its group; selecting one shows only its elements, drawn in its
   form, and only its examples; every entry of every pack renders without a diagnostic (R-WEB-004.TC-1).
2. The fragment selects pack and platform and survives a reload; `#pack=<id>` alone selects the default platform.
3. Designer: choosing a platform sets the pack and the default device, and the gallery of elements lists that platform's.

Steps 1 and 2 (#194): `typescript/tests/unit/gallery-platforms.test.ts` (the entry an address opens; each platform's
elements in its Reference page's order, variants, samples and examples) and
`typescript/tests/browser/gallery-platforms.spec.mjs` (SwiftUI for macOS in the Desktop group with Mac elements, variants
and examples first; every platform in its group, one entry marked; the shared examples on iOS's default device; the
address, reload and Back; the menu of a narrow window). Every entry without a diagnostic: `gallery-packs.spec.mjs`.
