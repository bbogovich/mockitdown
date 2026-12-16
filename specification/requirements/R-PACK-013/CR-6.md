---
id: R-PACK-013.CR-6
target: R-PACK-013
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: 89c9b47f5ffb
to: cb344e5fc5e0
---

## Clauses

@ C2 edit
~ `tools/gen_reference.py` MUST use a declared `sample` as the element's sample and build its variants sample from it; it MUST fail, naming the pack and element, when a declared sample renders with a diagnostic, instead of simplifying it.{+ On a platform whose `samples` name the element (R-PACK-047.C1), that sample takes its place, under the same rules.+}
@ C5 edit
~ The variants sample MUST keep its variants side by side at their natural size (`HStack(alignment: .top, spacing: 24)`), {+on a watch's entry one under the other (`VStack(alignment: .leading, spacing: 12)`), +}each captioned; showing them whole relies on R-DEV-008.C1.

## Files

(none)
