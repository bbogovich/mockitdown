---
id: R-DEV-011
title: watchOS, visionOS and tvOS forms
status: active
version: 0.26.14
rev: 8
page: REND.2
slot: reqs
order: 999
source: [SRC-31]
realizes: [F-10, F-3]
constrained_by: [A-REND-2]
requires: [R-DEV-001, R-DEV-005, R-DEV-010]
hash: 8954eeb12c11
refs: [ADR-16, R-DEV-001, R-DEV-005, R-DEV-007, R-PACK-047]
pins: [specification@0.26.7]
---

C1: The `swiftui` pack MUST define the device forms `watch` (208 × 248 points, the 46 mm Apple Watch), `vision` (1280 × 720, visionOS's default window) and `tv` (1920 × 1080) through its `sizes` (R-DEV-001.C2), and map them in its `chrome` to the chrome kinds `watchos`, `visionos` and `tvos`, which the figure assembler MUST know besides those of R-DEV-005.C1 and R-DEV-007.C1.
C2: `watchos` chrome MUST draw, on the black ground of the display with its rounded corners, the time at the top trailing corner and the navigation title of the page shown under it in the accent colour, as watchOS 26 draws them, inside the `watch` size, a title too long for the row ending in an ellipsis; the case and the Digital Crown MUST lie outside that size (R-DEV-001.C4).
C3: `visionos` chrome MUST draw the window as a glass panel with large rounded corners and, below it, the window bar and the close button, over a drawn room (never a fetched photograph); the window itself MUST have the `vision` size, and what lies around it MUST be part of the figure without being clipped.
C4: `tvos` chrome MUST draw the full screen without a window or status bar, its content inset by the safe area of 60 points at the top and bottom and 80 points at the sides (`--mkd-safe-y`, `--mkd-safe-x`); the TV's bezel MUST lie outside the `tv` size (R-DEV-001.C4).
C5: At `watch`, the shared SwiftUI elements MUST take watchOS's forms: a `List`'s rows as separate rounded platters, a `TabView` as pages with a vertical page indicator beside the Digital Crown, a `Button` as a full-width capsule, a `Toggle` as a platter with the switch trailing, a `Picker` as a wheel, text in watchOS's type sizes, on black in both appearances.
C6: At `vision`, they MUST take visionOS's forms: controls as recessed or raised glass with white vibrant text in both appearances, a root `TabView` as the vertical tab bar ornament outside the window's leading edge, the bottom toolbar (`.toolbar` items of placement `.bottomOrnament` or `.bottomBar`) as an ornament overlapping the window's bottom edge, and a `NavigationSplitView` with its sidebar on darker glass.
C7: At `tv`, they MUST take tvOS's forms: a `TabView` as the tab bar at the top centre, 68 points tall with its top edge 46 points from the screen's, a tab's symbol, when the source gives one, beside its title; a horizontal `ScrollView` as a shelf of cards running on past the screen's trailing edge; a `Button` as a capsule and a `List`'s rows as separate rounded rows on a translucent fill; text in tvOS's type styles (Title 1 76, Title 2 57, Title 3 48, Headline 38, Body 29, Caption 1 25 points); exactly the element carrying the new modifier `.focused()` MUST be drawn focused, raised and enlarged by a tenth, white with dark text where it is a control, with its shadow, and an unfocused one flat.
C8: The pack MUST offer the elements that belong to one of these forms alone, at least `WatchFace`, `Complication` (circular, rectangular, corner and inline families) and `SmartStack` for the watch, `Ornament` and `VolumeView` for visionOS, and `Shelf`, `PosterCard` and `TopShelf` for the TV, each with a `sample`, rendering without a diagnostic in every device form.
C9: Frames of the existing forms (`phone`, `tablet`, `desktop`, `wide` and their variants) MUST stay as they were; the conformance corpus's existing cases MUST NOT change except where they list the known devices, chrome kinds or elements.
C10: The gallery MUST show for `swiftui`, each on the entry of its platform (R-PACK-047.C7), two per form, each a pattern with `"packs": ["swiftui"]` and its device: `swiftui-watch-face` (a watch face with complications) and `swiftui-watch-workout` (a workout app's metrics), `swiftui-vision-browser` (a photo library with a tab ornament and a toolbar ornament) and `swiftui-vision-home` (the Home View's circular app icons in rows), `swiftui-tv-home` (the Home Screen with its top shelf and app rows) and `swiftui-tv-player-library` (a film library of shelves with one poster focused); content is invented (ADR-16.C2), and the example site's SwiftUI page MUST show one of each form.
C11: Every place that lists the device forms of a pack (the command line's help, `mockitdown packs --json`'s `devices`, the attribute's documentation, each pack's Reference page and `shared/reference/<pack>.json`, the gallery's facts, which on a platform's entry list that platform's of them, and the designer's Device choices) MUST take the forms from the pack — the default forms, then the pack's own `sizes` keys, then `fit` — so `watch`, `vision` and `tv` are offered for `swiftui` and not for a pack that does not define them.
C12: A pack's `darkForms` MUST list the device forms drawn dark in both appearances: the stylesheet MUST give a frame of such a form, in that pack's scope, `color-scheme: dark` and the pack's dark tokens whatever its `appearance`; `swiftui` lists `watch` and `vision`. A pack without `darkForms` MUST take its parent's.
C13: A pack's `formVariants` MUST map a device form to elements and, for each, a written variant to the variant drawn at that form; `swiftui` draws a `Picker` of style `.menu` or `.automatic` as `.wheel` at `watch`, and a wheel drawn so carries its label. A child's `formVariants` MUST be merged over its parent's per form.
C14: `.tabViewStyle(.verticalPage)` MUST be a variant of `TabView` in `swiftui`, drawn as pages with the vertical page indicator of C5 at `watch`.
C15: The toolbar placement `.bottomOrnament` MUST be drawn as `.bottomBar` is, in every device form.
C16: At `vision`, a `HomeScreen` MUST be drawn as visionOS's Home View: without the glass window and the window bar, its `AppIcon`s round, in rows each offset from the one before.
C17: In `swiftui`, `.focused()` MUST set the view's state to `focused`, as `.state(.focused)` does, in every device form.
C18: At `tv`, a `Toggle` MUST be drawn without a switch, its row reading On or Off, or the text of its `onText` or `offText` when the source gives them.
C19: The `tv` form MUST follow the mockup's appearance: `swiftui` does not list it in `darkForms`.
C20: At `tv`, a `TopShelf` that is a child of a `HomeScreen` or of the screen MUST run to the screen's top, leading and trailing edges.
C21: At `tv`, a `HomeDock` MUST be drawn as the Home Screen's top row of apps on a glass shelf.
C22: At `tv`, an `AppIcon` MUST be a 5:3 tile with rounded corners whose name is shown only when it is focused, its artwork's ground running from edge to edge and its glyph whole in the middle; a symbol without artwork of its own MUST be drawn white, four fifths of the tile's height.
C23: `PosterCard` MUST have the variants `poster` (2:3, the default) and `landscape` (16:9), its artwork drawn from its content over a gradient in its tint colour, its title and subtitle always shown under it.
C24: At `watch`, a `Button` of style `.borderedProminent` or `.glassProminent` MUST be a capsule filled with its tint, the pack's green when no `.tint(…)` applies, its text black on a light tint and white on a dark one; in a `List` it MUST stand without a platter; with the role `.destructive` it MUST be filled with the danger colour.
C25: At `watch`, the back button and the items of the toolbar MUST be drawn as Liquid Glass circles 35 points in diameter, 15 points from the display's side and 18 from its top, in the leading and trailing corners, an item with an icon showing only its icon; items of the bottom bar MUST stand in the bottom corners, the middle one of three 46 points; the time and title MUST stand trailing beside a leading circle and centred when there is a trailing one.
C26: At `watch`, `.containerBackground(_:for:)` on the page shown MUST tint the whole display behind the content with its colour as a gradient darkening downwards, platters and buttons translucent over it; without it the display MUST stay black. In the other forms the modifier MUST be accepted and drawn as nothing.
C27: At `watch`, the page indicator's dots MUST be 6 points, the selected one white; when the page shown scrolls (a `List`, `Form` or `ScrollView`), the selected one MUST be a track 21 points tall in the other dots' grey with a white thumb at its top.
C28: At `watch`, a `NavigationSplitView` MUST be drawn as its sidebar alone in a navigation stack, the sidebar's title in the status row and its rows as platters.
C29: At `watch`, a `Gauge` in a `Complication` MUST be drawn without the family's disc: `.accessoryCircular` as an open arc with a marker at the value, `.accessoryCircularCapacity` as a ring over a darker track, a linear style as a bar, and in a `.corner` complication of an infograph face as an arc along the dial; its colours MUST be its `.tint(…)`, a `Gradient(colors:)` running along the arc. `WatchFace` MUST have the variants `modular` (the large time, drawn when none is given) and `infograph` (an analogue dial with hands at the face's time, up to four circular complications on it and four in the corners).
C30: At `tv`, the Home Screen's wallpaper, its `HomeDock` and the focused app's name MUST follow the mockup's appearance, and the artwork of a focused `PosterCard` or `AppIcon` MUST be lit from above, an unfocused one not.
C31: In a `fit` figure drawn as `vision`, which has no window, the tab bar, the bottom toolbar and an `Ornament` MUST stand in the flow, whole inside the figure: the tab bar before its page, the toolbar after its content.
C32: At `tv`, a `Form` of style `.columns` MUST keep its two columns, labels beside controls, without the platters of a list's rows.
V1: The same `NavigationStack` with a `List` renders as platters on a watch, as glass in a visionOS window and as focusable rows on a TV, and unchanged on a phone.
