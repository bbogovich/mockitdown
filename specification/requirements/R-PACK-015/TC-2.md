---
id: TC-2
title: SwiftUI navigation containers
verifies: [C6, C7, C8]
---

Render tests: TabView variants (content box above the bar box; page dots for `.page`); V1 split view columns and widths; `.prominentDetail` detail spans the frame. Built as IT-20.

C6's page dots are measured in both letters by `typescript/tests/browser/swiftui-mac-details.spec.mjs`: on a phone, a tablet and in a `fit` frame of 200 × 100,
three dots of 8 points inside the pages, their row centred, under half the pages' width and less than 16 points from their bottom.
