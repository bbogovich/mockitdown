---
id: R-PACK-044
title: Chakra UI v3 pack
status: active
version: 0.25.21
rev: 2
page: PACK.5
slot: reqs
order: 18
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 6aba521440c7
refs: [ADR-16, R-PACK-008, R-PACK-018, R-WEB-004]
pins: [specification@0.26.26]
---

C1: The pack `chakra` MUST imitate Chakra UI v3 (React), with `framework` naming it, `version` "3", and the import modules `Chakra`, `ChakraUI` and `ChakraReact`, listed in the Web group.
C2: Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`.
C3: Its tokens MUST be Chakra's default theme, taken from `@chakra-ui/react`: its semantic colours (`bg`, `bg.subtle`, `bg.muted`, `fg`, `fg.muted`, `border`, and each palette's solid, subtle, muted, emphasized and contrast roles), radii, shadows and the Inter font stack (not bundled) in light and dark; the modifier `.colorPalette(_:)` MUST recolour a component, or everything below a container, in one of Chakra's palettes (gray, red, orange, yellow, green, teal, blue, cyan, purple, pink). A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `Button` (solid, subtle, surface, outline, ghost, plain), `IconButton`, `CloseButton`, `ButtonGroup`, `Input`, `InputGroup`, `Textarea`, `Field`, `Fieldset`, `NumberInput`, `PinInput`, `PasswordInput`, `Select`, `NativeSelect`, `Combobox`, `Checkbox`, `CheckboxCard`, `RadioGroup`, `RadioCard`, `Switch`, `Slider`, `SegmentGroup`, `FileUpload`, `ColorPicker`, `Editable`, `RatingGroup`, `TagsInput`, `Card`, `Table`, `DataList`, `Stat`, `Timeline`, `List`, `Tabs`, `Accordion`, `Collapsible`, `Breadcrumb`, `Pagination`, `Steps`, `TreeView`, `Menu`, `Dialog`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Toast`, `ActionBar`, `Alert`, `EmptyState`, `Progress`, `ProgressCircle`, `Spinner`, `Skeleton`, `Badge`, `Tag`, `Status`, `Avatar`, `AvatarGroup`, `Kbd`, `Code`, `Blockquote`, `Highlight`, `Heading`, `Text`, `Link`, `Separator`, `Stack`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Lucide's, which Chakra's documentation uses, copied unchanged from its package under its licence (ISC, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: The pack MUST draw no logo of Chakra UI and no other mark in its elements, so it needs no `trademarks` notice; one is added if that changes (R-PACK-008.C11).
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["chakra"]`: `chakra-dashboard` (a product team's dashboard: stats, a table with statuses, a timeline), `chakra-checkout` (a checkout at its delivery step: the steps, the address in required fields, the delivery methods as radio cards with their price in the card's addon, and an order summary) and `chakra-settings` (a workspace's settings: tabs, fields, switches, a radio group and an action bar for the unsaved changes); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style: the core's buttons and fields 40 points high, its switches, check boxes, cards, lists and steppers drawn as Chakra's, and a text colour given to a button readable on its fill.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: A component's variants and sizes (`xs` to `2xl` where Chakra has them) MUST be told apart as Chakra does, and the conformance corpus MUST hold the case `chakra-dashboard`.
V1: `Button("Save").colorPalette(.teal)` is solid teal with Chakra's contrast colour, and `.variant(.outline)` draws its outline form.
