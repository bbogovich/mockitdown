---
id: R-EVAL-011
title: Tolerance for pasted SwiftUI
status: active
version: 0.25.15
rev: 4
page: LANG.2
slot: reqs
order: 11
source: [SRC-2]
realizes: [F-2]
constrained_by: [A-EVAL-1, A-SYN-2]
decisions: [ADR-2]
reverse_engineered: true
hash: 4071d0e38f5e
refs: [R-EVAL-004, R-PACK-040, R-PACK-041]
pins: [specification@0.26.25]
---

C1: The evaluator MUST ignore property attributes (`@State`, `@Binding`, `@Environment(…)`, `@ObservedObject`, …) other than `@ViewBuilder`, which marks a view property.
C2: The evaluator MUST ignore access and `static` modifiers, conformance lists, `return`, `some`, type annotations, key paths and force unwraps.
C3: When `import` names one of the modules `Foundation`, `Combine`, `Observation`, `UIKit`, `SwiftData`, `Charts`, `MapKit`, `PhotosUI` or `WebKit`, the evaluator MUST accept it without a warning and without selecting a pack, except that `UIKit` MUST select the `catalyst` pack (R-PACK-041.C1) when no other import nor `@Screen(pack:)` selects one; `AppKit` selects the `appkit-classic` pack (R-PACK-040.C12).
C4: The evaluator MUST evaluate `$binding` as the bound value and `.constant(x)` as `x`, so `Toggle("Wi-Fi", isOn: $wifi)` reads `wifi`.
C5: The evaluator MUST NOT evaluate closures passed as action arguments (R-EVAL-004.C5) nor the trailing closures of behaviour-only modifiers (`.onTapGesture { … }`, `.onAppear { … }`), so their contents produce no views and no diagnostics.
V1: A pasted view with `@State private var wifi = true`, `import Combine`, `Toggle("Wi-Fi", isOn: $wifi)` and `.onTapGesture { wifi.toggle() }` renders an on toggle with no diagnostics.
