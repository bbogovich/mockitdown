---
id: R-PACK-043
title: Ionic pack
status: active
version: 0.25.27
rev: 3
page: PACK.5
slot: reqs
order: 17
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-DEV-001]
hash: e22fbe7e4a49
refs: [ADR-16, R-PACK-018, R-WEB-004]
pins: [specification@0.26.26]
---

C1: The pack `ionic` MUST imitate the Ionic Framework 9 in both its modes, with `framework` naming it, `version` "9", and the import modules `Ionic`, `IonicReact`, `IonicAngular` and `IonicVue`, listed in the Mobile group.
C2: Its default device MUST be `phone` with chrome `ios`, drawing Ionic's `ios` mode, as `phone-landscape`, `tablet` and `tablet-portrait` (chrome `ipados`) do; the device form `phone-android` (412 × 915, chrome `android`), which the pack's `sizes` adds, and `desktop` and `wide` (chrome `browser`) MUST draw its `md` mode; the modifier `.mode(.ios)` or `.mode(.md)` on the screen MUST override the form's mode.
C3: Its tokens MUST be Ionic's default palette (primary, secondary, tertiary, success, warning, danger, light, medium, dark with their shades and tints) in light and dark, taken from `@ionic/core`, with each mode's sizes and fonts. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records. Text an author colours with one of the core's named colours (`.foregroundStyle(.green)`) is not a component of the kit: in each of them, and in `success` and `warning`, it MUST keep that contrast with an ink of its own, as a key figure's rise MUST, while fills, shapes and Ionic's own components keep Ionic's colour.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `IonApp`, `IonHeader`, `IonToolbar`, `IonTitle` (small, large), `IonButtons`, `IonBackButton`, `IonMenuButton`, `IonContent`, `IonFooter`, `IonTabs`, `IonTabBar`, `IonTabButton`, `IonMenu`, `IonSplitPane`, `IonGrid`, `IonRow`, `IonCol`, `IonList` (inset), `IonListHeader`, `IonItem`, `IonItemDivider`, `IonItemSliding`, `IonItemOption`, `IonLabel`, `IonNote`, `IonCard`, `IonCardHeader`, `IonCardTitle`, `IonCardSubtitle`, `IonCardContent`, `IonButton` (solid, outline, clear), `IonFab`, `IonFabButton`, `IonInput`, `IonTextarea`, `IonSearchbar`, `IonSelect`, `IonCheckbox`, `IonRadioGroup`, `IonRadio`, `IonToggle`, `IonRange`, `IonSegment`, `IonSegmentButton`, `IonDatetime`, `IonChip`, `IonBadge`, `IonAvatar`, `IonThumbnail`, `IonImg`, `IonIcon`, `IonProgressBar`, `IonSpinner`, `IonSkeletonText`, `IonRefresher`, `IonAccordion`, `IonAccordionGroup`, `IonBreadcrumbs`, `IonAlert`, `IonActionSheet`, `IonModal` (card, sheet), `IonPopover`, `IonToast` and `IonLoading`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Ionicons (outline in `ios` mode, sharp or filled in `md` mode), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: The pack MUST declare a `trademarks` notice for each mark it draws, and none when it draws none.
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["ionic"]`: `ionic-tabs-ios` (a travel app with a large title, a card list and a tab bar, at `phone`), `ionic-tabs-md` (the same source at `phone-android`) and `ionic-split-pane` (a mail app at `tablet` in the iOS mode: the menu with its account, mailboxes and labels at 28 % of the width, at least 270 points, beside the inbox and its toolbar, the selected mailbox in the primary colour, unread messages marked by a dot and no menu button); application content is invented (ADR-16.C2), the example-site page MUST show the first two one after the other, and every shared example MUST render in the pack without a diagnostic in either mode, its controls in the kit's style: the core's buttons, switches, check boxes, radio buttons, sliders, segmented controls, chips, breadcrumbs, accordions, floating buttons, text fields, search fields, pickers, date pickers, cards and lists drawn as Ionic's in both modes, and the named red and green as its danger and success colours where they fill.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: Every element of C4 MUST draw both modes where Ionic does (the header's centred title and translucent bar against the left title and shadow, the tab bar, buttons, toggles, inputs, alerts, action sheets, segments), and the conformance corpus MUST hold the cases `ionic-tabs-ios` and `ionic-tabs-md`.
V1: One source at `phone` and `phone-android` shows a centred title and an iOS switch in the first and a leading title and a Material switch in the second.
