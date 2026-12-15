---
id: R-PACK-041.CR-1
target: R-PACK-041
kind: correction
version: 0.25.15
date: 2026-12-14
issue: 173
summary: "as built (#173): C1 UIKit selects catalyst only alone, listed after appkit-classic as a toolkit; C2 idioms drawn as swiftui's desktop and tablet forms inside the device's frame, data-idiom, an unknown idiom warns, no watch/vision/tv; C3 iPad column titles at 15 points, toggles as check boxes, UIPickerView a pop-up, fit draws the Mac idiom; C4 UIBarButtonItem, UIAction and UIKit's style names; C5 NSToolbar written first, consumed, warns with content; C7 lineage classes, notice extended, catalyst-ipad-idiom case, 3:1 text; TC-1 and TC-2 name their tests"
from: 2cb755f2c29a
to: 4c47a5215ed1
---

## Clauses

@ C1 edit
~ The pack `catalyst` MUST extend `swiftui` and imitate apps built with Mac Catalyst on macOS 26, with `framework` naming "Mac Catalyst · UIKit on macOS 26", `version` "macOS 26", and the import modules `MacCatalyst`, `Catalyst` and [-`UIKit`,-]{+`UIKit` (`UIKit` selecting it only when no other import or directive selects a pack, R-EVAL-011.C3),+} listed in the Desktop [-group.-]{+group directly after `appkit-classic` as a toolkit, not an operating system (R-PACK-008.C12).+}
@ C2 replace
- Its default device MUST be `desktop` with chrome `macos`, and it MUST offer the same source in both idioms: the Mac idiom by default, and the iPad idiom for the element or screen carrying `.userInterfaceIdiom(.pad)`.
+ Its default device MUST be `desktop` with chrome `macos`, offering the forms `phone` to `wide` but not swiftui's `watch`, `vision` and `tv`, and it MUST offer the same source in both idioms (`pack.json` `idioms` and `idiom`, R-PACK-002.C12): the Mac idiom by default, drawn as swiftui's `desktop` form, and the iPad idiom for the screen whose root view carries `.userInterfaceIdiom(.pad)`, drawn as its `tablet` form; either is drawn inside the device's own frame, size and chrome, the frame carrying `data-idiom` (`mac` or `pad`), and an unknown idiom MUST warn (code `modifier`) and draw the Mac idiom.
@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 [-points);-]{+points), the column titles of the unified toolbar kept at the Mac's 15 points;+} in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and [-switches,-]{+switches (every toggle a check box before its label, a `UIPickerView` a pop-up button),+} and 13-point body [-text.-]{+text; `fit` (the Reference) MUST draw the Mac idiom.+}
@ C4 edit
~ The pack MUST add UIKit's names over existing [-roles,-]{+roles (with `UIBarButtonItem` and `UIAction` besides), UIKit's names of a style mapped onto those swiftui draws (`pack.json` `variantNames`, R-PACK-002.C13: `.filled` as `.borderedProminent`, `.gray` and `.tinted` as `.bordered`, `.roundedRect` as `.roundedBorder`, `.inline` as `.graphical`, `.wheels` as `.wheel`, `.actionSheet` as `action-sheet`),+} at least: `UINavigationController`, `UINavigationBar`, `UISplitViewController`, `UITabBarController`, `UITableView` (plain, grouped, inset grouped), `UITableViewCell`, `UICollectionView`, `UICollectionViewCell`, `UIButton`, `UISwitch`, `UISlider`, `UIStepper`, `UISegmentedControl`, `UIPageControl`, `UITextField`, `UITextView`, `UISearchBar`, `UILabel`, `UIImageView`, `UIStackView`, `UIProgressView`, `UIActivityIndicatorView`, `UIDatePicker`, `UIPickerView`, `UIColorWell`, `UIAlertController` (alert and action sheet), `UIMenu`, `UIToolbar` and `NSToolbar`.
@ C5 edit
~ With `NSToolbar` in the [-window,-]{+window — `NSToolbar()` written first in the screen, before the root view (`pack.json` `windowToolbar`, R-PACK-002.C14), which the title bar consumes —+} the navigation bar's title and items MUST move to the Mac's unified toolbar; without it the navigation bar MUST stay inside the window below the title bar, as a Catalyst app without a toolbar shows [-it.-]{+it; an `NSToolbar` there with content MUST warn (code `chrome`) that its items come from the navigation bar; on its own `NSToolbar` MUST be drawn as a bar.+}
@ C7 edit
~ The pack's rules MUST add to the inherited ones without repeating them [-(R-PACK-018.C9),-]{+(R-PACK-018.C9; its figures carry swiftui's class, R-PACK-003.C7, and swiftui's check box rules name the Mac idiom),+} it MUST[- inherit or-] extend the `trademarks` notice of [-`swiftui`,-]{+`swiftui` with Mac Catalyst and UIKit,+} every new element whose generic sample would show nothing of its job MUST have a `sample`, [-and -]the conformance corpus MUST hold the [-case-]{+cases+} [-`catalyst-mac-idiom`.-]{+`catalyst-mac-idiom` and `catalyst-ipad-idiom`, and text in its examples MUST keep at least 3:1 contrast against its ground in light and dark (the tertiary text 45 % black, 42 % white in dark, the success colour light #248a3d).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,3 +6,3 @@
 
-1. `CatalystPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+1. `CatalystPackTests` (`python/tests/test_catalyst.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
    and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
@@ -12,3 +12,3 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `catalyst-mac-idiom` shows the parts its clause names, in the pack's tokens, requests nothing from
+3. Browser test (`typescript/tests/browser/catalyst.spec.mjs`), light and dark, also in wider letters: `catalyst-mac-idiom` shows the parts its clause names, in the pack's tokens, requests nothing from
    the network and does not overflow; the conformance case `catalyst-mac-idiom` exists and both variants match it.
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The pack's examples
-verifies: [C6]
+verifies: [C6, C7]
 ---
@@ -8,2 +8,2 @@
 and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
-renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
+renders in the pack without a diagnostic, with its controls in the pack's style and its text readable (at least 3:1, C7). Tested in `typescript/tests/browser/catalyst.spec.mjs` and `test_own_examples` of `python/tests/test_catalyst.py`.
```
