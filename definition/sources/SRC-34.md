---
id: SRC-34
title: "Prompt: the final, colour version of NeXTSTEP"
recorded: 2026-12-17
---

The developer's prompt of 2026-12-17, verbatim (the same message asked for instructions for publishing the
TypeScript package to npm, which was answered in conversation and is not part of this change).

<a id="prompt"></a>

> Add final, color version of NextStep

<a id="reading"></a>

How it is read (recorded with the change, 2026-12-17):

- **Final.** The last release of the NeXTSTEP line is OPENSTEP 4.2 for Mach, which leads say NeXT shipped
  in January 1997, shortly before Apple's purchase of NeXT closed; a bug-fix pre-release followed in
  September 1997 (leads checked 2026-12-17, to be confirmed at a primary source by the builder:
  <https://www.mactech.com/content/md1-apple-cuts-prices-openstep-enterprise>,
  <https://computerhistory.org/collections/catalog/102707236>).
- **Colour.** NeXTSTEP drew in colour from NeXTSTEP 2.0 on colour displays (the NeXTstation Color and the
  NeXTdimension, and later Intel PCs); the window frames, menus and controls stayed in greys, while icons,
  pictures, the colour panel and documents showed colour. The existing `nextstep` pack draws the two-bit
  greyscale of the original MegaPixel display and degrades every colour to its four greys (R-PACK-008.C23).
- **As a new pack.** Each version of a system with its own look is its own Retro pack (`win1`, `win2`,
  `win31`; `mac-classic`, `macos9`), so the colour version is a new pack `openstep`, listed by its year,
  and `nextstep` stays as it is. The import module `OpenStep`, which `nextstep` accepted, moves to the new
  pack, whose name it is.
