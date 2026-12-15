---
id: R-DEV-010.CR-4
target: R-DEV-010
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 8503d2d02373
to: 48d93dcaef2f
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,15 @@
+---
+id: TC-3
+title: Window chrome of SwiftUI per form
+verifies: [C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C6, C11: `python/tests/test_swiftui_chrome.py` `FloatingSidebarTests.floating_sidebar_rules` and `WindowedTests`, `typescript/tests/unit/render.test.ts` "multi-platform chrome for SwiftUI", `typescript/tests/browser/gallery-chrome.spec.mjs`; conformance `chrome-ipados`, `chrome-swiftui-windowed`, `chrome-swiftui-windowed-mac`.
+
+2. C7, C8, C9, C13, C14, C15, C16: `python/tests/test_swiftui_chrome.py` `MacWindowTests` (`navigation_stack_with_title_is_unified`, `split_view_and_sidebar_adaptable_tab_view_are_unified`, `plain_root_with_title_and_toolbar_draws_them_in_the_title_bar`) and the same suite in `typescript/tests/unit/render.test.ts`; conformance `chrome-macos-stack`, `chrome-macos-tabs`, `chrome-macos-toolbar`, `chrome-macos-plain`.
+
+3. C10: `WindowedTests.windowed_needs_ipados_chrome` and `title_bar_modes_only_with_macos_chrome` of `python/tests/test_swiftui_chrome.py`, the same in `typescript/tests/unit/render.test.ts`.
+
+4. C12: `MacWindowTests.split_column_toolbar_items_in_its_header` and conformance `chrome-split-toolbar`.
```
