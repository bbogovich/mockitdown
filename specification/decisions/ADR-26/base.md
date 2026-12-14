---
id: ADR-26
title: Vendor artwork follows each design system's licence
status: active
version: 0.21.0
rev: 0
page: ADR.2
slot: decisions
order: 999
source: [SRC-28]
constrains: [R-PACK-034, R-PACK-035, R-PACK-008]
refs: [ADR-16, ADR-5]
hash: cb570edb7728
---

D1: Before a pack reproduces a design system's icons, logos or token files, the system's licence is checked and cited (URL and date) in the pack's source record and requirement; the pack reproduces artwork only as that licence allows, and otherwise draws its own equivalents in the repository in the system's style (ADR-16.D4 still applies: never fetched at run time).
D2: `slds` copies the SLDS icons it maps byte for byte from the Salesforce icon set (CC BY-ND 4.0, SRC-28#licences) into `shared/packs/slds/icons/`, unchanged — colour and size are applied by the stylesheet when the icon is drawn, never by editing the file — and ships the licence's attribution (`shared/packs/slds/icons/LICENSE.md`: the work, Salesforce, Inc. as licensor, the licence and its URL, and the statement that the files are unmodified) beside them; its stylesheet takes SLDS 2's published styling-hook values (BSD 3-Clause code) as token values without copying SLDS's CSS files.
D3: `atlassian` copies no file of the Atlassian Design System — no icon, logo, token or component source — because ADS's licence (https://atlassian.design/license, checked 2026-11-29) limits use to Atlassian add-ons and forbids distribution and derivative works, although its npm packages declare Apache-2.0; the pack's icons and logos are drawn anew in the repository in ADS's visual style, and its token values are the colours, sizes and spacings ADS documents, written as the pack's own tokens.
D4: A mark drawn by either pack (the Salesforce cloud, the Atlassian, Jira and Confluence logos) carries the pack's `trademarks` notice (ADR-16.D3, R-PACK-008.C11); example content stays invented (ADR-16.C2).
O1: rejected: copying ADS's icons because the npm packages say Apache-2.0 — the design system's own licence is the narrower grant and governs its visual assets; the conservative reading avoids a licence dispute in a published package.
O2: rejected: redrawing SLDS's icons — CC BY-ND permits the unchanged originals, which are more faithful, and a redrawn copy of a licensed icon could itself be a derivative work.
O3: rejected: adding `@salesforce-ux/design-system` or Atlaskit as a dependency — global dependency rules and the static-file rule (ADR-5).
C1: An SLDS icon file may never be edited in the repository; a different look needs a different icon or the stylesheet.
C2: The `atlassian` icons are approximations; their fidelity is reviewed by eye (R-PACK-035.TC-M1).
<!-- file: prose.md -->
**Context.** ADR-16 as revised (SRC-23) has packs draw the real logos and icons of the systems they imitate.
Design systems publish their artwork under their own licences, which differ: SLDS licenses its icons under
CC BY-ND 4.0, and the Atlassian Design System limits its use to Atlassian add-ons (SRC-28#licences).

**Decision.** Check the licence first and follow it: copy SLDS's icons unchanged with attribution, and draw
the Atlassian pack's artwork anew. Both packs carry trademark notices.

**Consequences.** `slds` ships a folder of unmodified icon files and an attribution file that must travel with
them (also in the Python package's copy of `shared/`). `atlassian`'s icons are the pack's own drawings and are
checked by eye. The same check precedes any future pack built on a vendor's design system.
