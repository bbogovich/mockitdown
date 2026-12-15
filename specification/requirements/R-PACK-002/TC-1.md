---
id: TC-1
title: pack.json keys
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14]
---

Python unit tests `python/tests/test_pack_registry.py` `PackJsonKeyTests`: a `pack.json` with every key of C1 and two unknown ones loads each key
into the pack and ignores the others; without keys the id and name are the directory name (C1); `modules` select the
pack through `import` (C2); `device` defaults to the parent's, `desktop` for `base` (C3); an unlisted device form has
chrome `none` (C4); light and dark tokens (C5); an element definition's role, params, defaults, variants and doc (C6);
a modifier with and without a fixed value sets its attribute (C7); a font alias (C8), a size (C9) and an icon (C10)
map as given; `{"id": "acme", "extends": "mui"}` has the Material UI pack's elements, tokens, modifiers, chrome and
sizes (V1).
`PackJsonKeyTests.test_idioms_variant_names_and_window_toolbar`: a size `null` drops the parent's form (C9); `idioms`,
`idiom` and `windowToolbar` are inherited, a screen is drawn in the idiom its root's modifier names (`data-idiom`,
`data-device` the form drawn) and an unknown idiom warns and draws the default (C12); a child's `variantNames` entry
replaces its parent's and renames the written variant (C13); the title bar unifies only when the screen begins with
the `windowToolbar` element (C14). Catalyst's own use: `python/tests/test_catalyst.py`.
`PackJsonKeyTests.test_form_idioms`: an idiom mapped to `null` draws at the device's own form, `formIdioms` chooses
the idiom per form and is inherited and extended, and the root's modifier still overrides it (C12). Ionic's own use:
`python/tests/test_ionic.py`.
`TrademarkTests.test_the_key_is_read_and_inherited` (and `typescript/tests/unit/packs.test.ts`, "the trademarks
notice is read …"): a pack's own `trademarks` is read, a child declaring none takes its parent's, a child declaring
one keeps its own, and `base` has none (C1, C11).
