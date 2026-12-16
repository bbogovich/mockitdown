---
id: TC-5
title: SwiftUI per-platform examples
verifies: [C14]
---

`gallery-examples.spec.mjs`: each of `swiftui`'s own examples is shown on exactly one of its platforms' entries, the phone and tablet ones on iOS and iPadOS and the desktop ones on macOS, the Mac app showing a menu bar with an open menu; patterns with `packs` are not shown for other packs; `patterns.test.ts` and `test_patterns.py` render each pack-specific pattern in its packs without an error diagnostic.
