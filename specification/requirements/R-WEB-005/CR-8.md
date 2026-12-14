---
id: R-WEB-005.CR-8
target: R-WEB-005
kind: revision
version: 0.25.5
date: 2026-12-14
issue: 159
summary: "as built (#159): the examples of swiftui, wince and win95 also run in a Linux reader's wider letters (C7)"
from: d844c219848f
to: a6f097a40d43
---

## Clauses

@ C7 edit
~ The browser tests that measure the pack's own examples of `android`, [-`kde-plasma`-]{+`kde-plasma`, `win95`+} and `atlassian` [-(R-PACK-008.C40,-]{+(R-PACK-008.C26, C40,+} C42, [-R-PACK-035.C10)-]{+R-PACK-035.C10), the running applications of `wince` with the shared `sign-in` (R-PACK-028.C7, C8, C11) and the cards of `swiftui`'s iPad and iPhone examples (R-PACK-014.C15, C16)+} MUST also run in wider letters, which show on any machine what a Linux reader sees: the family the pack names first drawn in DejaVu Sans, which Chromium takes for `system-ui` on the CI runner, or in Verdana, nearly as wide, where DejaVu Sans is not installed. The run MUST be skipped, not passed, where neither font is installed.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,7 +6,10 @@
 
-Automated by the tests "TC-2: android …" and "TC-2: kde-plasma …" of `typescript/tests/browser/modern-packs.spec.mjs` and
-the second "TC-1: atlassian …" of `web-packs.spec.mjs`, each run twice: as it is, and, with its title ending "in a Linux
-reader's wider letters", with the pack's first family (`Roboto`, `Noto Sans`, `Atlassian Sans`) declared by
+Automated by the tests "TC-2: android …", "TC-2: kde-plasma …" and "TC-1: swiftui keeps the stepper …" of
+`typescript/tests/browser/modern-packs.spec.mjs`, the second "TC-1: atlassian …" of `web-packs.spec.mjs`, "TC-2: win95 …" of
+`retro-win95.spec.mjs` and "TC-1: wince shows applications running …" of `retro-wince.spec.mjs`, each run twice: as it is, and, with its title ending "in a Linux
+reader's wider letters", with the pack's first family (`Roboto`, `Noto Sans`, `-apple-system`, `Atlassian Sans`, `MS Sans Serif`, `Tahoma`) declared by
 `tests/browser/wide-fonts.mjs` as a `FontFace` from the local DejaVu Sans or Verdana, regular and bold. Every check of the
 first run holds in the second. Without the rules of R-PACK-008.C40 and C42 on wider fonts the second run fails on macOS:
-Calendar's icon lies 1.9 pixels right of the hotseat's, and the last text of Kate's status bar ends 24 pixels past its window.
+Calendar's icon lies 1.9 pixels right of the hotseat's, and the last text of Kate's status bar ends 24 pixels past its window. Without those of
+R-PACK-014.C15 and R-PACK-028.C7 and C8 the buttons of the iPad's Servings stepper end 6 pixels past their card's edge, the
+input-panel button of Pocket Word 15 pixels past the command bar, and the second button of `sign-in` 25 pixels past its column.
```
