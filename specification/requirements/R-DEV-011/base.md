---
id: R-DEV-011
title: watchOS, visionOS and tvOS forms
status: active
version: 0.25.0
rev: 0
page: REND.2
slot: reqs
order: 999
source: [SRC-31]
realizes: [F-10, F-3]
constrained_by: [A-REND-2]
requires: [R-DEV-001, R-DEV-005, R-DEV-010]
hash: 05e259417652
---

C1: The `swiftui` pack MUST define the device forms `watch` (208 × 248 points, the 46 mm Apple Watch), `vision` (1280 × 720, visionOS's default window) and `tv` (1920 × 1080) through its `sizes` (R-DEV-001.C2), and map them in its `chrome` to the chrome kinds `watchos`, `visionos` and `tvos`, which the figure assembler MUST know besides those of R-DEV-005.C1 and R-DEV-007.C1.
C2: `watchos` chrome MUST draw, on the black ground of the display with its rounded corners, the time at the top trailing corner and the navigation title leading beside it, inside the `watch` size; the case and the Digital Crown MUST lie outside that size (R-DEV-001.C4).
C3: `visionos` chrome MUST draw the window as a glass panel with large rounded corners and, below it, the window bar and the close button, over a drawn room (never a fetched photograph); the window itself MUST have the `vision` size, and what lies around it MUST be part of the figure without being clipped.
C4: `tvos` chrome MUST draw the full screen without a window, its content inset by the safe area of 60 points at the top and bottom and 80 points at the sides.
C5: At `watch`, the shared SwiftUI elements MUST take watchOS's forms: a `List`'s rows as separate rounded platters, a `TabView` as pages with a vertical page indicator beside the Digital Crown, a `Button` as a full-width capsule, a `Toggle` as a platter with the switch trailing, a `Picker` as a wheel, text in watchOS's type sizes, on black in both appearances.
C6: At `vision`, they MUST take visionOS's forms: controls as recessed or raised glass with white vibrant text in both appearances, a `TabView` as the vertical tab bar ornament outside the window's leading edge, a `.toolbar(placement: .bottomOrnament)` item as an ornament overlapping the window's bottom edge, and a `NavigationSplitView` with its sidebar on darker glass.
C7: At `tv`, they MUST take tvOS's forms: a `TabView` as the tab bar at the top centre, shelves of cards (`ScrollView(.horizontal)`), and large type; exactly the element carrying the new modifier `.focused()` MUST be drawn focused, raised and enlarged with its shadow, and an unfocused one flat.
C8: The pack MUST offer the elements that belong to one of these forms alone, at least `WatchFace`, `Complication` (circular, rectangular, corner and inline families) and `SmartStack` for the watch, `Ornament` and `VolumeView` for visionOS, and `Shelf`, `PosterCard` and `TopShelf` for the TV, each with a `sample`, rendering without a diagnostic in every device form.
C9: Frames of the existing forms (`phone`, `tablet`, `desktop`, `wide` and their variants) MUST stay as they were; the conformance corpus's existing cases MUST NOT change except where they list the known devices, chrome kinds or elements.
C10: The gallery MUST show for `swiftui`, after its present examples, two per form, each a pattern with `"packs": ["swiftui"]` and its device: `watch-face` (a watch face with complications) and `watch-workout` (a workout app's metrics), `vision-browser` (a photo library with a tab ornament and a toolbar ornament) and `vision-home` (the Home View's circular app icons in rows), `tv-home` (the Home Screen with its top shelf and app rows) and `tv-player-library` (a film library of shelves with one poster focused); content is invented (ADR-16.C2), and the example site's SwiftUI page MUST show one of each form.
C11: Every place that lists the device forms of a pack (the command line's help, the attribute's documentation, the gallery and the designer) MUST take the forms from the pack, so `watch`, `vision` and `tv` are offered for `swiftui` and not for a pack that does not define them.
V1: The same `NavigationStack` with a `List` renders as platters on a watch, as glass in a visionOS window and as focusable rows on a TV, and unchanged on a phone.
<!-- file: TC-1.md -->
---
id: TC-1
title: The three forms, automated
verifies: [C1, C4, C5, C6, C7, C8, C9, C11]
---

1. Python and TypeScript unit tests: `swiftui` resolves `watch`, `vision` and `tv` to the sizes of C1 and the chrome kinds
   `watchos`, `visionos` and `tvos`; a pack without them warns as R-DEV-002.C2 says; the existing conformance cases are
   unchanged except as C9 allows (C1, C9).
2. Every place of C11 offers the three forms for `swiftui` and not for `mui` (C11).
3. Each element of C8 is listed with a sample that renders without a diagnostic in every device form (C8).
4. Browser test, light and dark: one `NavigationStack` with a `List`, a `Button`, a `Toggle` and a `Picker` has C5's
   platters and capsule at `watch`, C6's glass at `vision` and C7's large type at `tv`; with three cards and
   `.focused()` on the second, the second alone is enlarged and shadowed; content at `tv` lies inside the safe
   area; a toolbar ornament overlaps the window's bottom edge and is not clipped (C4, C5, C6, C7).
<!-- file: TC-2.md -->
---
id: TC-2
title: Chrome and examples of the three forms
verifies: [C2, C3, C10]
---

1. Browser test: each chrome of C2 and C3 draws its parts; the content box has exactly the form's size, the case, the
   window bar and the room lie outside it, and nothing is requested from the network (C2, C3).
2. The gallery's `swiftui` Examples tab lists the six examples of C10 after the present ones, each rendering without a
   diagnostic and without overflow in light and dark; the example site's page shows one of each form; the
   conformance corpus holds one case per form (C10).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The three forms look like Apple's platforms
verifies: [C2, C3, C5, C6, C7, C10]
---

Manual, once per issue that builds a form: compare the form's examples and the shared elements, light and dark, with the
Human Interface Guidelines' pictures of that platform, and record the differences on the issue as findings.
<!-- file: prose.md -->
**Requirement.** watchOS, visionOS and tvOS forms of the `swiftui` pack (F-10.C7, SRC-31).

**Rationale.** SwiftUI is one vocabulary for all of Apple's platforms, so these are device forms of the same pack rather
than packs. A watch, a headset and a television each change what a control looks like: platters and the Digital
Crown, glass and ornaments, focus instead of a pointer.

**Sizes.** SRC-31#refs gives the sources. The watch's size in points is its pixel size divided by two.

**Not in scope.** Immersive spaces and volumes beyond a framed placeholder, Always On and Lock Screen forms of the
watch, and the tvOS remote.

Built in three issues, one per platform; the first adds what all three need (C1, C9, C11).
