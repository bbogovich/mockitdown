---
id: TC-2
title: The examples in a Linux reader's letters
verifies: [C7]
---

Automated by the tests "TC-2: android …" and "TC-2: kde-plasma …" of `typescript/tests/browser/modern-packs.spec.mjs` and
the second "TC-1: atlassian …" of `web-packs.spec.mjs`, each run twice: as it is, and, with its title ending "in a Linux
reader's wider letters", with the pack's first family (`Roboto`, `Noto Sans`, `Atlassian Sans`) declared by
`tests/browser/wide-fonts.mjs` as a `FontFace` from the local DejaVu Sans or Verdana, regular and bold. Every check of the
first run holds in the second. Without the rules of R-PACK-008.C40 and C42 on wider fonts the second run fails on macOS:
Calendar's icon lies 1.9 pixels right of the hotseat's, and the last text of Kate's status bar ends 24 pixels past its window.
