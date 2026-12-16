**Requirement.** watchOS, visionOS and tvOS forms of the `swiftui` pack (F-10.C7, SRC-31).

**Rationale.** SwiftUI is one vocabulary for all of Apple's platforms, so these are device forms of the same pack rather
than packs. A watch, a headset and a television each change what a control looks like: platters and the Digital
Crown, glass and ornaments, focus instead of a pointer.

**Sizes.** SRC-31#refs gives the sources. The watch's size in points is its pixel size divided by two.

**Not in scope.** Immersive spaces and volumes beyond a framed placeholder, Always On and Lock Screen forms of the
watch, and the tvOS remote.

Built in three issues, one per platform; the first adds what all three need (C1, C9, C11).

As built (#168): the watch form. The status corner follows the HIG's watchOS 26 pictures, the time trailing and the
navigation title under it in blue (C2 said beside it); the clock reads 10:09, Apple's own picture time. The case,
the Digital Crown and the side button are a chrome part, `mkd-chrome--case`, drawn around the display outside the
watch size. Text takes the HIG's watchOS sizes at the 46 mm watch's default Dynamic Type size (xLarge: Body and
Headline 17, Title3 20, Title2 30, Title1 38, Large Title 40, Caption 16, Caption2 15, Footnote 14). The watch is
dark in both appearances through the pack's new `darkForms` key (C12), and the Picker a wheel through `formVariants`
(C13): watchOS has no pop-up menus, and its wheel carries its label as a green tag on the frame, as the HIG's picker
picture does. The vertical pages of a TabView are written `.tabViewStyle(.verticalPage)`, as in SwiftUI (C14). The
examples' ids carry the `swiftui-` prefix, as every pack's own examples do (`swiftui-ipad-desktop`), so C10 names
them so. A form not built yet (`vision`, `tv`) is offered and draws without chrome in the iOS style until its issue.

As built (#169): the visionOS form. The frame is the window: its content box has the vision size and its glass, a
translucent warm grey blurring what is behind it, is the frame's `::after`; the room is a chrome part,
`mkd-chrome--room`, drawn behind the glass and around it (150 points at the leading side for the tab bar, 120 at the
trailing side, 70 above, 140 below for the bottom ornament and the window bar), and the close button and the window
bar are a part below the window, `mkd-chrome--windowbar`, moved down below a bottom ornament. The `swiftui` pack draws
the room as a living room in its stylesheet (`--mkd-vision-room`, an SVG drawn anew); another pack using `visionos`
chrome gets a plain room of gradients. Dark appearance is the same room in the evening and slightly darker glass. The
window is in `darkForms` (C12), so its text is white in both appearances. Raised glass is white at 16 % (buttons,
the selected row, toolbar circles), recessed glass black at 14 % with an inner shadow (text and search fields, a
list's rows, the segmented control's track); a toolbar button with a symbol shows the symbol alone, as visionOS
toolbars do. Text takes visionOS's sizes at the default size (Large Title 29 bold, Title 26, Title 2 22, Title 3 19,
Body and Headline 17, Callout 16, Subheadline 15, Footnote 13, Caption 12, Caption 2 11). The ornaments are positioned
against the window and the containers between are static, so the window's clipping does not cut them. visionOS
draws `.bottomBar` items as a bottom ornament too, so both placements are drawn alike (C6, C15); on other forms
`.bottomOrnament` is a bottom bar. `Ornament` takes the edge as its variant (`.bottom`, the default, `.top`,
`.leading`, `.trailing`) and is a glass capsule in the flow outside a visionOS window; `VolumeView` is the framed
placeholder this requirement allows: a glass box on a glowing baseplate with its title. The Home View (C16) is
written with `HomeScreen` and `HomeGrid`, as the iPhone's and iPad's are.

As built (#170): the tvOS form. `tvos` chrome draws no markup: the frame is the whole screen, without corners or a
border, the TV's thin bezel a box-shadow outside the tv size, and the screen is padded by the safe area, which the
chrome sets as `--mkd-safe-y` and `--mkd-safe-x` so that full-bleed parts (the Top Shelf, a shelf's trailing end)
can reach the screen's edges. The form follows the mockup's appearance, as tvOS does (C19): a light grey ground in
light, near black in dark, both from the pack's `tv-*` tokens. The tab bar's height and place are the HIG's (68
points, 46 from the top); the selected tab is opaque. The type sizes are the HIG's tvOS text
styles (C7); there is no Large Title on tvOS, so `.largeTitle` takes Title 1 and a navigation title is drawn centred
in Title 3. Every control is focusable, so unfocused ones are drawn on a translucent fill, flat; the one view
carrying `.focused()` is enlarged by a tenth with its shadow, and a focused control turns white with dark text, as
the HIG's focus pictures show. `.focused()` is the state `focused` (C17), the same as `.state(.focused)`, so a focused
text field on a phone shows its caret; its look on the TV comes from the form. tvOS has no switch: a `Toggle` row
reads On or Off (C18). A `Shelf` is a title over a row of cards that, like a horizontal `ScrollView`, runs on past
the screen's trailing edge; a `PosterCard`'s artwork is its content (shapes, symbols, text) layered over a gradient in
its tint colour, never a photograph (C23), and its title moves down with the enlarged artwork when focused. The Home
Screen is written with `HomeScreen`, a `TopShelf` (full bleed, fading into the wallpaper, C20), a `HomeDock` (the top
row on its glass shelf, C21) and a `HomeGrid` of five columns; an app's tile is 5:3, and only the focused app is named (C22).

As built (#184): the watch brought closer to the HIG's watchOS 26 pictures (buttons, toolbars, split views, page controls,
pickers and complications; they are 364 pixels wide for the display's 208 points). The toolbar's circles are 35 points,
as the pictures measure. The time and the title are 17 points, 15 from the trailing side, and the content starts 60
points down under them. A stack without padding of its own stands 15 points from the sides, where the pictures' buttons
stand. Green is the prominent default because the pictures fill the primary button with it, while the title keeps the
accent. Apple writes the display's tint with `.containerBackground(.blue.gradient, for: .navigation)`; black stays the
default, as in most of the pictures, and the title is white on a tint. The HIG says a split view shows its list or a
detail full screen; a mockup shows the list, and a detail is written as a `NavigationStack(back: true)` of its own.
The root `TabView`'s selected page gives the title and the tint. The pictures show no long title, so the ellipsis is
drawn from knowledge of watchOS, not from a picture.

The renderer gives a gauge its value and its gradient's colours as custom properties at `watch` alone, so every other form
keeps its markup; a `WatchFace` or `Complication` drawn in another form looks as before. CSS cannot bend text: the
corner's text is straight, turned to the dial. A `.primaryAction` item is a circle in the trailing corner, where watchOS
hides it above the scrolling content.

As built (#191): the TV compared with the HIG's tvOS pictures (checked 2026-12-15). An app's artwork is wide, as in the
pictures of the app icons page: the ground fills the tile and the glyph is not cropped (C22). tvOS's layers, which move
apart on focus, are not drawn: a mockup stands still. A tab's symbol stands beside its title, as the HIG's search tab
shows it; its other tab bars are text only, which a tab without `systemImage` stays (C7). A poster's title always shows
(C23): the HIG's text on lockups says a title may wait for the focus, but its picture of posters shows one under each.
The HIG describes the focus as elevation and illumination; its pictures show the focused artwork lighter, and the exact
gradient is drawn anew (C30). No picture of the Home Screen's wallpaper was found: the light and the dark one are drawn
anew, because the HIG says that tvOS has both appearances. No picture of a toggle was found either: On and Off stay the
words, and a mockup in another language gives its own (C18).

As built (#194): the gallery's visionOS and tvOS entries draw every sample at `fit` in the platform's form, which showed two
faults. The ornaments were placed against a window a `fit` figure does not have, and were cut off (C31); the rows' layout
broke the grid of a `.columns` form, at the `tv` device too (C32).

As built (#196): the watch's controls and presentations, compared with the pictures of the guidelines' pages on sliders, pickers,
alerts, action sheets, sheets and progress indicators (checked 2026-12-15). Before, they were the phone's, some wider than the
display: a thumb on the slider, a compact date button, a bottom sheet with a grabber. No picture shows a watch's stepper or text
field: the stepper takes the slider's platter, the field a list row's (C33, C35). The pictures of a date and of a time are two
screens, so a picker of both shows the first with its Next button (C34). A sheet's `actions:` are written as they stand in a
phone's bar, Cancel first, so the watch takes the last one as the primary (C36).
