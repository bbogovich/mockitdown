---
id: ADR-16.CR-5
target: ADR-16
kind: clarification
version: 0.21.0
date: 2026-11-29
issue: 124
summary: "as built (#124): D5 (new): the modern operating-system packs draw their systems' real logos and icons when they show the system itself, no period, their artwork added under names of their own (fluent's Windows 11 desktop, R-PACK-008.C38)"
from: 795fae6ac36c
to: 4b0268ee576d
---

## Clauses

@ D5 insert after D4
+ The modern operating-system packs of R-PACK-008.C12 (`swiftui`, `android`, `fluent`, `gtk`, `kde-plasma`) draw their systems' real logos and icons in the same way (D3, D4) when they show the system itself; they declare no period, and their own artwork is added under names of their own, so their framework controls and the shared examples look as before (R-PACK-008.C38).

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -19 +19,6 @@
 invented (C2). The science-fiction easter eggs keep D2: they are homages to genres, not real products.
+
+The modern operating-system packs follow the same rule when they show the system itself, as `fluent` does with the
+Windows 11 desktop (D5): the real logo and icons, drawn in the pack's own files, with nothing degraded, since their
+period is the present. Their real users are app and web mockups, so the system's artwork is added beside the
+framework's controls and never replaces them.
```
