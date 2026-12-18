---
id: TC-1
title: The platforms of swiftui, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18]
---

1. `pack.json` names the five platforms with their names, groups and devices; every element the pack declares is available on at
   least one; a table in the test, taken from Apple's documentation with its date, fixes the availability of the SwiftUI views.
2. Every element of every entry renders from its sample with its `platform` without a diagnostic, and shows its job.
3. The elements and variants of C3 and C4 have the parts their clause names, at their platform's form, light and dark.
4. The entries' examples are those of C6 and render without a diagnostic or an overflow, also in a Linux reader's wider letters.
5. The markup of every existing swiftui and catalyst conformance case without `platform` is unchanged, but for C4's controls.
6. `python/tests/test_swiftui_mac.py` and the conformance cases `swiftui-mac-settings`, `swiftui-mac-panels`, `swiftui-mac-table`
   and `swiftui-mac-documents`, which the TypeScript renderer reproduces: the title, panes and dimmed buttons of `Settings` and
   `UtilityWindow` (C9); the parts and defaults of both file panels, compact and expanded, their texts escaped (C10); the sort
   mark in both directions and the rows of an open, a closed and a nested disclosure row (C12);
   the field and stepper of a date, the radio buttons of an inline picker, and a menu bar's samples, which show the element (C5, C16).
7. `typescript/tests/browser/swiftui-mac.spec.mjs`, in the letters as they are and in a Linux reader's wider ones: at `desktop`,
   `wide` and `platform="macos"` of `swiftui` and at `desktop` of `catalyst`, the sheet, the tabs, the check box and the push
   button; the links, menus and buttons of a form in both styles; a phone's `.columns` form within the screen, its button among
   the controls (C8, C11); the labels and controls of a `.columns` form, the switch and the radio buttons among them (C16); an
   alert and a confirmation dialog with two and three buttons and with a text field (C17); the two
   new examples with every window and text whole (C6).
8. `python/tests/test_swiftui_watch.py` and the conformance cases `swiftui-watch-controls`, `swiftui-watch-screens`,
   `control-list-carousel` and `control-list-elliptical`, which the TypeScript renderer reproduces: the parts, defaults and
   names of `NowPlayingView` and of both looks of a notification, their texts escaped (C13, C14); the wheels of a date and of a
   time; the watch's markup at the `watch` form alone (C8); every sample of the watchOS entry the watch's own (C5).
9. `typescript/tests/browser/swiftui-watch.spec.mjs`, at `device="watch"` and at `fit` with `platform="watchos"`, light and
   dark: the five examples whole within the display and every sample within its width, also in wider letters (C5, C6); the
   slider, the stepper and the date wheels; the size, the parts and the keys of `NowPlayingView` and of both looks (C13 to C15);
   the rows of the list styles, a `.columns` form and a watch face; a sheet's buttons and wheels (C4).
10. `python/tests/test_swiftui_mac_look.py`, the conformance cases `swiftui-mac-dates` and `catalyst-mac-dates`, which the
    TypeScript renderer reproduces, and `typescript/tests/browser/swiftui-mac-look.spec.mjs`, also in wider letters: the month
    and the clock of a graphical date, each alone and both, and the hands at the picker's time; the page and the boxes of a
    grouped form and a `GroupBox` with its label above; the labels beside their controls; the chevron of a `NavigationLink`; the
    measures of C18; the platform's samples (C5, C18).

11. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, at `desktop` and at `fit` on `macos`, in both letters: a `ControlGroup` 24 points tall with a fill, its icon
    buttons without titles and its text buttons with them, whole; an `Accordion`'s chevron before its title as a `DisclosureGroup`'s (C16);
    the selected row of a `List`, with and without a `Section`, filled and rounded 5 points, its title and icon white, the other row
    without a fill; the three rows of a `.grouped` form, a `NavigationLink` among them, of one height of at least 37 points, the
    link's separator inset 10 points at both ends; a `Button` in a `GroupBox` under half its width and centred (C18).

`typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters: a `NavigationLink` with a destination of words in a Mac form,
automatic and `.grouped`, on `desktop`, at `fit` with `platform="macos"` and in `catalyst`, shows its title and none of its
destination's text, while on a phone the destination stays the row's detail (C18); an `Alert` without an icon on `desktop` and at
`fit` with `platform="macos"` draws its tile with an image, the generic application icon (C17).
