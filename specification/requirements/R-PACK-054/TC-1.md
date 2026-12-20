---
id: TC-1
title: The OS/2 Warp 4 pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

1. Python test (`test_retro_os2.py`): the pack's `framework`, `version` "OS/2 Warp 4", the modules `OS2`,
   `WorkplaceShell` and `PresentationManager` and the menu label "OS/2 Warp 4 (1996)"; `import OS2` selects `os2`; the
   pack stands in the Retro group after `cde` and before `openstep`.
2. The default device is the 800 × 600 desktop window, `wide` and `tablet` the 1024 × 768 window, and the `screen`
   and `phone` devices the 640 × 480 screen with chrome `none`.
3. The light tokens hold the greys, the blue title bar, the blue desktop and the notebook's tab colours measured in
   GUIdebook's Warp 4 screenshots; the dark tokens turn every grey round and keep the blues and the light text on
   them; the period is colour, with the pack's own glyphs for the desktop's objects and other icons as words; the
   letters are a font stand-in.
4. The desktop and its objects, the WarpCenter with its button, window list, buttons, drive monitor and clock, the
   window frame with its system menu and three title buttons, the folders' icon, tree and details views, the
   notebook with its coloured tabs and page count, and the Presentation Manager controls by their names are
   elements, each sampled one rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `os2-desktop`, `os2-running` and `os2-drives` are shared patterns for `os2` only, with device
   `screen`, chrome `none` and a title starting "OS/2 Warp 4: ", rendering without a diagnostic in light and dark; no
   shared example omits `os2`; the Reference page, the gallery entry and the conformance case `os2-screen` are
   generated.
6. The pack page states the release date, the screen sizes, every token colour with its source and that Warp 4 had
   no dark mode; the History's timeline row and its section "OS/2 and the Workplace Shell" on the mainstream desktop
   page link to the pack page and back, and `check_history_links.py` passes.
7. Browser test (`retro-os2.spec.mjs`): in the gallery, the examples open on the 640 × 480 screen in light and dark,
   with the blue desktop, the WarpCenter along the top, the focused window's title bar blue and the others grey, and
   the window list open in the running example; every shared example renders in the pack without a diagnostic and
   with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the
   palette, the icons and the pack's own controls.
