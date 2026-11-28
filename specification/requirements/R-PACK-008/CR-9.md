---
id: R-PACK-008.CR-9
target: R-PACK-008
kind: correction
version: 0.17.3
date: 2026-11-28
issue: 107
summary: "as built (#107): C11 the notice is one string, shown under a closing Trademarks heading of the Reference page; C13 the sixteen packs carrying a notice; TC-3 names the tests"
from: f4fc06dc99de
to: aac4b1565c8a
---

## Clauses

@ C11 edit
~ A pack that draws a trademarked logo or icon (ADR-16.D1) MUST declare a `trademarks` notice in its [-`pack.json`-]{+`pack.json`, one string+} naming each mark and its owner (for example "Apple, the Apple logo and Macintosh are trademarks of Apple Inc."),{+ the marks+} drawn from SVG or CSS in the pack's own files (ADR-16.D4); the gallery shows it in the pack's facts (R-WEB-004.C35) and the example site [-at-]{+under a closing "Trademarks" heading,+} the [-foot-]{+last section+} of the pack's {+Reference +}page.
@ C13 insert after C11
+ The packs `lisa`, `mac-classic`, `gsos`, `amiga`, `nextstep`, `win31`, `win95`, `macos9`, `aqua`, `winxp`, `vista`, `fluent`, `swiftui`, `android`, `gtk` and `kde-plasma` MUST declare a `trademarks` notice (C11).

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -3,10 +3,18 @@
 title: Trademark notices
-verifies: [C11]
+verifies: [C11, C13]
 ---
 
-1. `python/tests/test_pack_registry.py`: every pack whose `pack.css` or `pack.json` draws a logo
-   (an element or icon whose name says `logo`, `AppleMenu`, `StartButton`, `StartOrb` or the Amiga key)
-   declares a non-empty `trademarks` string naming an owner (C11).
-2. `typescript/tests/browser/gallery-*.spec.mjs` (R-WEB-004.TC-12): the gallery shows the notice in the
-   pack's facts for `mac-classic` and `winxp`, and no notice for `base` (C11).
-3. The example-site build: the page of each pack with a notice ends with it (C11).
+1. `python/tests/test_pack_registry.py` (`TrademarkTests`): the shipped packs whose `pack.json` names an
+   element, icon or glyph saying `logo` (not `logout`), `AppleMenu`, `StartButton` or `StartOrb`, or whose
+   `pack.css` draws the Amiga key, are exactly `amiga`, `gsos`, `mac-classic`, `macos9`, `swiftui`, `vista`,
+   `win95` and `winxp`; each of them and each pack of C13 declares a `trademarks` string saying
+   "trademark(s) of" an owner, with the `amiga`, `mac-classic` and `winxp` notices written by hand; `base`,
+   `mui`, `bootstrap`, `nls`, `win1` and `lcars` have none (C11, C13). A pack declaring none takes its
+   parent's (R-PACK-002.C1).
+2. `python/tests/test_shared.py` (`ReferenceJsonTests`): `shared/reference/mac-classic.json` and
+   `winxp.json` carry their notices in `trademarks`, `base.json` and `lcars.json` null; the gallery shows
+   them (R-WEB-004.TC-12) (C11).
+3. `python/tests/test_examples.py`: the Reference pages of `mac-classic` and `winxp` end with
+   `## Trademarks` and the notice, those of `base`, `mui` and `nls` have no such section; in the Zensical
+   build the `mac-classic` page shows the notice after every rendered element, and `base` has no
+   `trademarks` heading (C11).
--- a/prose.md
+++ b/prose.md
@@ -17 +17,5 @@
 (R-PACK-031), and draws the system's real logos with a trademark notice (C11, ADR-16).
+The notice is a single sentence in `pack.json` (`trademarks`), written once and shown twice: in the
+gallery's pack facts and at the foot of the example site's pack page. The operating-system packs whose
+real logos are drawn now or by their own follow-up issues carry it already (C13); swiftui names the
+Apple logo among its icon names.
```
