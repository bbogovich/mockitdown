---
id: R-WEB-005.CR-7
target: R-WEB-005
kind: revision
version: 0.24.3
date: 2026-12-14
issue: 158
summary: "as built (#158): the examples of android, kde-plasma and atlassian are also measured in a Linux reader's wider letters (C7, TC-2)"
from: 76e626f4dcd3
to: d844c219848f
---

## Clauses

@ C7 insert after C6
+ The browser tests that measure the pack's own examples of `android`, `kde-plasma` and `atlassian` (R-PACK-008.C40, C42, R-PACK-035.C10) MUST also run in wider letters, which show on any machine what a Linux reader sees: the family the pack names first drawn in DejaVu Sans, which Chromium takes for `system-ui` on the CI runner, or in Verdana, nearly as wide, where DejaVu Sans is not installed. The run MUST be skipped, not passed, where neither font is installed.

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,12 @@
+---
+id: TC-2
+title: The examples in a Linux reader's letters
+verifies: [C7]
+---
+
+Automated by the tests "TC-2: android …" and "TC-2: kde-plasma …" of `typescript/tests/browser/modern-packs.spec.mjs` and
+the second "TC-1: atlassian …" of `web-packs.spec.mjs`, each run twice: as it is, and, with its title ending "in a Linux
+reader's wider letters", with the pack's first family (`Roboto`, `Noto Sans`, `Atlassian Sans`) declared by
+`tests/browser/wide-fonts.mjs` as a `FontFace` from the local DejaVu Sans or Verdana, regular and bold. Every check of the
+first run holds in the second. Without the rules of R-PACK-008.C40 and C42 on wider fonts the second run fails on macOS:
+Calendar's icon lies 1.9 pixels right of the hotseat's, and the last text of Kate's status bar ends 24 pixels past its window.
--- a/prose.md
+++ b/prose.md
@@ -6,2 +6,6 @@
 overlap `pages.yml` and `release.yml`.
+
+No pack bundles its font, so a mockup is drawn in the reader's own. On the CI runner, as on many Linux systems, that is
+DejaVu Sans, about a tenth wider than the fonts of macOS and Windows; four tests that passed on a Mac failed there
+(#158). C7's second run finds such a fault before it is pushed.
 
```
