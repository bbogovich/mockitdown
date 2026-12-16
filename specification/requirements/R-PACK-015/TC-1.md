---
id: TC-1
title: SwiftUI presentations
verifies: [C1, C2, C3, C4, C5, C9, C10, C11, C12]
---

Python and TypeScript render tests per element asserting the parts (alert title, message, capsule actions; action-sheet rows and separate cancel; popover arrow; sheet grabber; tab item); browser box checks at `fit`. Button children become actions (C9); a popover alone has its anchor (C10); a lone `Tab` is a one-item bar (C11). Built as IT-20; the Mac's alert is measured by IT-104 (R-PACK-048.TC-1).

C12 is measured in both letters by `typescript/tests/browser/swiftui-details.spec.mjs`: on an iPhone, an iPad, at `fit` and in `catalyst`'s
iPad idiom, light and dark, the field has a fill, its text at its start and more than 80 % of the card's width, and the two buttons stand
side by side below it, equally wide; two fields stand one above the other, and three buttons still stack; on a watch the field and the buttons follow one another, each across the card.
