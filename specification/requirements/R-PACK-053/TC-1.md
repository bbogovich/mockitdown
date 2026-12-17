---
id: TC-1
title: The QNX Photon pack, its screen and its place
verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
---

1. Python test (`test_retro_qnx_photon.py`): the pack's `framework`, `version` "QNX 6.2.1", the modules `Photon`,
   `QNX` and `PhotonMicroGUI` and the menu label "QNX 6.2.1 Photon (2003)"; `import Photon` selects `qnx-photon`; the
   pack stands in the Retro group after `winxp` and before `vista`.
2. The default device is the 800 × 600 desktop window and the `screen` device the 1024 × 768 screen with chrome
   `none`.
3. The light tokens hold the greys, the blue title bar and the selection measured in QNX 6.2.1's screenshots; the
   dark tokens turn every grey round and keep the blues; the period is colour, with the pack's own glyphs for the
   shelf's applications and other icons as words; the letters are a font stand-in.
4. The desktop, the shelf down the right edge with its sections and items, the taskbar along the bottom with the
   Launch menu, its task buttons and clock, the window frame with its menu button, centred title, minimise, maximise
   and close buttons, and the Photon widgets by their Pt names are elements, each sampled one rendering without a
   diagnostic; no logo is drawn and the trademark notice is declared.
5. The three examples `qnx-photon-desktop`, `qnx-photon-running` and `qnx-photon-file-manager` are shared patterns for
   `qnx-photon` only, with device `screen`, chrome `none` and a title starting "QNX 6.2.1: ", rendering without a
   diagnostic in light and dark; no shared example omits `qnx-photon`; the Reference page, the gallery entry and the
   conformance case `qnx-photon-screen` are generated.
6. The pack page states the release date, the screen sizes, every token colour with its source and that Photon had
   no dark mode; the History's timeline row and its section on the mainstream desktop page link to the pack page and
   back, and `check_history_links.py` passes.
7. Browser test (`retro-qnx-photon.spec.mjs`): in the gallery, the examples open on the 1024 × 768 screen in light
   and dark, with the shelf at the right edge, the taskbar along the bottom, the focused window's title bar in the
   blue gradient and the Launch menu open in the running example; every shared example renders in the pack without a
   diagnostic and with nothing past the right edge, also in wider letters (`shared-examples.spec.mjs`);
   `period.spec.mjs` audits the palette and the icons.
