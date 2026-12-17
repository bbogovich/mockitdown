---
id: TC-2
title: The gallery and the designer, automated
verifies: [C7, C8, C9, C11, C12]
---

1. Browser test: the side panel lists each platform's entry in its group; selecting one shows only its elements, drawn in its
   form, and only its examples; every entry of every pack renders without a diagnostic (R-WEB-004.TC-1).
2. The fragment selects pack and platform and survives a reload; `#pack=<id>` alone selects the default platform.
3. Designer: choosing a platform sets the pack and the default device, and the gallery of elements lists that platform's.

Steps 1 and 2 (#194): `typescript/tests/unit/gallery-platforms.test.ts` (the entry an address opens; each platform's
elements in its Reference page's order, variants, samples and examples; the device of a shared example the platform lacks,
by the forms' widths, #211) and
`typescript/tests/browser/gallery-platforms.spec.mjs` (SwiftUI for macOS in the Desktop group with Mac elements, variants
and examples first; every platform in its group, one entry marked; on iOS the six desktop layouts on `tablet`, with no part
running out sideways, and the other shared examples on `phone`, the source naming the device (#211); the
address, reload and Back; the menu of a narrow window). Every entry without a diagnostic: `gallery-packs.spec.mjs`.

Step 3 (#198): `typescript/tests/unit/designer-platforms.test.ts` (the choices in the groups of `index.json`; what a
choice writes and removes, and its undo; `platform` written only where pack and device would mean another platform; a
`swiftui` mockup with `device="desktop"` counted as macOS and saved as it was; the elements of the gallery, of Wrap and
of Convert; the device of a new mockup) and `typescript/tests/browser/designer-platforms.spec.mjs` (in the designer:
SwiftUI for macOS chosen in the Mockup tab, the gallery's Mac elements drawn with `platform`, undo; the label and the
keyboard; an element the platform lacks kept, and added by name; a Blank mockup on the active one's platform; the flat
list without the index; every choice in its group when the index is read before the packs, #234; the toolbar's pack
on one line in a narrow window).
