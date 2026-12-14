---
id: TC-2
title: A framed shape in a larger stack
verifies: [C3, C7, C8]
---

In a browser, in a stack of 200 × 100 points: each of `Circle`, `Ellipse`, `Capsule`, `Rectangle` and `RoundedRectangle`, without a frame, with a width, with a height and with both, in a `ZStack` (default, top leading, top, bottom, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing). On each axis the shape's box has the frame's length at the place the alignment gives, or the stack's whole length; also with `maxWidth: .infinity` and a height, an `.offset` and a callout. In every shipped pack the same for a `Circle` and a `Rectangle` in the default stacks and a bottom trailing `ZStack`. Python and TypeScript unit: a shape framed on one axis has that length and no `flex` inline.
