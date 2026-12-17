---
id: R-PACK-009.CR-5
target: R-PACK-009
kind: correction
version: 0.27.1
date: 2026-12-16
issue: "#216"
summary: "as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos"
from: c67ddddf656f
to: 1dd0e393609c
---

## Clauses

@ C2 edit
~ The `base` pack MUST map the SwiftUI style modifiers `buttonStyle`, `listStyle`, `pickerStyle`, `toggleStyle`, `textFieldStyle`, `datePickerStyle`, `tabViewStyle`, `progressViewStyle`, `gaugeStyle`, `menuStyle`, `formStyle`, `groupBoxStyle` and `navigationSplitViewStyle` to the `variant` [-attribute,-]{+attribute (`datePickerStyle`, written on a container, on each `DatePicker` inside it that has no style of its own or from a nearer container),+} `controlSize` to `size`, `buttonBorderShape` to `shape`, `labelStyle` to `labelStyle`, and the generic modifiers `variant`, `size`, `severity`, `state`, `selected`, `disabled`, `badge`, `elevation`, `density`, `expanded`, `open` and `color` to the attribute of the same name.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18 +18,5 @@
 `dashboard` at `phone` in every pack (R-PACK-008.TC-2) has a grid narrower than its column's minimum in `win2` (C5).
+
+`python/tests/test_swiftui_mac_details.py` `StyleOnAContainer` and the conformance case `swiftui-colours-styles`, which both variants
+render alike: `.datePickerStyle(.graphical)` on a `VStack` or a `Form` styles the `DatePicker`s inside it and not the container, a picker's
+own `.datePickerStyle(.compact)` wins, and android's `DatePicker`, of another role, keeps the style written on it (C2).
--- a/prose.md
+++ b/prose.md
@@ -7 +7,6 @@
 **Re-checked at 0.11.0.** Its cited items A-PACK-2 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.
+
+**A style on a container (#216).** In SwiftUI `.datePickerStyle(.graphical)` written on a `Form` or a stack styles every date picker
+inside it. It used to set only the container's own `variant`, so the pickers stayed compact. The modifier now lists the role it styles
+(`"roles": ["datepicker"]`), and each `DatePicker` inside the container without a style of its own, or from a nearer container, takes it;
+a view of another role that has nothing inside it, as android's `DatePicker`, still takes the style written on it (C2).
```
