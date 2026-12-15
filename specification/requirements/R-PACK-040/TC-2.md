---
id: TC-2
title: The pack's examples
verifies: [C7, C13, C14, C15]
---

The gallery's Examples tab for the pack lists `appkit-desktop`, `appkit-running`, `appkit-mail`, `appkit-xcode` and `appkit-settings` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.

As built (#172): `AppKitClassicPackTests` (`python/tests/test_appkit_classic.py`: `test_own_examples`, `test_running_example`,
`test_application_mimics`, `test_site_page_nav_and_roadmap`) checks the five entries, their imports and rendering without
a diagnostic in both appearances, one active window each, and the page showing the first two; `SystemExamplesTests`
(`test_retro_packs.py`) holds the pack to R-PACK-008.C10. The browser test "TC-2: appkit-classic shows the desktop, the
running applications, Mail, Xcode and System Settings…" (`typescript/tests/browser/appkit-classic.spec.mjs`, also in
wider letters) renders the gallery in light and dark: no diagnostic on any example, the own examples 1280 × 800 without
overflow, every window inside the screen below the menu bar with exactly one active and in front, Mail's three columns
under one toolbar, Xcode's navigator, editor and inspector left to right, System Settings' sidebar with sliders,
pop-up buttons and switches trailing (C13), nothing fetched, and every text of every example at least 3:1 (C15).
C14 is seen in `data-table`, `dashboard`, `settings` and `appkit-running` (TC-M1).

