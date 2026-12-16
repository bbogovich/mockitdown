---
id: F-4.CR-4
target: F-4
kind: clarification
version: 0.25.2
date: 2026-12-16
issue: "#218"
summary: "audit #218: embed limit, default device, watch/vision/tv examples and cycle check made measurable"
from: fc2be679c8e9
to: adf3151a1ee2
---

## Clauses

@ AC9 edit
~ A component whose body uses itself, once, twice or through another component, is reported [-promptly-]{+by a check of the loaded components made before any of them is drawn, so that drawing neither recurses nor hangs,+} with one error naming the cycle, and every other view in the block renders. (SRC-20)

## Files

(none)
