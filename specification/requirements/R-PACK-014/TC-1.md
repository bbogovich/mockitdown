---
id: TC-1
title: SwiftUI control variants
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C15, C16, C17, C18, C19, C20, C21, C22]
---

Python and TypeScript render tests (conformance cases) per element and variant asserting the listed parts (e.g. graphical DatePicker has 7 weekday cells and one selected day; Picker .segmented has one segment per option; Gauge default is a linear track). Implemented as IT-19 (`python/tests/test_swiftui_controls.py` and the `control-*` conformance cases).

C15 and C16 are measured by `typescript/tests/browser/modern-packs-apple.spec.mjs` (test "TC-1: swiftui keeps the stepper and the
titles …"), once as the pack is and once in a Linux reader's wider letters (R-WEB-005.C7). In the examples `swiftui-ipad`
and `swiftui-iphone-detail`, every `GroupBox` title whole within its box and at least 2 points inside its card. In
`swiftui-ipad`, whose card has room for it, the Servings stepper's buttons 95 points wide and clear of the card's 16-point
padding, the label, the value and the buttons at least 10 points apart. In a card 210 points wide, too narrow for the same
stepper, its buttons 95 points wide, in the padding and at least 2 points inside the card, the parts 3 to 10 points apart.

C2's, C3's and C6's Mac forms, C3's controls column, a phone's `.columns` form, C7's check box and C17's centred title are measured by
`typescript/tests/browser/swiftui-mac.spec.mjs`; C2's month and clock, C4's level bar and the places of C6's and C7's labels on a
Mac by `typescript/tests/browser/swiftui-mac-look.spec.mjs`.

C8 and C17 are measured by the test "TC-1: a Button in a Form is sized to its title …" of the same file, also in both letters.
In `swiftui` and in `catalyst`'s Mac idiom, at `desktop` and `wide`, in each of the form's styles: buttons outside and inside a
section are their title's width and 24 points, all at the left edge of the text field's control (`.columns`, `.automatic`) or
of their row (`.grouped`); a button 120 points wide stays so, and one with `.frame(maxWidth: .infinity)` reaches the row's
right end. On a `swiftui` phone and tablet and in `catalyst`'s iPad idiom every button spans its row.

C18 to C20 are checked by `python/tests/test_swiftui_details.py` (the colour in the markup, no diagnostic, the mark's circles and no
polyline) and the conformance case `swiftui-details`, and C18 and C19 drawn, C19 in light and dark, in both letters by
`typescript/tests/browser/swiftui-details.spec.mjs`: the colour in the ring and in the Mac's capsule; the circular indicator on iPhone,
iPad, Apple TV and Vision Pro, in both idioms of `catalyst` and as `flutter`'s Cupertino one, as large as the automatic one and without an
animation, the label under it on an iPhone.

C20's x and dot: `python/tests/test_swiftui_mac_details.py` `ScatterByX` (each point at its own x, in proportion) and the
conformance case `swiftui-colours-styles`; `typescript/tests/browser/swiftui-mac-details.spec.mjs`, in both letters: four points in the order of their x, each dot of radius 4.

C21: `python/tests/test_swiftui_small_faults.py` `SymbolOnlyButton` (a `Button(action:)` holding only `Image(systemName:)` is
icon-only, without an empty `aria-label`; with words beside the image it is not) and the conformance case `control-button-symbol-child`.

C22: `typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters and both appearances: a `.badge(3)` on a `Button` of
every style and of every content (a word, a symbol and a word, `systemImage:` alone, an `Image` in its braces), and on the two
toolbar buttons of a `NavigationStack`, on the forms `phone`, `tablet`, `desktop`, `watch`, `vision`, `tv`, at `fit` with and without
`platform="macos"`, and in `catalyst` on `desktop` and `tablet`: the badge is shown, covers none of its button's symbol and words and
none of another button, and lies inside the screen; `test_swiftui_small_faults.py` `PackRules` (the badge rule of `swiftui-core.css`).

C5's row counts and C22's capsule items (#252): `python/tests/test_swiftui_leftovers.py` `ListRowBadge` (a `Text`'s and a `Label`'s
badge in a `List` row, not outside a list) and `PackRules`, and the conformance case `control-list-row-badge`;
`typescript/tests/browser/swiftui-leftovers.spec.mjs`, in both letters and both appearances: the counts grey, without a background and
at the row's end on a `swiftui` phone, tablet and desktop, at `fit` with `platform="macos"` and in `catalyst` on `desktop` and
`tablet`; on a Mac's and an iPad's toolbar capsule three items side by side with no gap, each badge inside its item and the
capsule; in `admin-console` on the Mac forms the bell's badge at least 2 points clear of the avatar.
