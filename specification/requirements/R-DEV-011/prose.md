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
