---
id: R-PACK-047.CR-1
target: R-PACK-047
kind: correction
version: 0.26.14
date: 2026-12-15
issue: "#194"
summary: "as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit"
from: 679544d1f1a5
to: bb2301a57ef3
---

## Clauses

@ C1 edit
~ A `pack.json` MAY name the pack's platforms in `platforms`, an ordered object from a platform's id to its `name`, its `group` (the title of the group it is listed in) and its `devices` (device forms of the pack, the platform's default [-first);-]{+first), and MAY say with `sharedExamples: false` that the shared examples are not offered for it (C7);+} the first platform is the pack's default. A pack without `platforms` MUST be presented as before, and a child pack MUST NOT inherit its parent's.
@ C5 edit
~ `shared/reference/<pack>.json` MUST carry the pack's [-platforms-]{+platforms, with `shared_examples: false` where the shared examples are not offered,+} and each element's and variant's availability, and `shared/reference/index.json` MUST list, beside each group's `packs`, its entries in display order, each naming its pack and, for a pack with platforms, its platform and name. `mockitdown packs` MUST go on listing the pack once, its platforms named in the text and the JSON output.
@ C7 edit
~ The gallery's side panel MUST list one entry per platform in the platform's group, and selecting one MUST show that platform's name and devices, the elements available on it in the order of [-C6,-]{+C6 with the variants available there,+} drawn with that `platform`, and the pack's own examples whose device is one of the platform's, [-then-]{+then, unless its `sharedExamples` is false,+} the shared [-examples-]{+examples,+} on its default [-device.-]{+device+} [-A-]{+where+} [-platform-]{+it+} [-MAY-]{+does+} [-say-]{+not+} [-that-]{+have+} the [-shared-]{+one+} [-examples-]{+they+} [-are not offered for it.-]{+name.+}
@ C8 edit
~ The selected platform MUST be reflected in the fragment as `platform=<id>` beside [-`pack=<id>`;-]{+`pack=<id>` for every pack with platforms, its default platform included;+} a fragment without it, or with one the pack does not name, MUST select the pack's default platform. `window.packGallery.select` MUST accept a platform beside the pack, and `renderAll()` MUST render the selected platform's entry.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -10 +10,7 @@
 3. Designer: choosing a platform sets the pack and the default device, and the gallery of elements lists that platform's.
+
+Steps 1 and 2 (#194): `typescript/tests/unit/gallery-platforms.test.ts` (the entry an address opens; each platform's
+elements in its Reference page's order, variants, samples and examples) and
+`typescript/tests/browser/gallery-platforms.spec.mjs` (SwiftUI for macOS in the Desktop group with Mac elements, variants
+and examples first; every platform in its group, one entry marked; the shared examples on iOS's default device; the
+address, reload and Back; the menu of a narrow window). Every entry without a diagnostic: `gallery-packs.spec.mjs`.
--- a/prose.md
+++ b/prose.md
@@ -8 +8,4 @@
 another form (C4), which idioms already do for a whole screen (R-PACK-002.C12).
+
+As built (#194): the gallery. The address always names the platform, so a link copied from the default entry stays right
+if the pack's default changes; links without it keep working. The entry's facts are the platform's, not the pack's.
```
