**Requirement.** Salesforce Lightning Design System 2 pack (F-3.C2, SRC-28).

**Rationale.** SLDS is the design system of Salesforce's Lightning Experience; SLDS 2, with its Cosmos theme,
moves its styling to global styling hooks (CSS custom properties), which name the
same roles as a pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
(global header and navigation bar), its record pages and its list views; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). The icons are CC BY-ND 4.0 (`License-for-icons.txt` of
`@salesforce-ux/icons` 10.18.1): the pack copies the ones it needs unchanged, with the licence's attribution beside
them, and a test keeps the copied files byte-identical to the originals. The token values are the pack's own
approximations (ADR-26.D5): the packages that publish the SLDS 2 hooks ship Salesforce's Terms of Use, not the BSD
licence of SLDS 1, and the developer chose on 2026-12-14 (#154) to approximate them.

**The values** and the rule that makes them are on the implementation page *Salesforce Lightning (slds)*. The
comparison with SLDS 2 that C3 needs is made once, while building, and only its result is recorded: a list of the
originals in a test would publish them again.

**Not in scope.** The Salesforce mobile app's own screens beyond its frame, Experience Cloud themes and the
older SLDS 1 (Salesforce Lightning) look; Salesforce Sans is not bundled.

Built in two issues: #140 the pack and `slds-record-page` (C1–C9, C11, C12 and C10's first example), #141
`slds-list-view`, `slds-home` and the twelve shared examples looked at in light and dark (the rest of C10).
