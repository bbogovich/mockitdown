---
id: TC-1
title: Precedence within and across libraries
verifies: [C1, C2, C3, C4]
---

Two files imported `as UI` both declaring `Card`: one warning of C1, the later `Card` is used; `acme/cards` and `contoso/cards` both declaring `Card` load with no diagnostic (C4); a block-local `Card` replaces the imported ones silently (C2); a struct `Text` replaces the pack's `Text` (C3). Automated in `python/tests/test_libraries.py` (`PrecedenceTests`) and mirrored in `typescript/tests/unit/libraries.test.ts`; within one library the later `Card` is also reached unqualified, and a block-local `Card` is what a library struct's plain `Card()` calls too (R-IMP-007.C5).
