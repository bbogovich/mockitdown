---
id: R-PACK-022.CR-9
target: R-PACK-022
kind: correction
version: 0.31.6
date: 2026-12-21
issue: "#251"
summary: "as built (#251): gem's Alert shows its title (the first argument) as the first line of its text and its message under it, where the first argument used to replace the message (R-PACK-022.C7); a name inside a xerox-star pictogram breaks between its words, and inside a word only when no line could hold it (R-PACK-008.C14); the tests that check both"
from: a3cf599af291
to: 7f72ed7a0208
---

## Clauses

@ C7 edit
~ An alert MUST show one of the exclamation, question or stop [-icons-]{+icons, its title (the first argument) as the first line of its text beside the icon and its message under it,+} and up to three exit buttons, the default one with a thick border; the `ItemSelector` MUST show the GEM file selector: the title ITEM SELECTOR, Directory and Selection fields, the file list with its scroll bar, and OK and Cancel.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -13,3 +13,3 @@
    `TrashIcon()` "TRASH" and `gem:trash`, `InfoLine()` its default text, an `Alert` each of the three icons and
-   a primary button, the `ItemSelector` sample its title, both fields, a list, OK and Cancel; the stylesheet
+   a primary button, `Alert("Weather", message: …)` both its title and its message, the `ItemSelector` sample its title, both fields, a list, OK and Cancel; the stylesheet
    holds the parts of C4 to C7; the pack is placed after `mac-classic` and before `win1` (C1–C8).
@@ -27,3 +27,5 @@
    field, a Selection field, a list and OK and Cancel; in dark the desktop is a black and white dither and
-   windows stay white (C3–C7).
+   windows stay white (C3–C7). Its test "TC-1: a gem alert shows its title and its message" draws
+   `Alert("Weather", message: …)` alone: the title and the message both show, the message under the title and
+   aligned with it, both right of the icon (C7).
 4. The conformance case `gem-screen` exists and both variants match it; `test_no_duplicated_css_runs`
```
