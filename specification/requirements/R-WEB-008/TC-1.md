---
id: TC-1
title: The demo page on the development server
verifies: [C1, C2, C3, C4, C5, C8, C12]
---

Browser tests (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-1 steps 1, 2, 6", "TC-1 step 3",
"TC-1 step 4" and "TC-1 step 5") on `pages/designer-demo.html`, expected values written by hand:

1. The designer's `rendered` resolves; the document has at least four mockups, two sections and two
   packs, a `struct` used twice, a `ForEach` and a form; the active mockup has no error diagnostic; the
   designer's box ends at the bottom of the viewport at 1280 × 720 and at 800 × 600 (C1, C2).
2. No request leaves the served folders and no script comes from another origin (C8).
3. Delete the selected element, wait 600 ms, reload: the element is still gone; the stored text equals
   `writeDesign(designer.toJSON())`; a stored text that is not JSON opens the sample instead (C3).
4. With `localStorage` throwing on access (an init script), the page opens the sample without an error
   (C3).
5. Save downloads `design.mkdesign`, whose text equals the stored document; Reset, dismissing the
   dialog, changes nothing, and confirming it opens the sample and clears the key; Open with the saved
   file restores the edited document and stores it; Open with a file of invalid JSON shows the file's
   name and the reason in the `alert` and keeps the document, and a file that opens clears it (C3, C4).
6. The designer's `help-href` is `designer-help.html` (C5).
7. New Mockup offers Blank and the twelve shared patterns of `shared/patterns/index.json`, read from the
   served folder (C12; `typescript/tests/browser/templates.spec.mjs`, "TC-1 step 2").
