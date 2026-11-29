---
id: TC-3
title: Qualified components in resolution order
verifies: [C1, C9]
---

With library `acme` declaring `Card` and the pack also having a `Card` element, `acme.Card()` instantiates the struct, `Card()` instantiates the struct (unique), and a block-local `Card` wins over both for `Card()` but not for `acme.Card()`. In pack `antd`, a loaded library `Badge` makes `Badge.Ribbon()` its struct `Ribbon`, or the R-IMP-007.C4 error "library 'Badge' has no component 'Ribbon'" when it has none, while without the library `Badge.Ribbon("New")` stays the dotted element (C9). Automated in `python/tests/test_libraries.py` (`QualifiedResolutionOrderTests`) and `typescript/tests/unit/libraries.test.ts`.
