---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9, V1]
---

1. `python/tests/test_mantine.py` `MantinePackTests` and `MantineIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples its clauses name, and no notice; each of the fourteen palettes' ten shades and its rule, `color` as an argument and a
   modifier, `.radius(_:)` from `xs` to `xl`; text on each surface has the contrast of WCAG 2.2 AA in light and dark, Mantine's own
   shortfalls named and still short; an error's message and colour; the Tabler icons are the package's files byte for byte (SHA-256), with their licence.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test `typescript/tests/browser/mantine.spec.mjs`, light and dark: `mantine-app-shell` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the text of the elements and of the app shell keeps its contrast but for pairs of ink and
   ground among the kit's shortfalls; V1, the other button variants and the radii; the sizes `xs` to `xl` of a button, an input, an avatar, a
   switch and a check box; a field in error; the conformance case `mantine-app-shell` exists and both variants match it.
