---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9, V1]
---

1. `python/tests/test_chakra.py` `ChakraPackTests` and `ChakraIconTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples its clauses name, and no notice; each palette's rule and `colorPalette` as an argument, a modifier and on a
   container; text on each surface has the contrast of WCAG 2.2 AA in light and dark, Chakra's own shortfalls named and
   still short; the Lucide icons are the package's files byte for byte (SHA-256), with their licence.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test `typescript/tests/browser/chakra.spec.mjs`, light and dark: `chakra-dashboard` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the text of the elements and of the dashboard keeps its contrast; V1 and the other
   button variants on a container's palette; the sizes `2xs` to `2xl` of a button, an input and an avatar; the conformance
   case `chakra-dashboard` exists and both variants match it.
