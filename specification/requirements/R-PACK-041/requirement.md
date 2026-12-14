---
id: R-PACK-041
title: Mac Catalyst pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 15
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16]
requires: [R-PACK-008, R-PACK-013, R-PACK-003, R-DEV-010]
hash: 2cb755f2c29a
---

C1: The pack `catalyst` MUST extend `swiftui` and imitate apps built with Mac Catalyst on macOS 26, with `framework` naming "Mac Catalyst · UIKit on macOS 26", `version` "macOS 26", and the import modules `MacCatalyst`, `Catalyst` and `UIKit`, listed in the Desktop group.
C2: Its default device MUST be `desktop` with chrome `macos`, and it MUST offer the same source in both idioms: the Mac idiom by default, and the iPad idiom for the element or screen carrying `.userInterfaceIdiom(.pad)`.
C3: In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points); in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches, and 13-point body text.
C4: The pack MUST add UIKit's names over existing roles, at least: `UINavigationController`, `UINavigationBar`, `UISplitViewController`, `UITabBarController`, `UITableView` (plain, grouped, inset grouped), `UITableViewCell`, `UICollectionView`, `UICollectionViewCell`, `UIButton`, `UISwitch`, `UISlider`, `UIStepper`, `UISegmentedControl`, `UIPageControl`, `UITextField`, `UITextView`, `UISearchBar`, `UILabel`, `UIImageView`, `UIStackView`, `UIProgressView`, `UIActivityIndicatorView`, `UIDatePicker`, `UIPickerView`, `UIColorWell`, `UIAlertController` (alert and action sheet), `UIMenu`, `UIToolbar` and `NSToolbar`.
C5: With `NSToolbar` in the window, the navigation bar's title and items MUST move to the Mac's unified toolbar; without it the navigation bar MUST stay inside the window below the title bar, as a Catalyst app without a toolbar shows it.
C6: The gallery MUST show the pack's own examples before the shared ones, each a pattern with `"packs": ["catalyst"]`: `catalyst-mac-idiom` (a recipes app with a sidebar, a list and a detail in the Mac idiom), `catalyst-ipad-idiom` (the same app and data in the iPad idiom) and `catalyst-settings` (a Mac preferences window of a Catalyst app); content is invented, and the example-site page MUST show the first two one after the other and say how they differ.
C7: The pack's rules MUST add to the inherited ones without repeating them (R-PACK-018.C9), it MUST inherit or extend the `trademarks` notice of `swiftui`, every new element whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `catalyst-mac-idiom`.
V1: The same screen carrying and not carrying `.userInterfaceIdiom(.pad)` shows a switch at 77 % in the first and a check box at 100 % in the second.
