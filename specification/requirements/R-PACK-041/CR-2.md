---
id: R-PACK-041.CR-2
target: R-PACK-041
kind: correction
version: 0.25.26
date: 2026-12-15
issue: 185
summary: "as built (#185): C3 a UIDatePicker of style .compact or .wheels is the Mac's date field in the Mac idiom; C4 UIButton .gray and .tinted keep their own fills instead of being drawn as .bordered; TC-1 steps 5 and 6"
from: 4c47a5215ed1
to: e00e7f59af4f
---

## Clauses

@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up [-button),-]{+button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels),+} and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.
@ C4 edit
~ The pack MUST add UIKit's names over existing roles (with `UIBarButtonItem` and `UIAction` besides), UIKit's names of a style mapped onto those swiftui draws (`pack.json` `variantNames`, R-PACK-002.C13: `.filled` as `.borderedProminent`, [-`.gray` and `.tinted` as `.bordered`, -]`.roundedRect` as `.roundedBorder`, `.inline` as `.graphical`, `.wheels` as `.wheel`, `.actionSheet` as [-`action-sheet`),-]{+`action-sheet`) and a `UIButton` of style `.gray` or `.tinted` drawn in either idiom as a capsule of its own fill (grey; the tint at 15 %, the danger colour for a destructive one), its title in the tint but in the label colour on the grey one in the Mac idiom, where both have the push button's size,+} at least: `UINavigationController`, `UINavigationBar`, `UISplitViewController`, `UITabBarController`, `UITableView` (plain, grouped, inset grouped), `UITableViewCell`, `UICollectionView`, `UICollectionViewCell`, `UIButton`, `UISwitch`, `UISlider`, `UIStepper`, `UISegmentedControl`, `UIPageControl`, `UITextField`, `UITextView`, `UISearchBar`, `UILabel`, `UIImageView`, `UIStackView`, `UIProgressView`, `UIActivityIndicatorView`, `UIDatePicker`, `UIPickerView`, `UIColorWell`, `UIAlertController` (alert and action sheet), `UIMenu`, `UIToolbar` and `NSToolbar`.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -16 +16,5 @@
    `NSToolbar`.
+5. Browser test, light and dark: `UIDatePicker` `.wheels` and `.compact` are the date field (22 points high, 13-point
+   text) in the Mac idiom; in the iPad idiom the first is the wheels and the second the date and time capsules (C3).
+6. Browser test, light and dark: `UIButton` `.gray` and `.tinted` have a grey and a tinted fill, each different from the
+   plain and the `.filled` button's, in both idioms (C4).
```
