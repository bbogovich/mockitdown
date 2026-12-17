Each style must look like the native style it names (SRC-9, F-3.C7). The clauses list the visible
parts that make each style recognisable; colours, sizes and radii come from the pack's tokens, which
follow Apple's iOS 26 and macOS 26 design resources.

As built (#11): the styles are CSS in the `swiftui` pack over role markup that both renderers emit.
Where a style needs parts the generic markup lacks, the renderers draw them for the SwiftUI style names
only: one menu button for a `.compactMenu`/`.menu` control group, the date and time capsules, the
`.wheel` columns and the field stepper of a date picker, the open arc of an `.accessoryCircular` gauge,
the dot of an `.accessoryLinear` gauge and the bounds of any gauge, and the wheel of a picker. A wheel
shows the selection with two neighbours on each side, the way the iOS wheel shows five rows. A text
field keeps its title as its accessible name when its text replaces the placeholder, which is what the
macOS columns form shows as the row's label.

A selected table row wins over the Mac's alternating row stripes: the gallery's Mac example (#15) selects the second, striped row, which used to keep its stripe under white text.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at 0.11.0.** Its cited items A-PACK-2, R-PACK-013 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

A button is a whole row of a form on iOS and iPadOS, but a push button on the Mac, which sizes it to its title (C17, as built
in #189). `catalyst` inherits both: its Mac idiom, drawn as the `desktop` form on every device, sizes the button, and its iPad
idiom, drawn as the `tablet` form, keeps the row.

**As built (#213).** The circular style of a progress view without a value hid its ring and drew nothing in its place, everywhere but on
the Mac and the watch, which have rules of their own (C19). It is drawn still, like every other indicator of the pack, so a reader who
asks for reduced motion sees the same. `PointMark` shared the line's kind (C20), and a colour picker always showed the accent (C18).

**Points by their x (#216).** A `PointMark` with a number for x was placed by its order in the code, as a category, so a scatter
chart's points stood evenly spaced. They now stand at their x on a linear axis when every x is a number, and Swift Charts' opaque dot of
8 points replaces the small translucent one (C20).
