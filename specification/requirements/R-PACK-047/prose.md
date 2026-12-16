**Requirement.** Platforms of a pack (F-3.C22, F-18.C16, SRC-32).

**Rationale.** A pack was listed once, in one group, and its element samples were drawn at `fit`, which for SwiftUI means as
on an iPhone. A framework that spans a Mac, a phone and a watch needs to be found under each and to show each one's controls.

**One pack, not several.** The author's code has one import on every platform, and the device form already decides the look.
Platforms therefore change only how a pack is presented (C3), and the renderer needs only a way to draw a `fit` sample as
another form (C4), which idioms already do for a whole screen (R-PACK-002.C12).

As built (#194): the gallery. The address always names the platform, so a link copied from the default entry stays right
if the pack's default changes; links without it keep working. The entry's facts are the platform's, not the pack's.

As built (#198): the designer. Its one place to choose a pack is the inspector's Mockup tab (R-TOOL-007.C10). The pack is
shown in the toolbar (R-TOOL-003.C10), and it decides what the gallery of elements lists (R-TOOL-004), what Wrap and
Convert suggest (R-EDIT-009.C13) and what a new mockup starts with (R-TOOL-015.C6); all of them read the platform alike.

| Chosen | The mockup's own options afterwards |
|---|---|
| SwiftUI for macOS | `pack: swiftui`, `device: desktop` |
| SwiftUI for iOS and iPadOS | `pack: swiftui`, `device: phone` |
| MUI after SwiftUI for macOS | `pack: mui`; the `device: desktop` that came with macOS goes |

The device already says the platform, so `platform` is not written beside it: a second source of the same fact could
disagree with the first when only the device is changed. It is written only for a pack where two platforms share
a device. `fit` says no platform, so a mockup with `device: fit` and no `platform` counts as the pack's default one, as it
is drawn: choosing `fit` after macOS shows SwiftUI for iOS and iPadOS.

The platform narrows only what is offered. An element it lacks, already in the mockup, pasted, typed or added by name,
renders and is edited as before (C3). The choices of a variant and of a device are not narrowed either.

As built (#211): a shared example on a platform without its device. The six complex layouts name `device: "desktop"`. #194
drew them on the iPhone for iOS and iPadOS, where they were cramped and cut. The named device says how much room a layout
needs, so a platform without it offers the most it has:

| Named by the example | On SwiftUI for iOS and iPadOS | On SwiftUI for macOS |
|---|---|---|
| `desktop` (`mail-client`, `kanban-board`, …) | `tablet`, the widest of its forms | `desktop` |
| none (`sign-in`, `wizard`, …) | the default device, `phone` | the default device, `desktop` |

The platform does not name its wide form: the widths of the pack's forms already say it, so a new platform needs no new key.
