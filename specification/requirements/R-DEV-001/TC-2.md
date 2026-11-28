---
id: TC-2
title: Whole-screen frames keep the device size
verifies: [C4]
---

`typescript/tests/browser/devices.spec.mjs`, test "R-DEV-001 TC-2": for every shipped pack (hidden packs included) and
every device form its `chrome` map draws as `none`, render `Text("x")` on that device and assert the
frame's `clientWidth` × `clientHeight` equal the pack's size for the device (C2), or the base size (C1)
when the pack sizes it not. Expected values by hand for `amiga` desktop 640 × 512, `nls` desktop
880 × 660, `lisa` desktop 720 × 364, `mac-classic` desktop 512 × 342, `nextstep` screen 1120 × 832,
`macos9` screen 800 × 600, `aqua` screen 1024 × 768, `gtk` phone 360 × 760, `gsos` screen 640 × 400 and `base` phone 393 × 852; the test also checks
that this table agrees with the packs' `sizes`.
Before the fix (#105) it failed for 70 frames (all but `gsos` `screen`): 2 points short
each way where the base 1-point border applied, 12 for `amiga` and `gsos` `phone`, 20 for `phosphor`,
24 for `nls`, 6 for the `lisa` dialog (C4).
