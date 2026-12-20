---
id: TC-1
title: The Microsoft Bob 1.0 pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

1. Python test (`test_retro_ms_bob.py`): the pack's `framework`, `version` "Microsoft Bob 1.0", the modules
   `MicrosoftBob` and `Bob` and the menu label "Microsoft Bob (1995)"; `import MicrosoftBob` selects `ms-bob`; the
   pack stands in the Retro group after `irix` and before `win95`.
2. Every device is the 640 × 480 screen with chrome `none`, `desktop` the default.
3. Every light token colour is a colour of the cube; the dark tokens take each one step down the cube, the guide's
   plate excepted; the period is the cube's 216 colours, with the pack's own glyphs for the guide, the objects and
   the furniture and other icons as words; the letters are a font stand-in.
4. The room with its wall and floor, objects and ornaments, the names under them; the guide at the bottom right, its
   balloon, options and buttons; the exit sign; the program screens of the letter writer, the calendar, the
   checkbook and the address book; the front door and its knocker are elements, each sampled one rendering without a
   diagnostic; no logo or smiling face is drawn and the trademark notice is declared.
5. The three examples `ms-bob-desktop`, `ms-bob-running` and `ms-bob-front-door` are shared patterns for `ms-bob`
   only, with chrome `none` and a title starting "Microsoft Bob: ", each with the guide and its balloon, rendering
   without a diagnostic in light and dark; no shared example omits `ms-bob`; the pack has no partial; the Reference
   page, the gallery entry and the conformance case `ms-bob-screen` are generated.
6. The pack page states the release date and where the sources differ, the screen's size and 256 colours with their
   sources, every token colour with its source or as the pack's own, that the guide is the pack's own, and that Bob
   had no dark mode; the History's timeline row and its section "Microsoft Bob and the social interface" on the
   mainstream desktop page link to the pack page and back, and `check_history_links.py` passes.
7. Browser test (`retro-ms-bob.spec.mjs`): in the gallery, the examples open on the 640 × 480 screen in light and
   dark, with the guide at the bottom right, its balloon clear of the guide and of the room's objects, and the exit
   sign in the corner; every shared example renders in the pack without a diagnostic and with nothing past the right
   edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the icons and the pack's own
   controls.
