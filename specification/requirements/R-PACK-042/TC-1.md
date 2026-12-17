---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9, V1]
---

1. `FluentWebPackTests` and `FluentWebIconTests` (`python/tests/test_fluent_web.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test (`typescript/tests/browser/fluent-web.spec.mjs`), light and dark: `fluent-web-teams-tab` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `fluent-web-teams-tab` exists and both variants match it. The same file renders `Button`, a focused `Input` and a `TabList` in `fluent-web` and their counterparts (`TextBox`, `SelectorBar`) in `fluent` and finds C9's differences (V1).
