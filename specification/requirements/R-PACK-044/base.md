---
id: R-PACK-044
title: Chakra UI v3 pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 18
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 0e377bcf99c6
---

C1: The pack `chakra` MUST imitate Chakra UI v3 (React), with `framework` naming it, `version` "3", and the import modules `Chakra`, `ChakraUI` and `ChakraReact`, listed in the Web group.
C2: Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`.
C3: Its tokens MUST be Chakra's default theme, taken from `@chakra-ui/react`: its semantic colours (`bg`, `bg.subtle`, `bg.muted`, `fg`, `fg.muted`, `border`, and each palette's solid, subtle, muted, emphasized and contrast roles), radii, shadows and the Inter font stack (not bundled) in light and dark; the modifier `.colorPalette(_:)` MUST recolour a component, or everything below a container, in one of Chakra's palettes (gray, red, orange, yellow, green, teal, blue, cyan, purple, pink). A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `Button` (solid, subtle, surface, outline, ghost, plain), `IconButton`, `CloseButton`, `ButtonGroup`, `Input`, `InputGroup`, `Textarea`, `Field`, `Fieldset`, `NumberInput`, `PinInput`, `PasswordInput`, `Select`, `NativeSelect`, `Combobox`, `Checkbox`, `CheckboxCard`, `RadioGroup`, `RadioCard`, `Switch`, `Slider`, `SegmentGroup`, `FileUpload`, `ColorPicker`, `Editable`, `RatingGroup`, `TagsInput`, `Card`, `Table`, `DataList`, `Stat`, `Timeline`, `List`, `Tabs`, `Accordion`, `Collapsible`, `Breadcrumb`, `Pagination`, `Steps`, `TreeView`, `Menu`, `Dialog`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Toast`, `ActionBar`, `Alert`, `EmptyState`, `Progress`, `ProgressCircle`, `Spinner`, `Skeleton`, `Badge`, `Tag`, `Status`, `Avatar`, `AvatarGroup`, `Kbd`, `Code`, `Blockquote`, `Highlight`, `Heading`, `Text`, `Link`, `Separator`, `Stack`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Lucide's, which Chakra's documentation uses, copied unchanged from its package under its licence (ISC, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: The pack MUST draw no logo of Chakra UI and no other mark in its elements, so it needs no `trademarks` notice; one is added if that changes (R-PACK-008.C11).
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["chakra"]`: `chakra-dashboard` (a product team's dashboard: stats, a table with statuses, a timeline), `chakra-checkout` (a checkout with steps, radio cards and an order summary) and `chakra-settings` (a settings page with tabs, fields and an action bar); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: A component's variants and sizes (`xs` to `2xl` where Chakra has them) MUST be told apart as Chakra does, and the conformance corpus MUST hold the case `chakra-dashboard`.
V1: `Button("Save").colorPalette(.teal)` is solid teal with Chakra's contrast colour, and `.variant(.outline)` draws its outline form.
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
---

1. `ChakraPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after `fluent-web` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `chakra-dashboard` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `chakra-dashboard` exists and both variants match it.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C7]
---

The gallery's Examples tab for the pack lists `chakra-dashboard`, `chakra-checkout` and `chakra-settings` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C3, C4, C7, C9]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Chakra UI's component documentation (https://chakra-ui.com/docs), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Chakra UI v3 pack (F-3.C20, SRC-31).

**Rationale.** Product teams that use neither Material UI nor shadcn/ui often use Chakra or Mantine. Version 3 changed the
component names and the theme's semantic tokens, so the pack follows 3 only.

Built in two issues: the pack with `chakra-dashboard`, then the other examples and the shared ones.
