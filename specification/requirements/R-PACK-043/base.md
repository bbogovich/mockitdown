---
id: R-PACK-043
title: Ionic pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 17
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-DEV-001]
hash: a8b3c11039ac
---

C1: The pack `ionic` MUST imitate the Ionic Framework 9 in both its modes, with `framework` naming it, `version` "9", and the import modules `Ionic`, `IonicReact`, `IonicAngular` and `IonicVue`, listed in the Mobile group.
C2: Its default device MUST be `phone` with chrome `ios`, drawing Ionic's `ios` mode, as `phone-landscape`, `tablet` and `tablet-portrait` (chrome `ipados`) do; the device form `phone-android` (412 × 915, chrome `android`), which the pack's `sizes` adds, and `desktop` and `wide` (chrome `browser`) MUST draw its `md` mode; the modifier `.mode(.ios)` or `.mode(.md)` on the screen MUST override the form's mode.
C3: Its tokens MUST be Ionic's default palette (primary, secondary, tertiary, success, warning, danger, light, medium, dark with their shades and tints) in light and dark, taken from `@ionic/core`, with each mode's sizes and fonts. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `IonApp`, `IonHeader`, `IonToolbar`, `IonTitle` (small, large), `IonButtons`, `IonBackButton`, `IonMenuButton`, `IonContent`, `IonFooter`, `IonTabs`, `IonTabBar`, `IonTabButton`, `IonMenu`, `IonSplitPane`, `IonGrid`, `IonRow`, `IonCol`, `IonList` (inset), `IonListHeader`, `IonItem`, `IonItemDivider`, `IonItemSliding`, `IonItemOption`, `IonLabel`, `IonNote`, `IonCard`, `IonCardHeader`, `IonCardTitle`, `IonCardSubtitle`, `IonCardContent`, `IonButton` (solid, outline, clear), `IonFab`, `IonFabButton`, `IonInput`, `IonTextarea`, `IonSearchbar`, `IonSelect`, `IonCheckbox`, `IonRadioGroup`, `IonRadio`, `IonToggle`, `IonRange`, `IonSegment`, `IonSegmentButton`, `IonDatetime`, `IonChip`, `IonBadge`, `IonAvatar`, `IonThumbnail`, `IonImg`, `IonIcon`, `IonProgressBar`, `IonSpinner`, `IonSkeletonText`, `IonRefresher`, `IonAccordion`, `IonAccordionGroup`, `IonBreadcrumbs`, `IonAlert`, `IonActionSheet`, `IonModal` (card, sheet), `IonPopover`, `IonToast` and `IonLoading`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Ionicons (outline in `ios` mode, sharp or filled in `md` mode), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: The pack MUST declare a `trademarks` notice for each mark it draws, and none when it draws none.
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["ionic"]`: `ionic-tabs-ios` (a travel app with a large title, a card list and a tab bar, at `phone`), `ionic-tabs-md` (the same source at `phone-android`) and `ionic-split-pane` (a mail app with its menu beside the content, at `tablet`); application content is invented (ADR-16.C2), the example-site page MUST show the first two one after the other, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: Every element of C4 MUST draw both modes where Ionic does (the header's centred title and translucent bar against the left title and shadow, the tab bar, buttons, toggles, inputs, alerts, action sheets, segments), and the conformance corpus MUST hold the cases `ionic-tabs-ios` and `ionic-tabs-md`.
V1: One source at `phone` and `phone-android` shows a centred title and an iOS switch in the first and a leading title and a Material switch in the second.
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
---

1. `IonicPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Mobile group directly after `android` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `ionic-tabs-ios` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `ionic-tabs-ios` exists and both variants match it.
4. Browser test: one source at `phone` and `phone-android` draws the differences C9 names, and `.mode(_:)` overrides the
   form.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C7]
---

The gallery's Examples tab for the pack lists `ionic-tabs-ios`, `ionic-tabs-md` and `ionic-split-pane` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C2, C3, C4, C7, C9]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Ionic's component documentation in both modes (https://ionicframework.com/docs/components), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Ionic pack (F-3.C20, SRC-31).

**Rationale.** An Ionic app ships one source that looks native on both phones. Its two modes are chosen by the platform, so
the pack lets the device form choose them, and shows both from one block's text.

**Group.** Its default device is a phone, so it is listed with the mobile packs (R-PACK-012.C5), although the roadmap page
listed it under Web.

Built in two issues: the pack with both `ionic-tabs-*` examples, then `ionic-split-pane` and the shared examples.
