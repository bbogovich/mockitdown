---
id: TC-2
title: A framed shape in a larger stack
verifies: [C3, C7, C8, C9]
---

In a browser, in a stack of 200 × 100 points: each of `Circle`, `Ellipse`, `Capsule`, `Rectangle` and `RoundedRectangle`, without a frame, with a width, with a height and with both, in a `ZStack` (default, top leading, top, bottom, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing). On each axis the shape's box has the frame's length at the place the alignment gives, or the stack's whole length; also with `maxWidth: .infinity` and a height, an `.offset` and a callout. In every shipped pack the same for a `Circle` and a `Rectangle` in the default stacks and a bottom trailing `ZStack`. Python and TypeScript unit: a shape framed on one axis has that length and no `flex` inline. Lines thinner than the minimum (C9): a `Rectangle`, `Capsule`, `Ellipse` and `RoundedRectangle` 1 and 4 points high, 1 and 4 points wide, and 4 × 1, in every stack above, and a `Rectangle` so in the default stacks of every shipped pack (in `sketch`, whose pencil border is 2 points, only the 4-point lines). Python and TypeScript unit: the frame's 1- or 4-point length is written whole, and the base stylesheet lifts the minimum on each axis the frame gives a length for.
