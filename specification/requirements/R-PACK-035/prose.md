**Requirement.** Atlassian Design System pack (F-3.C2, SRC-28).

**Rationale.** The Atlassian Design System is the design language of Jira, Confluence and the other Atlassian
Cloud products, published as design tokens and the Atlaskit React components; its current visual refresh
changes the colours, the typography (Atlassian Sans) and the icons. Mockups of Atlassian apps, and of apps
that sit beside them in a team's tools, need its top and side navigation, the Jira board and issue view and the
Confluence page; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). The npm packages declare Apache-2.0, but the Atlassian Design System's
own licence restricts its use to Atlassian add-ons and forbids distribution and derivative works. mockitdown
is not an add-on, so the pack copies no ADS file: its icons and logos are drawn anew, and its token values are
the documented colours and sizes written as the pack's own tokens. Fidelity of the icons is checked by eye
(TC-M1).

**Not in scope.** The legacy (pre-refresh) ADS look, Trello and Bitbucket screens; Atlassian Sans is not
bundled.

Built in two issues: #142 the pack and `atlassian-board` (C1–C9, C11, C12 and C10's first example), #143
`atlassian-page`, `atlassian-issue` and the shared examples checked (the rest of C10).
