---
id: R-EVAL-011.CR-3
target: R-EVAL-011
kind: correction
version: 0.25.13
date: 2026-12-14
issue: 171
summary: "as built (#171): C3 — AppKit is no longer a neutral module; it selects the appkit-classic pack (R-PACK-040.C12); TC-1"
from: b79647cd4e14
to: 6caea8081510
---

## Clauses

@ C3 edit
~ When `import` names one of the modules `Foundation`, `Combine`, `Observation`, `UIKit`,[- `AppKit`,-] `SwiftData`, `Charts`, `MapKit`, `PhotosUI` or `WebKit`, the evaluator MUST accept it without selecting a pack and without a [-warning.-]{+warning; `AppKit` selects the `appkit-classic` pack (R-PACK-040.C12).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -12,5 +12,5 @@
 while another attribute leaves an ordinary property (C1); access and `static` modifiers, conformance
-lists, `return`, optional types, force unwraps and key paths are accepted silently (C2); the ten neutral
-modules select no pack and draw no warning, alongside `import SwiftUI` too, while an unknown module warns
-(C3); `$name` and `.constant(x)` read the value (C4); action closures and behaviour-only modifiers'
+lists, `return`, optional types, force unwraps and key paths are accepted silently (C2); the nine neutral
+modules select no pack and draw no warning, alongside `import SwiftUI` too, `import AppKit` selects
+`appkit-classic`, while an unknown module warns (C3); `$name` and `.constant(x)` read the value (C4); action closures and behaviour-only modifiers'
 closures produce no views and no diagnostics (C5).
```
