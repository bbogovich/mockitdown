---
id: TC-1
title: The OPENSTEP pack, its colour and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
---

1. Python test (`test_retro_openstep.py`): the pack's `framework`, `version`, modules and label "OPENSTEP 4.2 (1997)";
   `import OpenStep` and `import OPENSTEP` select `openstep`, and `nextstep` no longer accepts them; the pack stands
   in the Retro group after `cde` and before `macos9`.
2. It offers every element, element name, icon name, device and option of `nextstep`, and every element sample renders
   without a diagnostic in the same structure as in `nextstep`; the Application Kit's rules come from the partial
   `_partials/next-appkit.css`, imported by both packs.
3. The frame, menu and control tokens are `nextstep`'s greys; the icons, the workspace background, pictures and
   charts are in colour, in light and dark, and no dither filter is applied; every icon `nextstep` draws has a colour
   version but for the check mark, the two arrows, Reply, Forward and Improv's icon.
4. The NeXT logo is a glyph on the Dock's first tile and the trademark notice is declared; the three examples
   `openstep-desktop`, `openstep-running` and `openstep-project-builder` are shared patterns for `openstep` only, on
   the `screen` device with chrome `none` and a title starting "OPENSTEP 4.2: ", and show colour; every other
   shared example is shown; the Reference page, the gallery entry and the conformance case `openstep-screen` are
   generated.
5. The pack page states the screen size, every token colour with its source and that OPENSTEP had no dark mode;
   `nextstep`'s page names the greyscale NeXTSTEP 3.x and links to `openstep`; the History's timeline row and the
   section "OPENSTEP and the purchase of NeXT" with its `openstep` block link to the pack page and back.
6. Browser test (`retro-openstep.spec.mjs`): in the gallery, the examples open on the 1120 × 832 screen in light and
   dark with the workspace background `#555577`, the key window's title bar black (white in dark) and the others
   grey, the windows inside the screen and left of the Dock, the Dock at the right edge from the NeXT logo to the
   Recycler, and the icons in colour.
