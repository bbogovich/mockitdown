---
id: TC-1
title: The Magic Cap 1.0 pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

1. Python test (`test_retro_magic_cap.py`): the pack's `framework`, `version` "Magic Cap 1.0", the modules
   `MagicCap` and `GeneralMagic` and the menu label "Magic Cap 1.0 (1994)"; `import MagicCap` selects
   `magic-cap`; the pack stands in the Retro Mobile group after `psion` and before `newton`.
2. Every device is the 480 × 320 screen at 960 × 640 with chrome `none`, `phone` the default.
3. The light tokens hold only the four greys; the dark tokens turn every grey round; the period is the four-grey
   palette, with the pack's own glyphs for the desk's objects, the tools, the doors and the buildings and other
   icons as words; the letters are a font stand-in.
4. The name bar with the circled question mark, the scene's name and the way back; the control bar with the desk,
   the stamper, the magic lamp, the tote bag, the tool holder, the keyboard and the trash truck in that order; the
   desk, the hallway and downtown with their objects; a window's close box and a tool's drawer above the bar; the
   lesson box, the name card, the letter tabs, message rows, the postcard and the switch are elements, each sampled
   one rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `magic-cap-desktop`, `magic-cap-running` and `magic-cap-hallway` are shared patterns for
   `magic-cap` only, with chrome `none` and a title starting "Magic Cap: ", each with the name bar and the control
   bar, rendering without a diagnostic in light and dark; no shared example omits `magic-cap`; the pack has no
   partial; the Reference page, the gallery entry and the conformance case `magic-cap-screen` are generated.
6. The pack page states the release date and where the sources differ, the screen's size and four greys with their
   source, every token colour and that the values are the pack's own, and that Magic Cap had no dark mode; the
   History's timeline row and its section "General Magic and Magic Cap" on the handhelds page link to the pack page
   and back, and `check_history_links.py` passes.
7. Browser test (`retro-magic-cap.spec.mjs`): in the gallery, the examples open on the 960 × 640 screen in light and
   dark, with the name bar, a scene and the control bar of tools; every shared example renders in the pack without
   a diagnostic and with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`);
   `period.spec.mjs` audits the icons and the pack's own controls.
