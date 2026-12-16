---
id: A-TOOLS-1.CR-3
target: A-TOOLS-1
kind: correction
version: 0.26.11
date: 2026-12-15
issue: "#206"
summary: "as built (#206): web_pack_helpers.py holds the icon and pack checks of the four web packs' tests"
from: 3a0514d8b1a5
to: 5d378fbf203f
---

## Clauses

@ P4 edit
~ provides: the shared test support of `python/tests/`, which test discovery does not collect — `helpers.py` (puts `src/` on the path), `retro_helpers.py` (the pack and pattern readers and the checks every retro pack's TC-1 shares, used by one `test_retro_<pack>.py` per retro pack), {+`web_pack_helpers.py` (`IconPackChecks`, the checks of a web pack's copied icon files, and `WebPackChecks`, its place in the web group, its icon partial and its conformance case, used by the chakra, mantine, fluent-web and ionic test files), +}`own_colours.py` (the checks of the packs with their own colours, over `pack_colours.py`) and `role_markup.py` (the parts and data attributes of rendered roles)

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -5 +5,3 @@
 The five icon generators carried copies of the same machinery until #207; it is `icon_partial.py` now, so a change to the percent-encoding of a `data:` URI or to the check is made once. The partials they write did not change by a byte.
+
+The four web packs' test files repeated the checks of their copied icons and of their place in the web group; they are `web_pack_helpers.py` now, which each test class sets by class attributes (the pack, the package its icons come from, the needles of its licence, the core icons it does not draw), so a fix to a check is made once. Each test keeps its name and its clause comment, and the set of test ids did not change.
```
