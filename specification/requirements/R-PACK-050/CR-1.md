---
id: R-PACK-050.CR-1
target: R-PACK-050
kind: correction
version: 0.29.1
date: 2026-12-17
issue: "#237"
summary: "as built (#237): the check mark, the two arrows, Reply, Forward and Improv's icon stay black as in nextstep; TC-1 (test_retro_openstep.py, retro-openstep.spec.mjs) and TC-M1 written; the prose names the label's year and where the colours come from"
from: e73650826ef7
to: 5c733588b239
---

## Clauses

@ C4 edit
~ The window frames, menus and controls MUST be drawn in the greys OPENSTEP drew them in on a colour display, and colour MUST appear where OPENSTEP showed it: the pack's own icons drawn in colour (colour versions of every icon `nextstep` draws, its application icons [-included),-]{+included, but for the check mark, the two arrows, Reply, Forward and Lotus Improv's icon, which stay black as in `nextstep`),+} the workspace's background colour, pictures, charts, heat maps, emoji, the colour well and documents in their own colours, never dithered; every colour a token names MUST be stated on the pack page with the source it was read from.

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,27 @@
+---
+id: TC-1
+title: The OPENSTEP pack, its colour and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10]
+---
+
+1. Python test (`test_retro_openstep.py`): the pack's `framework`, `version`, modules and label "OPENSTEP 4.2 (1997)";
+   `import OpenStep` and `import OPENSTEP` select `openstep`, and `nextstep` no longer accepts them; the pack stands
+   in the Retro group after `cde` and before `macos9`.
+2. It offers every element, element name, icon name, device and option of `nextstep`, and every element sample renders
+   without a diagnostic in the same structure as in `nextstep`; the Application Kit's rules come from the partial
+   `_partials/next-appkit.css`, imported by both packs.
+3. The frame, menu and control tokens are `nextstep`'s greys; the icons, the workspace background, pictures and
+   charts are in colour, in light and dark, and no dither filter is applied; every icon `nextstep` draws has a colour
+   version but for the check mark, the two arrows, Reply, Forward and Improv's icon.
+4. The NeXT logo is a glyph on the Dock's first tile and the trademark notice is declared; the three examples
+   `openstep-desktop`, `openstep-running` and `openstep-project-builder` are shared patterns for `openstep` only, on
+   the `screen` device with chrome `none` and a title starting "OPENSTEP 4.2: ", and show colour; every other
+   shared example is shown; the Reference page, the gallery entry and the conformance case `openstep-screen` are
+   generated.
+5. The pack page states the screen size, every token colour with its source and that OPENSTEP had no dark mode;
+   `nextstep`'s page names the greyscale NeXTSTEP 3.x and links to `openstep`; the History's timeline row and the
+   section "OPENSTEP and the purchase of NeXT" with its `openstep` block link to the pack page and back.
+6. Browser test (`retro-openstep.spec.mjs`): in the gallery, the examples open on the 1120 × 832 screen in light and
+   dark with the workspace background `#555577`, the key window's title bar black (white in dark) and the others
+   grey, the windows inside the screen and left of the Dock, the Dock at the right edge from the NeXT logo to the
+   Recycler, and the icons in colour.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,10 @@
+---
+id: TC-M1
+title: The pack looks like OPENSTEP 4.2 on a colour display
+verifies: [C3, C4, C5, C6, C7, C8]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside colour screenshots of OPENSTEP 4.2, and record any difference
+on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause). Before and after the change,
+every `nextstep` example and element sample renders pixel for pixel the same (C10).
--- a/prose.md
+++ b/prose.md
@@ -11 +11,9 @@
 checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display).
+
+**As built (#237).** The label is "OPENSTEP 4.2 (1997)": the release notes of OPENSTEP 4.2 carry Apple's
+copyright of 1997 and were online by January 1997, and the release shipped in June 1997. The greys are those
+of `nextstep`; the named colours are the fractions `NSColor` gives in NeXT's Application Kit reference, and
+the workspace background, the Dock tile's shading and the icons' colours were measured in colour screenshots
+of OPENSTEP 4.2. The pack page names every colour's source and what the sources leave open. The check mark,
+the two arrows, Reply, Forward and Lotus Improv's icon stay black: the first five are button glyphs, and no
+source shows Improv's icon in colour.
```
