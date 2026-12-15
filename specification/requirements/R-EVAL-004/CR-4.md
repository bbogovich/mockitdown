---
id: R-EVAL-004.CR-4
target: R-EVAL-004
kind: revision
version: 0.25.23
date: 2026-12-15
issue: 181
summary: "as built (#181): a Stepper given a text or a value and no steps is the core's number stepper where a pack's Stepper is a row of steps (C13, V3)"
from: 6c5e39247c82
to: a3c56c3c993a
---

## Clauses

@ C13 insert after C12
+ Where a pack makes the name of an inherited element of role `stepper` an element of role `steps` (Mantine's, MUI's and PrimeVue's `Stepper`), and a call of it has no trailing closure, none of the labels `steps`, `items`, `active`, `activeStep`, `current`, `selection` and `errors`, and either a first positional argument that is a text or, without positional arguments, a `label` or `value` label, the evaluator MUST bind the call to the inherited element, so that it draws the number stepper; any other call stays the pack's row of steps.
@ V3 insert after V2
+ In `mantine`, `Stepper("Guests", value: 2)` is the number stepper with the label Guests and the value 2, without a warning; `Stepper(["Cart", "Pay"], active: 1)` is a row of two steps, the second current.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Unknown labelled arguments
-verifies: [C7, C8, C9, C10, C11, C12]
+verifies: [C7, C8, C9, C10, C11, C12, C13]
 ---
@@ -18 +18,6 @@
 --check` on a declared sample with one (C10, F-12.AC5).
+
+C13: conformance case `eval-number-stepper` (pack mantine, both suites) and, in both hand-written suites, eleven calls of
+`Stepper` in `mantine`, `mui` and `prime`: a text, a variable holding one, a `value:` or a `label:` draws the number stepper; a
+list, a number, `steps:`, `active:`, children and an empty call draw the row of steps, which still warns about `value:` in
+`mantine`; antd's `Steps("Plan")`, with no inherited number stepper, stays a row of steps.
--- a/prose.md
+++ b/prose.md
@@ -26 +26,6 @@
 example site lost the labels that never had an effect.
+
+**One name, two meanings (C13).** The vocabulary's `Stepper` counts a number up and down; Mantine, MUI and PrimeVue call
+their row of steps `Stepper`. An element of a pack replaces the inherited one of the same name, so a mockup written in the
+core vocabulary drew an empty row in those packs. The two are told apart by what the call gives: steps make a row of
+steps, a text or a value alone a number stepper.
```
