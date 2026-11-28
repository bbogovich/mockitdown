---
id: TC-2
title: Whole-screen frames keep the device size
verifies: [C4]
---

`typescript/tests/browser/devices.spec.mjs` (new): for every shipped pack (hidden packs included) and
every device form its `chrome` map draws as `none`, render `Text("x")` on that device and assert the
frame's `clientWidth` × `clientHeight` equal the pack's size for the device (C2), or the base size (C1)
when the pack sizes it not. Expected values by hand for `amiga` desktop 640 × 512, `nls` desktop
880 × 660, `lisa` desktop 720 × 364, `mac-classic` desktop 512 × 342, `nextstep` screen 1120 × 832,
`macos9` screen 800 × 600, `aqua` screen 1024 × 768, `gtk` phone 360 × 760 and `gsos` screen 640 × 400.
It fails before the fix for every pack but `gsos` (C4).
