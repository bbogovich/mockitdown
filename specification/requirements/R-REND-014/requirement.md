---
id: R-REND-014
title: Shape framing
status: active
version: 0.25.22
rev: 6
page: REND.1
slot: reqs
order: 999
source: [SRC-9]
realizes: [F-8]
constrained_by: [A-REND-1]
hash: bf8406c3c040
refs: [R-PACK-045]
pins: [specification@0.26.26]
---

C1: A `Circle` given a frame of w × h MUST be drawn as a circle of diameter min(w, h) centred in that frame; the frame MUST keep w × h for layout.
C2: An `Ellipse` MUST fill its frame as a true ellipse (radii half its width and half its height, `border-radius: 50%`), never a capsule, in every pack; a `Capsule` MUST have corner radius half its shorter side; a `RoundedRectangle` MUST use its `cornerRadius`.
C3: A `Circle` without a frame MUST fill the shorter side of the space offered, as a circle.
C4: Packs MUST NOT override the geometry of C1–C3; a pack MAY restyle only fill, stroke and shadow.
C5: A `Circle`'s `.stroke()` and `.shadow()` MUST be drawn on the circle of C1, not on its frame.
C6: A shape given to `.background(_, in:)` or `.clipShape()` MUST follow C2: `Ellipse` with radii half the width and half the height, `Capsule` with radius half the shorter side.
C7: On an axis its frame gives a length for (`width:` or `height:`), a shape MUST keep that length and, across an `HStack` or `VStack` and on both axes of a `ZStack`, stand where the stack's alignment puts it, centred by default.
C8: On an axis its frame gives no length for, a shape MUST fill the room its `HStack`, `VStack` or `ZStack` offers it, along the stack as well as across it; a pack element that has a size of its own keeps it.
C9: A length its frame gives (`width:` or `height:`) MUST be drawn at that length also below the 8 points a shape without one has at least, in a pack element as in a plain shape; only borders a pack draws on the shape (the 2-point pencil stroke of `sketch`) MAY make it thicker.
C10: A `Group` in an `HStack`, `VStack` or `ZStack` MUST NOT lay out its children itself: each MUST stand where it would stand as a child of the stack, through a `Group` in a `Group` too, so that in a `ZStack` they lie on one another in its alignment. This is the vocabulary's `Group`: an element of that name a pack defines for its kit's own component (Mantine's `Group`, R-PACK-045.C4) lays out its children as that component does.
V1: In every shipped pack, `Circle().frame(width: 160, height: 96)` renders a 96 × 96 circle centred in a 160 × 96 box, and `Ellipse().frame(width: 160, height: 96)` has border radii of 80 × 48 points (no straight edge).
