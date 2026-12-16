---
id: R-PACK-041
title: Mac Catalyst pack
status: active
version: 0.26.25
rev: 6
page: PACK.5
slot: reqs
order: 15
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16]
requires: [R-PACK-008, R-PACK-013, R-PACK-003, R-DEV-010]
hash: 5a9471f26da1
refs: [R-EVAL-011, R-PACK-002, R-PACK-003, R-PACK-008, R-PACK-018, R-PACK-048]
pins: [specification@0.26.26]
---

C1: The pack `catalyst` MUST extend `swiftui` and imitate apps built with Mac Catalyst on macOS 26, with `framework` naming "Mac Catalyst · UIKit on macOS 26", `version` "macOS 26", and the import modules `MacCatalyst`, `Catalyst` and `UIKit` (`UIKit` selecting it only when no other import or directive selects a pack, R-EVAL-011.C3), listed in the Desktop group directly after `appkit-classic` as a toolkit, not an operating system (R-PACK-008.C12).
C2: Its default device MUST be `desktop` with chrome `macos`, offering the forms `phone` to `wide` but not swiftui's `watch`, `vision` and `tv`, and it MUST offer the same source in both idioms (`pack.json` `idioms` and `idiom`, R-PACK-002.C12): the Mac idiom by default, drawn as swiftui's `desktop` form, and the iPad idiom for the screen whose root view carries `.userInterfaceIdiom(.pad)`, drawn as its `tablet` form; either is drawn inside the device's own frame, size and chrome, the frame carrying `data-idiom` (`mac` or `pad`), and an unknown idiom MUST warn (code `modifier`) and draw the Mac idiom.
C3: In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels, a `UIStepper` the two arrows one above the other that `Stepper` has), sheets, tabs, alerts and SwiftUI's own controls as swiftui draws them on a Mac (R-PACK-048.C11, C16 to C18), and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.
C4: The pack MUST add UIKit's names over existing roles (with `UIBarButtonItem` and `UIAction` besides), UIKit's names of a style mapped onto those swiftui draws (`pack.json` `variantNames`, R-PACK-002.C13: `.filled` as `.borderedProminent`, `.roundedRect` as `.roundedBorder`, `.inline` as `.graphical`, `.wheels` as `.wheel`, `.actionSheet` as `action-sheet`) and a `UIButton` of style `.gray` or `.tinted` drawn in either idiom as a capsule of its own fill (grey; the tint at 15 %, the danger colour for a destructive one), its title in the tint but in the label colour on the grey one in the Mac idiom, where both have the push button's size, at least: `UINavigationController`, `UINavigationBar`, `UISplitViewController`, `UITabBarController`, `UITableView` (plain, grouped, inset grouped), `UITableViewCell`, `UICollectionView`, `UICollectionViewCell`, `UIButton`, `UISwitch`, `UISlider`, `UIStepper`, `UISegmentedControl`, `UIPageControl`, `UITextField`, `UITextView`, `UISearchBar`, `UILabel`, `UIImageView`, `UIStackView`, `UIProgressView`, `UIActivityIndicatorView`, `UIDatePicker`, `UIPickerView`, `UIColorWell`, `UIAlertController` (alert and action sheet), `UIMenu`, `UIToolbar` and `NSToolbar`.
C5: With `NSToolbar` in the window — `NSToolbar()` written first in the screen, before the root view (`pack.json` `windowToolbar`, R-PACK-002.C14), which the title bar consumes — the navigation bar's title and items MUST move to the Mac's unified toolbar; without it the navigation bar MUST stay inside the window below the title bar, as a Catalyst app without a toolbar shows it; an `NSToolbar` there with content MUST warn (code `chrome`) that its items come from the navigation bar; on its own `NSToolbar` MUST be drawn as a bar.
C6: The gallery MUST show the pack's own examples before the shared ones, each a pattern with `"packs": ["catalyst"]`: `catalyst-mac-idiom` (a recipes app with a sidebar, a list and a detail in the Mac idiom), `catalyst-ipad-idiom` (the same app and data in the iPad idiom) and `catalyst-settings` (a Mac preferences window of a Catalyst app); content is invented, and the example-site page MUST show the first two one after the other and say how they differ.
C7: The pack's rules MUST add to the inherited ones without repeating them (R-PACK-018.C9; its figures carry swiftui's class, R-PACK-003.C7, and swiftui's check box rules name the Mac idiom), it MUST extend the `trademarks` notice of `swiftui` with Mac Catalyst and UIKit, every new element whose generic sample would show nothing of its job MUST have a `sample`, the conformance corpus MUST hold the cases `catalyst-mac-idiom` and `catalyst-ipad-idiom`, and text in its examples MUST keep at least 3:1 contrast against its ground in light and dark (the tertiary text 45 % black, 42 % white in dark, the success colour light #248a3d).
V1: The same screen carrying and not carrying `.userInterfaceIdiom(.pad)` shows a switch at 77 % in the first and a check box at 100 % in the second.
