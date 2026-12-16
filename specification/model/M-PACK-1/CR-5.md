---
id: M-PACK-1.CR-5
target: M-PACK-1
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: ab024c806f50
to: 96db7da7413f
---

## Clauses

@ F26 edit
~ platforms: list — the platforms the pack is presented for, the default first: id, name, group, devices (the default first) and the inherited elements left out (`omits`), what the pack imitates on it (`version`, empty for the pack's own), {+the samples of its own for elements that need one (`samples`, element → source; read by the Reference's generator, in the Python package's registry alone), +}and whether the gallery offers the shared examples on it (`shared_examples`, true unless `sharedExamples` is false); not inherited (R-PACK-047.C1, C2)

## Files

(none)
