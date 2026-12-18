---
id: TC-1
title: The core vocabulary of base
verifies: [C1, C2, C3, C4, C5, C7]
---

Python unit tests `python/tests/test_pack_registry.py` `CoreVocabularyTests`: the 90 core elements of C1 by family, plus the elements other
requirements add to `base`, are exactly `base`'s own elements (134), every pack inherits all 90, and
`mockitdown elements base` lists exactly those (C1, V1); `base`'s modifiers are exactly the mappings of C2, and
`.buttonStyle(.bordered)`, `.controlSize(.large)` and `.buttonBorderShape(.capsule)` render `data-variant`,
`data-size` and `data-shape` (C2); `base` declares `Wireframe` and `Mockitdown`, defaults to `desktop` and has chrome
`none` on every form, and `import Wireframe` renders a desktop figure without chrome (C3).

The conformance cases `table-min-device` and `grid-adaptive` render the same in both variants: `data-min-device` on the
head and the cells of a column with `minDevice`, and an adaptive column of at most the grid's width (C4, C5).
`typescript/tests/browser/shared-examples.spec.mjs`, "a table drops the columns named with a larger smallest device":
the texts shown at `phone` (also in Mac Catalyst's Mac idiom), `phone-landscape`, `tablet`, `desktop` and `fit` (C4);
`dashboard` at `phone` in every pack (R-PACK-008.TC-2) has a grid narrower than its column's minimum in `win2` (C5).

`python/tests/test_swiftui_mac_details.py` `StyleOnAContainer` and the conformance case `swiftui-colours-styles`, which both variants
render alike: `.datePickerStyle(.graphical)` on a `VStack` or a `Form` styles the `DatePicker`s inside it and not the container, a picker's
own `.datePickerStyle(.compact)` wins, and android's `DatePicker`, of another role, keeps the style written on it (C2).

`typescript/tests/browser/shared-examples.spec.mjs`, "TC-2: list-detail and wizard fit a phone": `list-detail` drawn on every pack's
own device, in its letters and in wider ones, keeps each of its three columns inside the screen (C7).

`python/tests/test_swiftui_small_faults.py` `PickerStyleOnAContainer` and the conformance case `control-picker-style-container`:
a `.pickerStyle` on a `Form` gives its `Picker` the style and leaves the `Form` its own, `.grouped` or automatic (C2).
