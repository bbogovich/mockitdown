---
id: R-PACK-048
title: SwiftUI by platform
status: active
version: 0.26.0
rev: 0
page: PACK.5
slot: reqs
order: 22
hash: 5adfa9f0a7e5
source: [SRC-32]
realizes: [F-3, F-18]
constrained_by: [A-PACK-2]
decisions: [ADR-16]
requires: [R-PACK-047, R-PACK-014, R-DEV-010, R-DEV-011]
pins: [specification@0.26.7]
---

C1: The `swiftui` pack MUST name five platforms: `ios`, "SwiftUI for iOS and iPadOS", in the Mobile group (its default; `phone`, `tablet` and their variants); `macos`, "SwiftUI for macOS", in the Desktop group (`desktop`, `wide`); and `watchos`, "SwiftUI for watchOS" (`watch`), `visionos`, "SwiftUI for visionOS" (`vision`), and `tvos`, "SwiftUI for tvOS" (`tv`), in the group "Watch, TV and headset", listed after Mobile.
C2: The availability of its elements and variants MUST follow the platforms Apple's documentation lists for the SwiftUI view or style each one draws; an element that draws a part of a system (the Dock, the menu bar, the Home Screen, a watch face) MUST be available on the platforms that have it. An inherited core element with no counterpart on a platform MUST be left out there.
C3: For macOS the pack MUST add the elements and variants a Mac app needs and the pack lacks, at least: `Settings` (the settings window with its toolbar of panes), `UtilityWindow`, `OpenPanel` and `SavePanel` (what `.fileImporter` and `.fileExporter` present), `DisclosureTableRow`, a `Table` whose column headers show the sort order, and the button styles `.link`, `.accessoryBar` and `.accessoryBarAction`; each drawn as macOS 26 draws it and available on macOS, and on another platform only where Apple documents it.
C4: For watchOS the pack MUST add the elements and variants a watch app needs and the pack lacks, at least: `TextFieldLink`, the `List` styles `.carousel` and `.elliptical`, `NowPlayingView`, a notification in its short and long look, and the app's `Stepper`, `Slider` and `DatePicker` in the watch's own form at `watch`; each drawn as watchOS 26 draws it.
C5: Every element presented by a platform's entry MUST have a sample that shows it as that platform uses it; where one sample cannot serve them all, an element MAY have a sample per platform.
C6: The macOS entry MUST show at least five examples of its own, the desktop, running applications, a split-view app with its menu bar, a settings window and a document or table app among them; the watchOS entry at least four, a watch face, a workout, a list app and a notification or now-playing screen among them. The shared examples MUST be offered for iOS and macOS and MUST NOT be offered for watchOS, visionOS and tvOS.
C7: The example site's User guide MUST have one page per platform in the platform's group, the macOS page starting with the Mac; `packs/swiftui.md` stays the iOS and iPadOS page and keeps the anchors it had for the sections that move, each pointing to the new page. The pages MUST say that the platforms share one import and how to choose one.
C8: Figures without the `platform` attribute MUST stay as they were, except where C4 changes a control at `watch`.
V1: The Desktop group lists SwiftUI for macOS, and its Toggle, Picker and Button cards show the Mac's check box, pop-up button and push button.
<!-- file: TC-1.md -->
---
id: TC-1
title: The platforms of swiftui, automated
verifies: [C1, C2, C3, C4, C5, C6, C8]
---

1. `pack.json` names the five platforms with their names, groups and devices; every element the pack declares is available on at
   least one; a table in the test, taken from Apple's documentation with its date, fixes the availability of the SwiftUI views.
2. Every element of every entry renders from its sample with its `platform` without a diagnostic, and shows its job.
3. The elements and variants of C3 and C4 have the parts their clause names, at their platform's form, light and dark.
4. The entries' examples are those of C6 and render without a diagnostic or an overflow, also in a Linux reader's wider letters.
5. The markup of every existing swiftui and catalyst conformance case without `platform` is unchanged, but for C4's controls.
<!-- file: TC-2.md -->
---
id: TC-2
title: The example site's pages, automated
verifies: [C7]
---

1. The site builds strictly; each platform's page is in its group; the old anchors of `packs/swiftui.md` exist and link on.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: Compared with the platforms
verifies: [C3, C4]
---

1. Open the macOS and watchOS entries beside Apple's Human Interface Guidelines pictures or a device: the new components have
   their shape, sizes and colours; note each difference on the issue.
<!-- file: prose.md -->
**Requirement.** SwiftUI by platform (F-3.C23, F-18.C16, SRC-32).

**Rationale.** The pack held the controls of five systems behind one entry under Mobile. Each platform now has an entry that
shows what it offers and nothing it does not (C2), and macOS and watchOS gain the components they lacked (C3, C4).

**Why the shared examples stop at iOS and macOS (C6).** A kanban board or an admin console does not fit a watch, and on a TV
or a headset it would show a layout nobody builds there.
