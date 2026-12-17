---
id: TC-1
title: The Psion Series 3a pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9]
---

1. Python test (`test_retro_psion.py`): the pack's `framework`, `version` "Psion Series 3a", the modules `Psion`,
   `SIBO` and `EPOC16` and the label "Psion Series 3a (1993)"; `import Psion` selects `psion`; the pack stands first
   in the Retro Mobile group, before `newton`.
2. Every form of the device is the 480 × 160 screen at two points a pixel (960 × 320) with chrome `none`; the
   stylesheet draws the key row of the eight application buttons below the screen, outside the device size.
3. The light tokens are the screen's grey, black and the grey between; the dark tokens the same three swapped; the
   period is greys only, the pack's own glyphs for the applications, files and the clock, other icons as words,
   pictures dithered to the three greys (`dither-palette`); the case and the key row are drawn in the same greys.
4. The System screen, the status window, the menus with their Psion-key shortcuts, the dialog with its lines and
   key buttons and every other element declare a sample that renders without a diagnostic; the trademark notice is
   declared and no logo is drawn.
5. The three examples `psion-desktop`, `psion-running` and `psion-data` are shared patterns for `psion` only, with
   chrome `none` and a title starting "Psion Series 3a: ", rendering without a diagnostic in light and dark; no shared
   example omits `psion`; the Reference page, the gallery entry and the conformance case `psion-screen` are generated.
6. The pack page states the screen, the key row, every token colour with its source and that the Series 3a had no
   dark mode; the History's timeline row and its section on the handhelds page link to the pack page and back.
7. Browser test (`retro-psion.spec.mjs`): in the gallery, the examples open on the 960 × 320 screen in light and dark
   with the screen's grey and black, the key row below the screen, the System screen's columns and the status window
   inside the screen, and every shared example renders in the pack without a diagnostic and with nothing past the
   screen's right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the palette, the
   icons and the period's own controls.
