---
id: M-PACK-1.CR-3
target: M-PACK-1
kind: correction
version: 0.26.14
date: 2026-12-15
issue: "#194"
summary: "as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit"
from: 84b8b3784e5a
to: 483321e78cc5
---

## Clauses

@ F26 edit
~ platforms: list — the platforms the pack is presented for, the default first: id, name, group, devices (the default first) and the inherited elements left out [-(`omits`);-]{+(`omits`), and whether the gallery offers the shared examples on it (`shared_examples`, true unless `sharedExamples` is false);+} not inherited (R-PACK-047.C1, C2)

## Files

(none)
