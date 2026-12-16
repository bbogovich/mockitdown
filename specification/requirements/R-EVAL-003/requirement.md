---
id: R-EVAL-003
title: Name resolution for views
status: active
version: 0.26.7
rev: 5
page: LANG.2
slot: reqs
order: 3
source: [SRC-2, SRC-12]
realizes: [F-2, F-3, F-4]
constrained_by: [A-EVAL-1, A-PACK-1]
reverse_engineered: true
hash: 623803ece916
refs: [M-VIEW-1, R-IMP-007]
pins: [specification@0.26.25]
---

C1: When a call `Name(…)` appears where views are expected, the evaluator MUST resolve `Name` in this order: `ForEach`; a qualified component `L.Name` when `L` names a loaded library (R-IMP-007.C4); a struct declared in the block or imported (R-IMP-007.C5); a variable in scope (calling a view-valued property such as `content()`); an element of the selected pack.
C2: If none matches, then the evaluator MUST report the error "'Name' is not an element of pack '<id>' and no struct of that name is declared or imported" with code `unknown`, and MUST produce an `unknown` view named `Name` whose children are the views of its unlabelled trailing closure.
C3: When a bare identifier appears where views are expected, the evaluator MUST use the variable of that name if one is in scope, else call the struct or element of that name with no arguments; if neither exists, then it MUST report "unknown view or variable" with code `unknown` and produce an `unknown` view.
C4: When a string or number literal, or an interpolated string, appears where views are expected, the evaluator MUST produce a `Text` element with that content.
C5: When a variable holding a string or number is used where views are expected, the evaluator MUST produce a `Text` element with its value; a variable holding `nil` MUST produce no view.
C6: When `Color.<name>` appears where views are expected, the evaluator MUST produce a `Color` element with that colour.
C7: When a member access without parentheses (`view.modifier`) appears where views are expected, the evaluator MUST treat it as a modifier call with no arguments.
C8: If an expression that cannot produce views appears where views are expected, then the evaluator MUST report "this expression does not produce a view" with code `view`.
V1: With a struct `Card` declared in the block, `Card("x")` instantiates the struct even when the pack also has a `Card` element; `Foo()` with no such struct or element is an `unknown` error and an `unknown` view.
C9: When a call's callee is a dotted name `A.B` (or `A.B.C`) whose parts all begin with an uppercase letter and whose first part is neither a variable in scope, nor `Color`, nor a loaded library (R-IMP-007.C4), the evaluator MUST resolve the call as C1 resolves the joined name (`AB`), so that `Badge.Ribbon(…)` calls the element `BadgeRibbon`.
C10: The element view of a dotted call MUST keep the dotted name as written as its name (M-VIEW-1.F1), and an unresolved dotted call MUST be reported by C2 with the dotted name, its `unknown` view named by it; a dotted call that resolves to a struct produces the struct's views.
