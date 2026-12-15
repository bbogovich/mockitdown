---
id: SRC-32
title: "Prompt: SwiftUI by platform"
recorded: 2026-12-15
---

The developer's prompt of 2026-12-15, verbatim.

<a id="prompt"></a>

> SwiftUI in the docs and gallery is a bit confusing since it's strictly in the Mobile category, but is also used for desktop, watch, tv with different sets of controls or at least different variations on them.  It would make sense in the gallery to split SwiftUI up into separate desktop and mobile so that users specifically looking for desktop apps are able to find it.  It would be a single SwiftUI pack, but presented in a desktop-focused fashion for the desktop UI category and mobile-focused for phones / tablets.  There may need to be additional components defined specific to the desktop space.  If there is too much difference, then separate SwiftUI and SwiftUI-Desktop packs may make sense to avoid any confustion (assuming that one extends the other - a core SwiftUI control set plus a variant that extends and overrides controls for the appropriate environment).  Likewise, the watch variant of swiftui would make sense to have its own entry with the subsets of available components that are applicable made available in addition to watch-specific components.

<a id="reading"></a>

How it is read (recorded with the change, 2026-12-15):

- **One pack** (`#one-pack`): the prompt's first choice. Every Apple platform's code says `import SwiftUI`, the pack already
  draws each platform's controls by device form, and a screen can already be drawn in an idiom apart from its device's
  form (R-PACK-002.C12). Separate packs would make the author choose an import that real SwiftUI does not have. The
  pack instead names its platforms, and every place that lists packs shows one entry per platform (R-PACK-047).
- **The entries** (`#entries`): macOS under Desktop; iOS and iPadOS together under Mobile, as the prompt puts phones and
  tablets together; watchOS as its own entry. The prompt names the TV among the confusing ones, and visionOS is in the same
  position, so each has an entry too. The three stand in a group of their own, since they are neither desktop nor mobile.
- **Components** (`#components`): each entry offers only what Apple documents as available on that platform, with that
  platform's own components first. New ones are added for macOS and watchOS, which the prompt names (R-PACK-048).
- **Other packs** (`#others`): a pack may name platforms in the same way; none but `swiftui` does so now.
