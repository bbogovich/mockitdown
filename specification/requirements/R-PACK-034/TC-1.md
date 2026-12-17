---
id: TC-1
title: The slds pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
---

1. `python/tests/test_web_packs.py` (`SldsPackTests`): `slds`'s `pack.json` has the `framework`, `version` and
   modules of C1, the device and chrome of C2, the tokens C3 names in light and dark with the Salesforce Sans
   font stack first, every element C5 names with its role, a sample for each element of C6 that needs one, and
   the `trademarks` notice of C8 (C1, C2, C3, C5, C6, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name
   puts it (R-PACK-008.TC-1, R-PACK-012.TC-3) and the example site has its page (C6, C9, C11).
3. `SldsIconTests`: every file in `shared/packs/slds/icons/` is listed in `icons/SOURCES.json` with its path in
   the Salesforce icon set and the SHA-256 of the original, and its own SHA-256 matches; `icons/LICENSE.md`
   names the icon set, Salesforce, Inc., "Creative Commons Attribution-NoDerivatives 4.0" with its URL and
   "unmodified"; each icon the pack maps exists (C7).
4. The gallery's `slds` Examples tab lists `slds-record-page`, `slds-list-view` and `slds-home` before the shared
   examples, each rendering without a diagnostic, and every shared example renders in `slds` without one;
   `SldsPackTests` checks each example's index entry and the parts it must show (C10).
5. `typescript/tests/browser/web-packs.spec.mjs` (test "TC-1: slds …"), light and dark: `slds-record-page`
   shows the global header with the logo drawn from the pack's stylesheet and no network request, the
   navigation bar with the current tab underlined in the brand colour, the page header, the Path with its
   current stage, and cards on the Cosmos background; icons are masks of the pack's files; the conformance case
   `slds-record-page` exists and both variants match it (C3, C4, C7, C8, C12).
6. The same file (the second test "TC-1: slds …"), light and dark: the three own examples come first in the
   Examples tab; `slds-list-view` shows its switcher, actions, six list controls and twelve sorted rows, two of them
   selected, each with its row action; `slds-home` shows its five cards with the two charts, the records and the four
   tasks, and neither page overflows its screen; in `product-page` and `settings` the stars, the named text colours,
   the breadcrumb, the picture placeholders and the stepper have the colours and shape of C10 (C10).
7. `SldsPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
   gives from its base hues, and its stylesheet holds no other colour but white and the logo's; text on each surface and the
   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples, its tests or its
   reference names a styling hook (`--slds-g-`) (C3).
8. `web-packs.spec.mjs` (the third test "TC-1: slds …"), light and dark: every text of every element and of the fifteen
   examples, as rendered, has 4.5:1 with the ground behind it, large text 3:1, disabled parts excepted (C3, C10).
