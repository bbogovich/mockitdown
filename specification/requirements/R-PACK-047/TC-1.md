---
id: TC-1
title: The mechanism and the reference, automated
verifies: [C1, C2, C3, C4, C5, C6, C10]
---

1. Pack loading in Python and TypeScript: platforms in order, the default one, availability of elements and variants, a child
   pack without its parent's platforms, a pack without platforms unchanged.
2. A `fit` figure with `platform="macos"` has the structure and computed style of the `desktop` form's controls and no frame;
   without the attribute its markup is what it was; an unknown platform warns with the known ones; an element outside its
   platforms renders without a diagnostic.
3. A `platform` without a `device` takes the platform's default device; with a `device` it keeps that device's form.
4. `gen_reference.py --check` passes; `index.json` and the Reference menu list one entry per platform in its group; each page
   lists exactly the elements available there, in the order of C6, names its own platform's version alone, and links to the others.
5. `mockitdown packs` lists the pack once with its platforms. The conformance corpus holds cases for C4 and both variants match.
