---
id: R-PACK-008.CR-8
target: R-PACK-008
kind: revision
version: 0.16.0
date: 2026-11-28
issue: "#105"
summary: "SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4)"
from: ddf90fbd04c1
to: f4fc06dc99de
---

## Clauses

@ meta.source
- [SRC-2, SRC-4, SRC-5, SRC-6, SRC-7, SRC-18, SRC-22]
+ [SRC-2, SRC-4, SRC-5, SRC-6, SRC-7, SRC-18, SRC-22, SRC-23]
@ meta.decisions
- [ADR-13]
+ [ADR-13, ADR-16, ADR-25]
@ C10 edit
~ The gallery MUST show, for [-`gsos`-]{+every+} [-and for each-]{+operating-system+} pack of [-C8,-]{+C12,+} at least [-one-]{+two+} [-full-desktop-]{+examples+} [-example-]{+of its own before the shared ones: a full desktop+} — the system's desktop (a handheld's home screen or launcher) with its file manager or launcher window, its menu [-bar,-]{+bar or taskbar,+} and its disk or volume icons and Trash where the system has them — and {+the same desktop with applications running on it (on a single-tasking handheld, an application open over the system's own status area); +}at least two {+of the pack's own +}examples [-mimicking-]{+MUST mimic+} applications that were well known on that system, {+named descriptively in the entry's title; +}each{+ is+} a pattern of `shared/patterns/` whose index entry names the pack (R-WEB-004.C14), [-with-]{+and+} [-neutral-]{+the+} [-glyphs-]{+pack's+} [-in-]{+page+} [-place-]{+on+} [-of-]{+the+} [-trademarked-]{+example+} [-logos-]{+site+} [-(ADR-16)-]{+MUST show the full desktop+} and the [-application-]{+desktop+} [-named-]{+with+} [-descriptively-]{+running+} [-in the entry's title.-]{+applications.+} The pack's own requirement names its examples; [-`win1`-]{+for+} [-keeps its single example (R-PACK-020.C9), which-]{+`nls`+} the [-developer-]{+examples+} [-accepted-]{+are+} [-(SRC-22).-]{+those of R-PACK-032.+}
@ C11 insert after C10
+ A pack that draws a trademarked logo or icon (ADR-16.D1) MUST declare a `trademarks` notice in its `pack.json` naming each mark and its owner (for example "Apple, the Apple logo and Macintosh are trademarks of Apple Inc."), drawn from SVG or CSS in the pack's own files (ADR-16.D4); the gallery shows it in the pack's facts (R-WEB-004.C35) and the example site at the foot of the pack's page.
@ C12 insert after C11
+ The operating-system packs MUST be every retro pack of C7 and C8 other than the hidden ones, every handheld pack of C8, and `swiftui`, `android`, `fluent`, `gtk` and `kde-plasma`; their examples follow R-PACK-031.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -2,13 +2,17 @@
 id: TC-2
-title: Retro and handheld system examples
-verifies: [C10]
+title: Operating-system examples
+verifies: [C10, C12]
 ---
 
-Automated, grown by each pack issue of C8 and by the `gsos` examples issue:
+Automated, grown by each pack issue that builds a system's examples:
 
-1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for `gsos` and every built pack of C8,
-   `shared/patterns/index.json` has at least three entries whose `packs` name the pack — one whose id ends
-   in `-desktop` and at least two application mimics — each file exists, imports no module other than the
-   pack's, and renders without an error diagnostic (C10).
-2. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).
+1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for every operating-system pack of C12
+   whose examples are built, `shared/patterns/index.json` has at least two entries whose `packs` name the
+   pack — one whose id ends in `-desktop`, one whose id ends in `-running` (the desktop with
+   applications running) — and at least two application mimics among the pack's entries; each file
+   exists, imports no module other than the pack's, and renders without an error diagnostic (C10). The
+   test's list of built packs is C12's list once every pack is built (C12).
+2. The pack's example-site page (`python/examples/site/docs/<group>/<pack>.md`) holds a mockup with the
+   `-desktop` example's body and one with the `-running` example's body (C10).
+3. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).
 
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,12 @@
+---
+id: TC-3
+title: Trademark notices
+verifies: [C11]
+---
+
+1. `python/tests/test_pack_registry.py`: every pack whose `pack.css` or `pack.json` draws a logo
+   (an element or icon whose name says `logo`, `AppleMenu`, `StartButton`, `StartOrb` or the Amiga key)
+   declares a non-empty `trademarks` string naming an owner (C11).
+2. `typescript/tests/browser/gallery-*.spec.mjs` (R-WEB-004.TC-12): the gallery shows the notice in the
+   pack's facts for `mac-classic` and `winxp`, and no notice for `base` (C11).
+3. The example-site build: the page of each pack with a notice ends with it (C11).
--- a/prose.md
+++ b/prose.md
@@ -13 +13,5 @@
 generator assigns by their default device (`phone`).
+
+**Operating-system packs and real logos (SRC-23).** C12 names the packs that imitate a whole system;
+each shows its bare desktop and the desktop with applications running (C10), faithful to the system
+(R-PACK-031), and draws the system's real logos with a trademark notice (C11, ADR-16).
```
