**Requirement.** Salesforce Lightning Design System 2 pack (F-3.C2, SRC-28).

**Rationale.** SLDS is the design system of Salesforce's Lightning Experience; SLDS 2, with its Cosmos theme,
moves its styling to global styling hooks (`--slds-g-*` CSS custom properties), which map one for one onto a
pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
(global header and navigation bar), its record pages and its list views; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). SLDS's code is BSD 3-Clause and its icons CC BY-ND 4.0: the pack
copies the icons it needs unchanged, with the licence's attribution beside them, and takes the styling hooks'
values as its token values. A test keeps the copied files byte-identical to the originals.

**Not in scope.** The Salesforce mobile app's own screens beyond its frame, Experience Cloud themes and the
older SLDS 1 (Salesforce Lightning) look; Salesforce Sans is not bundled.

Built in two issues: #140 the pack and `slds-record-page` (C1–C9, C11, C12 and C10's first example), #141
`slds-list-view`, `slds-home` and the shared examples checked (the rest of C10).
