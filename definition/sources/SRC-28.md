---
id: SRC-28
title: "Prompt: packs for Salesforce Lightning (SLDS 2) and the Atlassian Design System"
recorded: 2026-11-29
---

The developer's prompt of 2026-11-29, verbatim.

<a id="prompt"></a>

> Add packs for Salesforce Lightning (SLDS 2), Atlassian Design System.

<a id="reading"></a>

How it is read (recorded with the change, 2026-11-29):

- **Two web UI kits** (`#kits`): `slds` imitates the Salesforce Lightning Design System 2 — SLDS 2 with its
  Cosmos theme, built on global styling hooks (`--slds-g-*`) — and `atlassian` the Atlassian Design System
  (ADS): its design tokens, its Atlaskit React components and the current visual refresh (the refreshed
  colours, typography and iconography). Both are framework packs of the Web group like `carbon`, `sapui5`,
  `primer` and `prime`, not operating-system packs: no period rules (R-PACK-031 applies to system packs),
  no desktop or running-applications examples.
- **Real artwork** (`#artwork`): ADR-16 as revised (SRC-23#logos) — real logos and icons, drawn or kept in the
  pack's own files, never fetched, with a `trademarks` notice — applied as each system's licence allows
  (`#licences`).
- **Examples** (`#examples`): typical screens of each system — for SLDS a Lightning record page and a list
  view under the global header, for ADS a Jira-like board and a Confluence-like page with the side navigation —
  and the shared examples checked in each pack.

<a id="licences"></a>

Licences, checked 2026-11-29:

- **SLDS.** The design system's source code is BSD 3-Clause
  (https://github.com/salesforce-ux/design-system/blob/main/LICENSE.txt; npm `@salesforce-ux/design-system`
  2.26.3 declares `BSD-3-Clause`). Its icons and images are licensed under Creative Commons
  Attribution-NoDerivatives 4.0 International
  (https://github.com/salesforce-ux/design-system/blob/main/LICENSE-icons-images.txt, linking
  https://creativecommons.org/licenses/by-nd/4.0/legalcode; the README's "Licenses" section says the same,
  and npm `@salesforce-ux/icons` 10.18.1 ships `License-for-icons.txt` with the same CC BY-ND 4.0 text). CC BY-ND
  allows copying and redistributing the icons unchanged, commercially included, with attribution and a link to
  the licence; a modified icon may not be distributed.
- **ADS.** The npm packages `@atlaskit/icon` 38.2.0, `@atlaskit/logo` 23.3.3 and `@atlaskit/tokens` 20.15.0
  declare `Apache-2.0` and ship an Apache 2.0 `LICENSE` (registry.npmjs.org, checked 2026-11-29). The
  Atlassian Design System licence (https://atlassian.design/license, checked 2026-11-29) is narrower: it grants
  use of "the Atlassian Design System, including documentation, visual assets, incorporated libraries,
  plugins, sticker sheets, code packages" only "in connection with creating, testing, otherwise using, and
  distributing plugins, extensions, add-ons or other software products or services that interoperate or are
  integrated with Atlassian's software", and forbids modifying ADS, creating derivative works and distributing
  it "in whole or in part, to any third party". mockitdown is not an Atlassian add-on, so the pack copies none of
  ADS's icon, logo or token files and draws its artwork in-repo (ADR-26).
