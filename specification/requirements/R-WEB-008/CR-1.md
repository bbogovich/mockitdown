---
id: R-WEB-008.CR-1
target: R-WEB-008
kind: correction
version: 0.17.4
date: 2026-11-28
issue: 129
summary: "as built (#129): C3 also saves at once after Open opens a file and when the page is hidden with a save pending; TC-1 names its four tests, a stored text that is not JSON opens the sample, Reset dismissed changes nothing, the alert names the file and clears on the next open; prose describes the sample"
from: 2a4b1eec09c2
to: b80e552fc09d
---

## Clauses

@ C3 edit
~ The demo MUST save `writeDesign(designer.toJSON())` to `localStorage` under the key `mockitdown.designer-demo` within 500 ms after each `mockitdown-change`, {+at once after Open opens a file, +}and{+ when the page is hidden with a save pending;+} on load{+ it+} MUST open the stored document when there is one and it opens without throwing, else the sample; every storage access MUST be guarded so that the demo works, without keeping edits, when storage is unavailable.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,4 +6,4 @@
 
-Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-1") on `pages/designer-demo.html`,
-expected values written by hand:
+Browser tests (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-1 steps 1, 2, 6", "TC-1 step 3",
+"TC-1 step 4" and "TC-1 step 5") on `pages/designer-demo.html`, expected values written by hand:
 
@@ -14,8 +14,9 @@
 3. Delete the selected element, wait 600 ms, reload: the element is still gone; the stored text equals
-   `writeDesign(designer.toJSON())` (C3).
+   `writeDesign(designer.toJSON())`; a stored text that is not JSON opens the sample instead (C3).
 4. With `localStorage` throwing on access (an init script), the page opens the sample without an error
    (C3).
-5. Save downloads `design.mkdesign`, whose text equals the stored document; Reset, confirming the
-   dialog, opens the sample and clears the key; Open with the saved file restores the edited document;
-   Open with a file of invalid JSON shows the reason in the `alert` and keeps the document (C4).
+5. Save downloads `design.mkdesign`, whose text equals the stored document; Reset, dismissing the
+   dialog, changes nothing, and confirming it opens the sample and clears the key; Open with the saved
+   file restores the edited document and stores it; Open with a file of invalid JSON shows the file's
+   name and the reason in the `alert` and keeps the document, and a file that opens clears it (C3, C4).
 6. The designer's `help-href` is `designer-help.html` (C5).
--- a/prose.md
+++ b/prose.md
@@ -7 +7,7 @@
 assembles the gallery at `/gallery/`.
+
+The sample, "Trailhead", has two sections: "Phone app" holds a sign-in form ("Sign in") and a list of
+trails built with `ForEach` over a `let` of tuples ("Trails"), both in `swiftui` on a phone; "Web
+console" holds a dashboard whose `StatTile` struct is used three times ("Dashboard", `mui`) and a
+settings page in the default pack ("Team settings", `base`). It opens at 35 % so that both sections are
+in view. Saving waits 300 ms after the last change, so a burst of edits is written once.
```
