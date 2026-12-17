---
id: R-PACK-009
title: The core vocabulary
status: active
version: 0.27.1
rev: 5
page: PACK.1
slot: reqs
order: 9
source: [SRC-2, SRC-3]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-4]
reverse_engineered: true
hash: 1dd0e393609c
refs: [R-ANN-001, R-ANN-002, R-REND-011, R-REND-012]
pins: [specification@0.26.26]
---

C1: The `base` pack MUST define the core vocabulary inherited by every pack: layout (`VStack`, `HStack`, `ZStack`, `LazyVStack`, `LazyHStack`, `Grid`, `GridRow`, `LazyVGrid`, `LazyHGrid`, `ScrollView`, `Group`, `Spacer`, `Divider`), shapes and colour (`Rectangle`, `RoundedRectangle`, `Circle`, `Capsule`, `Ellipse`, `Color`), content (`Text`, `Label`, `Image`, `AsyncImage`, `Icon`, `Avatar`, `Badge`, `Chip`, `Tag`, `Link`, `ProgressView`, `Gauge`, `Rating`, `Placeholder`, `Chart`), controls (`Button`, `IconButton`, `FloatingActionButton`, `Toggle`, `Checkbox`, `RadioButton`, `RadioGroup`, `TextField`, `SecureField`, `TextEditor`, `SearchField`, `Picker`, `SegmentedControl`, `Slider`, `Stepper`, `DatePicker`, `Calendar`, `Dropzone`), navigation (`NavigationStack`, `NavigationView`, `NavigationSplitView`, `TabView`, `Tab`, `Tabs`, `AppBar`, `Sidebar`, `NavItem`, `Breadcrumb`, `Pagination`, `Steps`), containers (`Card`, `GroupBox`, `Section`, `List`, `Row`, `ListItem`, `NavigationLink`, `LabeledContent`, `Form`, `Table`, `TableRow`, `TableColumn`, `Toolbar`, `ToolbarItem`, `ToolbarItemGroup`, `ControlGroup`, `DisclosureGroup`, `Accordion`) and overlays (`Dialog`, `Alert`, `Sheet`, `Menu`, `MenuItem`, `Tooltip`, `Toast`, `Banner`).
C2: The `base` pack MUST map the SwiftUI style modifiers `buttonStyle`, `listStyle`, `pickerStyle`, `toggleStyle`, `textFieldStyle`, `datePickerStyle`, `tabViewStyle`, `progressViewStyle`, `gaugeStyle`, `menuStyle`, `formStyle`, `groupBoxStyle` and `navigationSplitViewStyle` to the `variant` attribute (`datePickerStyle`, written on a container, on each `DatePicker` inside it that has no style of its own or from a nearer container), `controlSize` to `size`, `buttonBorderShape` to `shape`, `labelStyle` to `labelStyle`, and the generic modifiers `variant`, `size`, `severity`, `state`, `selected`, `disabled`, `badge`, `elevation`, `density`, `expanded`, `open` and `color` to the attribute of the same name.
C3: The `base` pack MUST declare the modules `Wireframe` and `Mockitdown`, default to the `desktop` device and draw no chrome.
C4: `TableColumn`, and a pack's element of the same role, MUST accept `minDevice` (`tablet` or `desktop`), the smallest device that shows the column: one with `tablet` MUST be hidden, head and cells, on an upright `phone` and on a `watch`, one with `desktop` also on an upright `tablet`, by the device of the figure whatever idiom it is drawn in, and both MUST be shown on every other device and in a `fit` figure; the markup holds every cell.
C5: A column of an adaptive grid (`GridItem(.adaptive(minimum:))`) MUST NOT be wider than the grid: in a narrower one it takes the grid's width.
V1: `mockitdown elements base` lists the 90 core elements of C1 and the 44 that R-REND-011.C1, R-ANN-001.C5, R-ANN-002 and R-REND-012.C1 add to `base`, 134 in all.
