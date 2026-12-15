---
id: R-EVAL-011.CR-4
target: R-EVAL-011
kind: revision
version: 0.25.15
date: 2026-12-14
issue: 173
summary: "as built (#173): C3 import UIKit selects catalyst only when nothing else selects a pack, and stays silent beside SwiftUI; TC-1 says so"
from: 6caea8081510
to: 4071d0e38f5e
---

## Clauses

@ C3 edit
~ When `import` names one of the modules `Foundation`, `Combine`, `Observation`, `UIKit`, `SwiftData`, `Charts`, `MapKit`, `PhotosUI` or `WebKit`, the evaluator MUST accept it without [-selecting -]a [-pack-]{+warning+} and without {+selecting +}a [-warning;-]{+pack, except that `UIKit` MUST select the `catalyst` pack (R-PACK-041.C1) when no other import nor `@Screen(pack:)` selects one;+} `AppKit` selects the `appkit-classic` pack (R-PACK-040.C12).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -14,3 +14,3 @@
 modules select no pack and draw no warning, alongside `import SwiftUI` too, `import AppKit` selects
-`appkit-classic`, while an unknown module warns (C3); `$name` and `.constant(x)` read the value (C4); action closures and behaviour-only modifiers'
+`appkit-classic`, `import UIKit` selects `catalyst` alone but beside `import SwiftUI` (in either order) or `@Screen(pack:)` leaves theirs, silently (also `typescript/tests/unit/evaluate.test.ts`), while an unknown module warns (C3); `$name` and `.constant(x)` read the value (C4); action closures and behaviour-only modifiers'
 closures produce no views and no diagnostics (C5).
```
