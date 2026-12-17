---
id: TC-2
title: Modifier styles by the corpus
verifies: [C4, C5, C6, C8]
---

Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.

1. C4, C5, C6, C8: conformance `lang-fonts`, `lang-colors`, `lang-modifiers-layout`, `lang-stacks-spacing`, `shape-*`; `python/tests/test_layout.py`; `python/tests/test_pack_registry.py` (font aliases); `python/tests/test_diagnostics.py` (code `modifier`).

2. C6: `python/tests/test_swiftui_mac_details.py` `ColorByParts` and the conformance cases `lang-colors` and `swiftui-colours-styles`:
   `Color(red:green:blue:)` as a view, with and without an opacity, and as a `foregroundStyle`, is that colour, without a warning.
