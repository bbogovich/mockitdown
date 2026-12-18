---
id: R-PACK-009.CR-7
target: R-PACK-009
kind: correction
version: 0.30.5
date: 2026-12-18
issue: "#233"
summary: "as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12)"
from: b3a3287fd422
to: 2aee61b0cdfb
---

## Clauses

@ C2 edit
~ The `base` pack MUST map the SwiftUI style modifiers `buttonStyle`, `listStyle`, `pickerStyle`, `toggleStyle`, `textFieldStyle`, `datePickerStyle`, `tabViewStyle`, `progressViewStyle`, `gaugeStyle`, `menuStyle`, `formStyle`, `groupBoxStyle` and `navigationSplitViewStyle` to the `variant` attribute [-(`datePickerStyle`,-]{+(`datePickerStyle` and `pickerStyle`,+} written on a container, on each `DatePicker`{+ or `Picker`+} inside it that has no style of its own or from a nearer [-container),-]{+container, the container keeping its own style),+} `controlSize` to `size`, `buttonBorderShape` to `shape`, `labelStyle` to `labelStyle`, and the generic modifiers `variant`, `size`, `severity`, `state`, `selected`, `disabled`, `badge`, `elevation`, `density`, `expanded`, `open` and `color` to the attribute of the same name.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -25 +25,4 @@
 own device, in its letters and in wider ones, keeps each of its three columns inside the screen (C7).
+
+`python/tests/test_swiftui_small_faults.py` `PickerStyleOnAContainer` and the conformance case `control-picker-style-container`:
+a `.pickerStyle` on a `Form` gives its `Picker` the style and leaves the `Form` its own, `.grouped` or automatic (C2).
```
