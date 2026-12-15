**Requirement.** Platforms of a pack (F-3.C22, F-18.C16, SRC-32).

**Rationale.** A pack was listed once, in one group, and its element samples were drawn at `fit`, which for SwiftUI means as
on an iPhone. A framework that spans a Mac, a phone and a watch needs to be found under each and to show each one's controls.

**One pack, not several.** The author's code has one import on every platform, and the device form already decides the look.
Platforms therefore change only how a pack is presented (C3), and the renderer needs only a way to draw a `fit` sample as
another form (C4), which idioms already do for a whole screen (R-PACK-002.C12).
