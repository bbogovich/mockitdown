A real screen never paints siblings over each other (SRC-9): when a row runs out of room SwiftUI
wraps or truncates its text, and the controls keep their size.

**As built.** In an `HStack`, toolbar or labelled row every child but text, spacers and fillers
(`maxWidth: .infinity`) keeps `min-width: min-content`; text is `overflow-wrap: break-word`, so it wraps
at word boundaries first and breaks a long word only when it must. At `fit` a `MessageBubble` takes a
conversation's width (300 points) so that its 75 % bubble holds a short text on one line and wraps a
long one. Segments of a control group that share a border, and avatar stacks, overlap by a negative
margin on purpose; the geometry test leaves those pairs out.

**Crowded rows (as built, #102).** An `HStack` or toolbar without a frame height wraps. Text in it, and a
`VStack` holding no `Spacer` or filler, starts at its longest word and grows to its natural width before a
`Spacer` takes any room, so a toolbar title never collapses to one character per line, and a title beside a
search field and buttons wraps between its words while the row stays on one line. Every other child (a
button, a field, a pack's fixed-width icon) is measured at its natural width: when it does not fit on the
line it moves to the next one rather than shrinking. A row with a frame height keeps one line, because a
second line would have nowhere to go.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.
