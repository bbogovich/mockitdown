---
id: F-10.CR-4
target: F-10
kind: clarification
version: 0.25.2
date: 2026-12-16
issue: "#218"
summary: "audit #218: embed limit, default device, watch/vision/tv examples and cycle check made measurable"
from: 80791592854c
to: eaa1d8402c51
---

## Clauses

@ C4 replace
- Each pack chooses a sensible default device and chrome for its platform.
+ Each pack declares in its definition the default device and chrome for its platform (the `device` and `chrome` of its reference page), used when a mockup names neither.

## Files

(none)
