---
id: R-DEV-001
title: Device forms and sizes
status: active
version: 0.16.0
rev: 2
page: REND.2
slot: reqs
order: 4
source: [SRC-2, SRC-3, SRC-23]
realizes: [F-10]
constrained_by: [A-OPT-1, A-REND-2]
reverse_engineered: true
hash: 0f29a5328ef4
---

C1: mockitdown MUST define these device forms with sizes in logical points (width × height): `phone` 393 × 852, `phone-landscape` 852 × 393, `tablet` 1180 × 820, `tablet-portrait` 820 × 1180, `desktop` 1280 × 800, `wide` 1440 × 900.
C2: A pack's `sizes` MUST override these sizes, and MAY define further device forms, for that pack.
C3: The device form `fit` MUST size the frame to its content instead of a fixed size.
C4: A frame drawn with chrome `none` MUST give its content exactly the device size of C1 and C2 (its client width and height equal the size); a bezel, border or shadow a pack draws around such a frame MUST lie outside that size (an outline or box-shadow), never inside it.
V1: `device="phone"` renders `--mkd-w:393;--mkd-h:852`; a pack with `"sizes": {"phone": [390, 844]}` renders `--mkd-w:390;--mkd-h:844`.
