---
id: TC-1
title: NLS shows only the 1968 system
verifies: [C1, C2, C3, C4, C5, C6]
---

1. `python/tests/test_retro_packs.py` (`NlsPackTests`): the `nls` period block has a palette of field,
   character and intensified colours per appearance, no icon mapped to a glyph, and `imagery`
   `placeholder` (C2); every shared entry of `shared/patterns/index.json` omits `nls` (C3); the ten
   `nls-` entries of C4 and C5 exist, name only `nls` and render without a diagnostic (C4, C5); every
   element sample of `shared/reference/nls.json` renders without an `img`, a coloured swatch or a
   gradient (C1).
2. `typescript/tests/browser/period.spec.mjs` (R-PACK-031.TC-1) for `nls`: every example and sample paints
   only palette colours (C1, C2); `typescript/tests/browser/gallery-examples.spec.mjs`: the `nls`
   Examples tab lists exactly the `nls-` examples (C3, C4).
3. The example-site build: `python/examples/site/docs/retro/nls.md` shows each example of C4 (C6).

Manual: compare `nls-desktop`, `nls-running` and `nls-route-map` with stills of the 1968 demonstration
(Doug Engelbart Institute, "The Mother of All Demos") (C1, C5).
