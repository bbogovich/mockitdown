---
id: R-PACK-047.CR-3
target: R-PACK-047
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: d299aa40cdd8
to: 74d362ffadca
---

## Clauses

@ C1 edit
~ A `pack.json` MAY name the pack's platforms in `platforms`, an ordered object from a platform's id to its `name`, its `group` (the title of the group it is listed in) and its `devices` (device forms of the pack, the platform's default first), MAY say with `version` what the pack imitates on it (absent: the pack's `version`), {+MAY give with `samples` the samples of elements, own or inherited, that need one of this platform's own, +}and MAY say with `sharedExamples: false` that the shared examples are not offered for it (C7); the first platform is the pack's default. A pack without `platforms` MUST be presented as before, and a child pack MUST NOT inherit its parent's.
@ C5 edit
~ `shared/reference/<pack>.json` MUST carry the pack's platforms, with the `version` of one that names its own and `shared_examples: false` where the shared examples are not offered, [-and -]each element's and variant's [-availability,-]{+availability and, where it differs, each element's sample on a platform,+} and `shared/reference/index.json` MUST list, beside each group's `packs`, its entries in display order, each naming its pack and, for a pack with platforms, its platform and name. `mockitdown packs` MUST go on listing the pack once, its platforms named in the text and the JSON output.

## Files

(none)
