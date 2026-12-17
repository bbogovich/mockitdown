---
id: R-REND-004.CR-3
target: R-REND-004
kind: correction
version: 0.27.1
date: 2026-12-16
issue: "#216"
summary: "as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos"
from: 29dd17d110dc
to: 1e59c9eadde5
---

## Clauses

@ C6 edit
~ The style builder MUST accept as colours only: the named colours (`red`, `orange`, `yellow`, `green`, `mint`, `teal`, `cyan`, `blue`, `indigo`, `purple`, `pink`, `brown`, `gray`/`grey`) as their tokens; the semantic colours (`primary`, `secondary`, `tertiary`, `accentColor`, `tint`, `background`, `surface`, `danger`, `error`, `destructive`, `success`, `warning`, `info`, `separator`, `white`, `black`, `clear`, …) as their tokens or values; materials (`ultraThinMaterial` … `bar`); hex colours of 3, 4, 6 or 8 digits; `rgb()`/`rgba()`/`hsl()`/`hsla()` with numeric arguments; and `Color(red:green:blue:)`, `Color(hex:)` or `Color("<accepted colour>")`, each optionally with an [-opacity.-]{+opacity, and a `Color` view MUST be drawn in any of them without a warning.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -9 +9,4 @@
 1. C4, C5, C6, C8: conformance `lang-fonts`, `lang-colors`, `lang-modifiers-layout`, `lang-stacks-spacing`, `shape-*`; `python/tests/test_layout.py`; `python/tests/test_pack_registry.py` (font aliases); `python/tests/test_diagnostics.py` (code `modifier`).
+
+2. C6: `python/tests/test_swiftui_mac_details.py` `ColorByParts` and the conformance cases `lang-colors` and `swiftui-colours-styles`:
+   `Color(red:green:blue:)` as a view, with and without an opacity, and as a `foregroundStyle`, is that colour, without a warning.
--- a/prose.md
+++ b/prose.md
@@ -3 +3,5 @@
 result stays in proportion and follows light and dark mode.
+
+**A `Color` view by its parts (#216).** `Color(red:green:blue:)`, with or without an opacity, was accepted as a style but drawn
+as a view with a warning and the accent colour. The view and the style now read a colour the same way, so the view is drawn in that
+colour without a warning (C6).
```
