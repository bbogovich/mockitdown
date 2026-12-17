Presentations and navigation containers are where SwiftUI's look is most distinctive (SRC-9). The
clauses fix the visible structure of each; at `fit` they are drawn whole (R-DEV-008).

SwiftUI writes an alert's and a confirmation dialog's buttons in the closure
(`.alert("Delete?", isPresented: $p) { Button("Delete", role: .destructive) }`), so the `Alert` and
`ConfirmationDialog` elements take their `Button` children as actions (C9); `actions:` still works and
wins when given. Because the dialog role is shared, this holds in every pack whose alert is a dialog, as
do the popover's placeholder anchor (C10) and the one-item tab bar of a lone `Tab` (C11).

As built (#12): the column titles of a split view come from each column's `.navigationTitle`, drawn as a
large title on the sidebar and content columns and inline on the detail; on a desktop the sidebar title
is small and secondary until the macOS floating sidebar of R-DEV-010.C3 replaces it. `.balanced` keeps
the columns side by side as `.automatic` does; `.prominentDetail` floats the sidebar as a glass panel
over the full-width detail. On iPadOS and macOS chrome, a confirmation dialog takes the alert's card.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.

**Re-checked at 0.11.0.** Its cited items A-PACK-2, R-PACK-013 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

**As built (#213).** SwiftUI takes an alert's text fields from the closure of its buttons, so they arrive among the actions. They used to
take the look of a button without its capsule and to count as a third action, which stacked Cancel and OK (C12).

**The page dots (#216).** On an iPad and a Mac the floating tab bar's rules came after the page style's and won: the dots of
`.tabViewStyle(.page)` were drawn as a wide bar of large pills at the top. They are now the dots of 8 points near the bottom of the
pages on every device, and at `fit` they stay over the bottom of the pages in a frame of fixed height too, where they were pushed out (C6).
