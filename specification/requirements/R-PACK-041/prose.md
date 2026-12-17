**Requirement.** Mac Catalyst pack (F-3.C20, SRC-31).

**Rationale.** A team that ships its iPad app on the Mac must choose between the two idioms, and the choice changes every
control and size. The pack shows both from one source.

**The scale.** Apple documents 77 % for the iPad idiom (SRC-31#refs).

Built in one issue: most of the drawing is the `swiftui` pack's.

**What the Mac elements of `swiftui` change here (#195).** The Mac idiom is swiftui's `desktop` form, so its sheets are cards, its
`TabView` is a segmented control and its unstyled SwiftUI buttons are push buttons; the iPad idiom is the `tablet` form and did not change.

**The stepper (#213).** `UIStepper` was drawn with minus and plus in both idioms. A Catalyst app run on macOS 27 draws `UIStepper` and
SwiftUI's `Stepper` alike: up and down arrows in the Mac idiom, the capsule of minus and plus in the iPad idiom (C3).

**The colour well and the spinner (#216).** Measured on a Catalyst app on macOS 27.2: `UIColorWell` is a capsule of 48 × 24 points
of its colour in a light rim in both idioms (it was a disc of the colour inside a ring of every hue), and `UIActivityIndicatorView` is 16 points in the Mac
idiom and 20 in the iPad idiom (it was swiftui's larger spinner in both). The iPad idiom is drawn at 77 %, so its sizes are written larger to show these (C3).
