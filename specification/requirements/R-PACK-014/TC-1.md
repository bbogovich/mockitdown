---
id: TC-1
title: SwiftUI control variants
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C15, C16]
---

Python and TypeScript render tests (conformance cases) per element and variant asserting the listed parts (e.g. graphical DatePicker has 7 weekday cells and one selected day; Picker .segmented has one segment per option; Gauge default is a linear track). Implemented as IT-19 (`python/tests/test_swiftui_controls.py` and the `control-*` conformance cases).

C15 and C16 are measured by `typescript/tests/browser/modern-packs.spec.mjs` (test "TC-1: swiftui keeps the stepper and the
titles …") in the examples `swiftui-ipad` and `swiftui-iphone-detail`, once as they are and once in a Linux reader's wider
letters (R-WEB-005.C7): every `GroupBox` title whole within its box and at least 2 points inside its card; the Servings
stepper's buttons 95 points wide and at least 2 points inside the card, the label, the value and the buttons 3 to 10 points
apart.
