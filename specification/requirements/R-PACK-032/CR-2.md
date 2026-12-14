---
id: R-PACK-032.CR-2
target: R-PACK-032
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: 1cbffa6bb465
to: e2e9235d96a3
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,3 +6,3 @@
 
-1. `python/tests/test_retro_packs.py` (`NlsPackTests`, expected values written by hand): `test_period` —
+1. `python/tests/test_retro_nls.py` (`NlsPackTests`, expected values written by hand): `test_period` —
    the `nls` period has the palette light `#1d201e`, `#d3d7cf`, `#eef1ea` and dark `#060706`, `#f1f4ee`,
```
