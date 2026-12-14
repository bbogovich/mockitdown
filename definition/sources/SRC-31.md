---
id: SRC-31
title: "Prompt: the packs of the roadmap page"
recorded: 2026-12-14
---

The developer's prompt of 2026-12-14, verbatim.

<a id="prompt"></a>

> yes, proceed.  then add packs for the "recommended next packs" list.

<a id="reading"></a>

How it is read (recorded with the change, 2026-12-14). "yes, proceed" answers a question about pushing and the
clean-up queue and changes no document. The list is the example site's page "Recommended next packs"
(`python/examples/site/docs/roadmap.md`); every row of it is taken:

- **watchOS, visionOS and tvOS forms of `swiftui`** (`#forms`): three more device forms of the same pack, not new
  packs (R-DEV-011).
- **`appkit-classic`** (`#appkit`): macOS before Liquid Glass. The page says macOS 13 to 15; the pack draws macOS 14
  Sonoma, the middle one, whose windows and controls the other two share but for details. It shows a system's own
  desktop, so it follows the rules of an operating-system pack for its examples (R-PACK-040).
- **`catalyst`** (`#catalyst`): a pack over `swiftui`, since Catalyst apps are UIKit and SwiftUI apps of the iPad in a
  Mac window; both idioms, the iPad's scaled to 77 % and the Mac's (R-PACK-041).
- **`fluent-web`** (`#fluent-web`): Fluent UI React v9, with Teams apps and Office add-ins as its examples (R-PACK-042).
- **`ionic`** (`#ionic`): both modes, iOS and Material, chosen by the device form (R-PACK-043).
- **"Chakra UI v3 / Mantine"** (`#chakra-mantine`): two kits with different names, elements and looks, so two packs,
  `chakra` and `mantine` (R-PACK-044, R-PACK-045).
- **Salesforce Lightning and Atlassian** (`#shipped`): already shipped (SRC-28); their row is stale and goes.
- **Flutter** (`#flutter`): the page calls for "a thin `flutter` pack" that "would only add Flutter's own names"; it is
  taken as written, over `android`, with the Cupertino widgets in an iPhone form (R-PACK-046).
- **The page afterwards** (`#page`): each pack leaves the list when it ships. No further candidates are invented: the
  page then says that the list is done and how a site adds a pack of its own, and keeps its hidden links.

<a id="licences"></a>

Licences, checked 2026-12-14 (ADR-26.D1), from the npm registry's `license` field and the named repositories:

- Fluent UI React: `@fluentui/react-components` 9.75.3, `@fluentui/tokens`, and the icons `@fluentui/svg-icons`
  1.1.348: MIT (github.com/microsoft/fluentui, github.com/microsoft/fluentui-system-icons).
- Ionic: `@ionic/core` 9.1.0 and `ionicons` 8.1.1: MIT.
- Chakra UI: `@chakra-ui/react` 3.38.0: MIT; its documentation uses the Lucide icons (`lucide-static` 1.91.0): ISC.
- Mantine: `@mantine/core` 9.9.1: MIT; its documentation uses the Tabler icons (`@tabler/icons` 3.59.0): MIT.
- Flutter: BSD 3-Clause (github.com/flutter/flutter/blob/master/LICENSE).
- Apple publishes no licence to copy its artwork: SF Symbols, system icons and control images are drawn anew, as the
  `swiftui` pack does.

<a id="refs"></a>

References, read 2026-12-14:

- Apple, Human Interface Guidelines, *Windows* (`https://developer.apple.com/design/human-interface-guidelines/windows`):
  a visionOS window measures 1280 × 720 points by default.
- The same, *Layout*: on tvOS primary content is inset 60 points at the top and bottom and 80 points at the sides.
- The same, *Mac Catalyst*, and the WWDC 2020 session 10056: the iPad idiom scales the interface to 77 %, the Mac
  idiom draws it at 100 % with the Mac's own controls.
- Apple Watch Series 11 technical specifications (`https://www.apple.com/apple-watch-series-11/specs/`): the 46 mm
  display has 416 × 496 pixels; at the watch's scale of 2 that is 208 × 248 points (the division is ours).
