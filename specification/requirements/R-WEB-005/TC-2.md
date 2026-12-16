---
id: TC-2
title: The examples in a Linux reader's letters
verifies: [C7]
---

Automated by the tests "TC-2: android …" of `typescript/tests/browser/modern-packs-android.spec.mjs`, "TC-2: kde-plasma …" of
`modern-packs-plasma.spec.mjs` and "TC-1: swiftui keeps the stepper …" of `modern-packs-apple.spec.mjs`, the second "TC-1: atlassian …" of `web-packs.spec.mjs`, "TC-2: win95 …" of
`retro-win95.spec.mjs` and "TC-1: wince shows applications running …" of `retro-wince.spec.mjs`, each run twice: as it is, and, with its title ending "in a Linux
reader's wider letters", with the pack's first family (`Roboto`, `Noto Sans`, `-apple-system`, `Atlassian Sans`, `MS Sans Serif`, `Tahoma`) declared by
`tests/browser/wide-fonts.mjs` as a `FontFace` from the local DejaVu Sans or Verdana, regular and bold. Every check of the
first run holds in the second. Without the rules of R-PACK-008.C40 and C42 on wider fonts the second run fails on macOS:
Calendar's icon lies 1.9 pixels right of the hotseat's, and the last text of Kate's status bar ends 24 pixels past its window. Without those of
R-PACK-014.C15 and R-PACK-028.C7 and C8 the buttons of the iPad's Servings stepper end 6 pixels past their card's edge, the
input-panel button of Pocket Word 15 pixels past the command bar, and the second button of `sign-in` 25 pixels past its column.

The tests over every pack, "TC-2: … (R-PACK-008 C45 to C47)" of `shared-examples.spec.mjs` for `calendar`, `list-detail`,
`wizard`, `admin-console`, `data-table` and `dashboard`, draw each example a second time with `allWide` and `window.widen` of
`wide-fonts.mjs`: every family in those letters but a stack that ends in a fixed-width or serif one, and .06em between the
letters. Without the rules of R-PACK-008.C49 this run fails on macOS as it did on Linux: "1,284" of `dashboard` ends up to 6
pixels past its card in twelve packs, among them `carbon`, `gtk`, `android`, `flutter`, `slds` and `atlassian`.
