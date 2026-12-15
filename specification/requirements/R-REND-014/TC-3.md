---
id: TC-3
title: The children of a Group in a stack
verifies: [C10]
---

In a browser, in a stack of 200 × 100 points: a `ZStack` (default, top leading, bottom trailing), an `HStack` (default, top, bottom) and a `VStack` (default, leading, trailing), each holding two framed shapes, two texts, a colour and a text, a 4-point line each way, two unframed shapes, a text and a `Spacer` between two texts, and a text filling the width beside a button. Each is drawn with its children in the stack, all in a `Group`, the first outside the `Group`, and in a `Group` in a `Group`; every child has the same box in the stack each time, and the stack the same size. In every shipped pack whose `Group` is the vocabulary's (all but `mantine`) the same for the two framed shapes and the two texts in the default stacks. Python and TypeScript unit: a `Group` and a `Group` in it are written as elements around the stack's children, and the base stylesheet makes a `Group` `display: contents` and its stack rules reach through a `Group` and a `Group` in a `Group`.
