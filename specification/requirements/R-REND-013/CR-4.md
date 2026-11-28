---
id: R-REND-013.CR-4
target: R-REND-013
kind: correction
version: 0.15.2
date: 2026-11-28
issue: 102
summary: "as built (#102): C7 says how a row decides to wrap — text and a VStack without a Spacer or filler at their longest word, other children at their natural width, the Spacer after the text; a row with a frame height may keep one line; TC-3 names rows.spec.mjs"
from: b3d8916b04a1
to: 6d7c464b7d6a
---

## Clauses

@ C7 edit
~ When a row's children [-cannot-]{+do not+} all fit [-at-]{+on+} [-their-]{+one+} [-minimum widths (C1, C6),-]{+line,+} the row MUST wrap the children that do not fit onto further lines, in order, inside its container, instead of shrinking text below its longest word or painting a child outside the frame; {+text and a `VStack` without a `Spacer` or filler count at their longest word, any other child at its natural width, and +}a row whose children fit{+ so+} MUST lay out on one line as before (a `Spacer` [-still-]{+takes+} [-takes-]{+free room only after+} the [-free-]{+text+} [-room).-]{+has its natural width). A row with a frame height MAY keep one line.+}

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -8,3 +8,3 @@
 
-1. Browser test (`typescript/tests/browser/rows.spec.mjs` or the existing row-overlap spec): render the
+1. Browser test (`typescript/tests/browser/rows.spec.mjs`, Chromium): render the
    shared `calendar` pattern at its index entry's device in `gsos`, `win1`, `win2`, `win95`, `macos9`,
@@ -17,2 +17,3 @@
    leaves the frame (C6, C7).
-3. R-REND-013.TC-1 (no overlapping boxes among a row's children) still passes in every pack (C7).
+3. R-REND-013.TC-1 (no overlapping boxes among a row's children, `gallery-packs.spec.mjs` TC-4) still
+   passes in every pack (C7).
--- a/prose.md
+++ b/prose.md
@@ -10,2 +10,10 @@
 
+**Crowded rows (as built, #102).** An `HStack` or toolbar without a frame height wraps. Text in it, and a
+`VStack` holding no `Spacer` or filler, starts at its longest word and grows to its natural width before a
+`Spacer` takes any room, so a toolbar title never collapses to one character per line, and a title beside a
+search field and buttons wraps between its words while the row stays on one line. Every other child (a
+button, a field, a pack's fixed-width icon) is measured at its natural width: when it does not fit on the
+line it moves to the next one rather than shrinking. A row with a frame height keeps one line, because a
+second line would have nowhere to go.
+
 **Re-checked at specification 0.10.6.** A-REND-1 and A-WEB-1 were revised as built by the behaviour-preserving renderer split (#48, #49), and the gallery test cases only renamed their files (#50); no obligation here changed.
```
