---
id: TC-3
title: The choices of a command's prompt
verifies: [C13]
---

`node:test` (`typescript/tests/unit/restructure.test.ts`, "TC-3", IT-65): with nothing selected,
`commandChoices` gives `VStack` and no choices for wrap, `""` for convert, `Component1` for extract
component, and nothing for another or an unknown command. For two buttons in a base `VStack`, wrap's
choices hold `VStack`, `HStack`, `ZStack`, `ScrollView`, `Group`, `Card`, `GroupBox`, `Form` and
`Section` in the pack's order and not `Text`, `Button`, `Grid`, `List`, `Row`, `TabView` or
`NavigationStack`, and wrapping in each choice is accepted. Convert offers `IconButton` for a `Button`,
nothing for a `Text`, `LazyVStack` for a `VStack` and nothing for two nodes. In a mockup that declares
`struct Component1` and calls `Component2()`, extract offers `Component3`, which `extractComponent`
accepts.

The platform (#198): `tests/unit/designer-platforms.test.ts` (IT-107): the choices of wrap and convert hold no element the
mockup's platform lacks, and the same name given to the command is accepted.
