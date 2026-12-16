---
id: F-5.CR-2
target: F-5
kind: clarification
version: 0.25.2
date: 2026-12-16
issue: "#218"
summary: "audit #218: embed limit, default device, watch/vision/tv examples and cycle check made measurable"
from: b2197dc18365
to: 613a9d117f4f
---

## Clauses

@ C4 replace
- Very large files are linked instead of embedded.
+ A file larger than the embed limit (2,000,000 bytes by default, set by the site option `max_embed_bytes`) is linked instead of embedded, and a warning names the file, its size and the limit.
@ AC4 insert after AC3
+ With the default limit, an image of 1,999,999 bytes is embedded in the built page, one of 2,000,001 bytes is linked and produces a warning naming its size and the limit.

## Files

(none)
