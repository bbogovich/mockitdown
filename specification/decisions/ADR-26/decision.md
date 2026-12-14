---
id: ADR-26
title: Vendor artwork follows each design system's licence
status: active
version: 0.24.0
rev: 1
page: ADR.2
slot: decisions
order: 999
source: [SRC-28]
constrains: [R-PACK-034, R-PACK-035, R-PACK-008]
refs: [ADR-16, ADR-5, R-PACK-008, R-PACK-034, R-PACK-035]
hash: 83ae37031e70
---

D1: Before a pack reproduces a design system's icons, logos or token files, the system's licence is checked and cited (URL and date) in the pack's source record and requirement; the pack reproduces artwork only as that licence allows, and otherwise draws its own equivalents in the repository in the system's style (ADR-16.D4 still applies: never fetched at run time).
D2: `slds` copies the SLDS icons it maps byte for byte from the Salesforce icon set (CC BY-ND 4.0, SRC-28#licences) into `shared/packs/slds/icons/`, unchanged — colour and size are applied by the stylesheet when the icon is drawn, never by editing the file — and ships the licence's attribution (`shared/packs/slds/icons/LICENSE.md`: the work, Salesforce, Inc. as licensor, the licence and its URL, and the statement that the files are unmodified) beside them; its token values are the pack's own approximations (D5), because the packages that publish SLDS 2's styling hooks (`@salesforce-ux/design-system-2` 2.264.2, `@salesforce-ux/design-tokens` 4.1.0, checked 2026-12-14) ship Salesforce's Terms of Use, and BSD 3-Clause covers SLDS 1 only.
D3: `atlassian` copies no file of the Atlassian Design System — no icon, logo, token or component source — because ADS's licence (https://atlassian.design/license, checked 2026-11-29) limits use to Atlassian add-ons and forbids distribution and derivative works, although its npm packages declare Apache-2.0; the pack's icons and logos are drawn anew in the repository in ADS's visual style, and its token values are the pack's own approximations (D5), because the licence counts the documentation as part of ADS (read again 2026-12-14).
D4: A mark drawn by either pack (the Salesforce cloud, the Atlassian, Jira and Confluence logos) carries the pack's `trademarks` notice (ADR-16.D3, R-PACK-008.C11); example content stays invented (ADR-16.C2).
D5: Where a design system's terms do not clearly allow its token values to be redistributed, a pack uses values of its own that approximate the look: a palette built in the repository by a rule of its own (a few hues chosen by eye, shades computed from them), sizes from the pack's own scale, and token names of its own; it names no token of the system and publishes no table that maps its values to the system's.
O1: rejected: copying ADS's icons because the npm packages say Apache-2.0 — the design system's own licence is the narrower grant and governs its visual assets; the conservative reading avoids a licence dispute in a published package.
O2: rejected: redrawing SLDS's icons — CC BY-ND permits the unchanged originals, which are more faithful, and a redrawn copy of a licensed icon could itself be a derivative work.
O3: rejected: adding `@salesforce-ux/design-system` or Atlaskit as a dependency — global dependency rules and the static-file rule (ADR-5).
O4: rejected: keeping the published SLDS 2 and documented ADS values and recording their terms — the developer chose approximation on 2026-12-14 (#154, #155).
O5: rejected: SLDS 1's BSD-licensed values for `slds` — the pack would no longer look like SLDS 2.
C1: An SLDS icon file may never be edited in the repository; a different look needs a different icon or the stylesheet.
C2: The `atlassian` icons are approximations; their fidelity is reviewed by eye (R-PACK-035.TC-M1).
C3: `slds` and `atlassian` differ slightly in colour from the products they imitate; R-PACK-034.TC-M1 and R-PACK-035.TC-M1 judge them recognisable, not equal.
