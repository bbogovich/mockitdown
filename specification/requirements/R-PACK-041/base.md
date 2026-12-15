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
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C7]
---

1. `CatalystPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Desktop group directly after `appkit-classic` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `catalyst-mac-idiom` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `catalyst-mac-idiom` exists and both variants match it.
4. Browser test: one screen in both idioms has C3's sizes and controls, and C5's toolbar placement with and without
   `NSToolbar`.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C6]
---

The gallery's Examples tab for the pack lists `catalyst-mac-idiom`, `catalyst-ipad-idiom` and `catalyst-settings` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C2, C3, C5, C6]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside the *Mac Catalyst* page of the Human Interface Guidelines and its pictures of both idioms, and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Mac Catalyst pack (F-3.C20, SRC-31).

**Rationale.** A team that ships its iPad app on the Mac must choose between the two idioms, and the choice changes every
control and size. The pack shows both from one source.

**The scale.** Apple documents 77 % for the iPad idiom (SRC-31#refs).

Built in one issue: most of the drawing is the `swiftui` pack's.
