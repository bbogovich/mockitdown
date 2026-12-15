---
id: R-DEV-011.CR-6
target: R-DEV-011
kind: correction
version: 0.26.6
date: 2026-12-15
issue: "#192"
summary: "as built (#192): TC-1 verifies C2's long title by titles cut to the letters' measured width, also in a Linux reader's wider letters"
from: e07ca7359d81
to: 0b848cdfb1c9
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C22, C23, C24, C25, C26, C27, C28, C29, C30]
+verifies: [C1, C2, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C22, C23, C24, C25, C26, C27, C28, C29, C30]
 ---
@@ -26,4 +26,6 @@
 Button, C24; the back button and the toolbar's circles, C25; the container background, C26; the page indicator, C27; the
-collapsed split view, C28; gauges in complications and the two faces, C29; a long title, C2) and the markup in both
-variants' unit tests (`test_the_title_and_background_of_the_page_shown`, `test_gauges_and_hands_only_at_watch`).
+collapsed split view, C28; gauges in complications and the two faces, C29; a long title, C2, in two runs, the second in a Linux reader's wider
+letters: one too long ends in an ellipsis in the whole row without a back button and in the rest of it beside one, and
+titles cut by their measured width show that the same title can be whole in the first and cut in the second, and a
+shorter one whole beside the button) and the markup in both variants' unit tests (`test_the_title_and_background_of_the_page_shown`, `test_gauges_and_hands_only_at_watch`).
 Conformance cases `chrome-swiftui-watch-split`, `chrome-swiftui-watch-selected-tab`, `chrome-swiftui-watch-gauges`.
```
