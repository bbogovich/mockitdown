# Chakra UI

The **chakra** pack imitates **Chakra UI v3** for React in its default theme: 40-point controls with 4-point corners, a
near-black solid button, hairline borders, and muted grounds. Colours, radii, shadows and text sizes are the theme's
own, light and dark, taken from `@chakra-ui/react` 3. Its icons are **Lucide**, which Chakra's documentation uses,
copied unchanged from `lucide-static` under the ISC licence (the licence text is beside them in the package). Text asks
for Inter, which is not bundled, then for the system font. [Select it](../tour.md#choosing-a-pack) with

```swift
import Chakra      // or: import ChakraUI, import ChakraReact
```

Elements carry Chakra's component names without the dots of its compound parts (`CheckboxCard`, `DataListItem`):
`Button`, `IconButton`, `CloseButton`, `ButtonGroup`, `Input`, `InputGroup`, `Textarea`, `Field`, `Fieldset`,
`NumberInput`, `PinInput`, `PasswordInput`, `Select`, `NativeSelect`, `Combobox`, `Checkbox`, `CheckboxCard`,
`RadioGroup`, `RadioCard`, `Switch`, `Slider`, `SegmentGroup`, `FileUpload`, `ColorPicker`, `Editable`, `RatingGroup`,
`TagsInput`, `Card`, `Table`, `DataList`, `Stat`, `Timeline`, `List`, `Tabs`, `Accordion`, `Collapsible`, `Breadcrumb`,
`Pagination`, `Steps`, `TreeView`, `Menu`, `Dialog`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Toast`, `ActionBar`,
`Alert`, `EmptyState`, `Progress`, `ProgressCircle`, `Spinner`, `Skeleton`, `Badge`, `Tag`, `Status`, `Avatar`,
`AvatarGroup`, `Kbd`, `Code`, `Blockquote`, `Highlight`, `Heading`, `Text`, `Link`, `Separator`, `Stack`, `HStack`,
`VStack`, `Grid`, `SimpleGrid` and `Container`.

## Colour palettes, variants and sizes

A component takes its colours from a palette: `colorPalette:`, or `.colorPalette(_:)`, recolours the component, or
everything below a container, in `.gray` (the default), `.red`, `.orange`, `.yellow`, `.green`, `.teal`, `.blue`,
`.cyan`, `.purple` or `.pink`. `variant:` and `size:` take the kit's values; sizes run from `"2xs"` to `"2xl"` and are
written in quotes.

```mockitdown source="true" appearance="both" device="fit" title="Palettes, variants and sizes"
import Chakra

Stack(gap: 16) {
  HStack(gap: 12) {
    Button("Solid")
    Button("Subtle", variant: .subtle)
    Button("Surface", variant: .surface)
    Button("Outline", variant: .outline)
    Button("Ghost", variant: .ghost)
    Button("Plain", variant: .plain)
  }
  .colorPalette(.teal)
  HStack(gap: 12) {
    Button("Publish", size: "xs")
    Button("Publish", size: "sm", colorPalette: .blue)
    Button("Publish", size: "md", colorPalette: .purple)
    Button("Publish", size: "lg", colorPalette: .pink)
    Button("Publish", size: "xl", colorPalette: .red)
  }
}
```

## Dashboard

A product dashboard: four `Stat`s, a `Table` whose rows carry a `Progress` and a `Badge` in the palette of their
status, and a `Timeline` of the week. The navigation at the left is the core vocabulary's `Sidebar`, which the pack
draws in Chakra's style, as it does every core control.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Fernboard"
import Chakra

HStack(spacing: 0, alignment: .top) {
  Sidebar(footer: {
    HStack(gap: 10) {
      Avatar("Ana Lima", size: "sm")
      VStack(alignment: .leading, gap: 0) {
        Text("Ana Lima", textStyle: "label")
        Text("Product lead", textStyle: "xs", color: "fg.muted")
      }
    }
  }) {
    HStack(gap: 10) {
      Avatar("Fernboard", icon: "leaf", variant: .solid, shape: .rounded, size: "xs", colorPalette: .teal)
      Heading("Fernboard", size: "md")
    }
    .padding(.bottom, 12)
    NavItem("Overview", icon: "layout-dashboard", selected: true)
    NavItem("Projects", icon: "folder", badge: 7)
    NavItem("Releases", icon: "rocket")
    NavItem("People", icon: "users")
    NavItem("Billing", icon: "wallet")
    NavItem("Settings", icon: "settings")
  }
  Stack(gap: 24) {
    HStack(gap: 12) {
      Stack(gap: 2) {
        Heading("Overview", size: "2xl")
        Text("Seven projects, two releases this month", textStyle: "sm", color: "fg.muted")
      }
      Spacer()
      InputGroup(placeholder: "Search projects", startElement: "search", size: "sm").frame(width: 220)
      Button("New project", icon: "plus", size: "sm")
    }
    SimpleGrid(columns: 4, gap: 16) {
      Stat("Weekly teams", "1,204", change: "12%", helpText: "since last week")
      Stat("Open tasks", "86", change: "9%", positive: false, helpText: "since last week")
      Stat("On-time releases", "94%", change: "3%", helpText: "this quarter")
      Stat("Support replies", "42 min", change: "8%", helpText: "median, faster")
    }
    HStack(alignment: .top, spacing: 16) {
      Card("Projects", description: "Where each one stands today", headerActions: { Button("View all", variant: .outline, size: "xs") }) {
        Table(columns: ["Project", "Owner", "Progress", "Due", "Status"], size: "sm") {
          TableRow { Text("Offline maps", textStyle: "label"); Text("Ana Lima"); Progress(value: 80, size: "sm"); Text("12 Jan"); Badge("On track", colorPalette: .green) }
          TableRow { Text("Shared lists", textStyle: "label"); Text("Ben Okafor"); Progress(value: 45, size: "sm"); Text("19 Jan"); Badge("At risk", colorPalette: .orange) }
          TableRow { Text("Checkout redesign", textStyle: "label"); Text("Chen Wu"); Progress(value: 62, size: "sm"); Text("26 Jan"); Badge("In review", colorPalette: .purple) }
          TableRow { Text("Dark mode", textStyle: "label"); Text("Dana Reyes"); Progress(value: 100, size: "sm"); Text("4 Dec"); Badge("Shipped", colorPalette: .blue) }
          TableRow { Text("Invoice export", textStyle: "label"); Text("Eli Novak"); Progress(value: 20, size: "sm"); Text("2 Feb"); Badge("Blocked", colorPalette: .red) }
          TableRow { Text("Team calendar", textStyle: "label"); Text("Goran Ilic"); Progress(value: 55, size: "sm"); Text("9 Feb"); Badge("On track", colorPalette: .green) }
          TableRow { Text("Language packs", textStyle: "label"); Text("Farah Aziz"); Progress(value: 10, size: "sm"); Text("16 Feb"); Badge("Planned") }
        }
      }
      .frame(maxWidth: .infinity)
      Card("Activity", description: "The last seven days") {
        Timeline {
          TimelineItem("Version 2.4 released", description: "Today, 09:12", icon: "rocket", colorPalette: .teal)
          TimelineItem("Translations merged", description: "Yesterday, by Farah Aziz", icon: "git-merge")
          TimelineItem("Invoice export blocked", description: "11 December, waiting on tax rules", icon: "triangle-alert", colorPalette: .red)
          TimelineItem("Beta opened to 40 teams", description: "9 December, by Ben Okafor", icon: "flag")
          TimelineItem("Dark mode shipped", description: "8 December, by Dana Reyes", icon: "check")
        }
      }
      .frame(width: 300)
    }
  }
  .padding(24)
  .frame(maxWidth: .infinity)
}
.frame(maxHeight: .infinity)
```

## Checkout

The delivery step of a shop's checkout: `Steps` across the page, a `Fieldset` of required `Field`s, the delivery
options as a `RadioCardGroup` whose cards carry an icon and their price as `addon:`, and the order in a `Card`.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Saltmarsh Pottery"
import Chakra

Stack(gap: 0) {
  HStack(gap: 10) {
    Avatar("Saltmarsh", icon: "package", variant: .solid, shape: .rounded, size: "xs")
    Heading("Saltmarsh Pottery", size: "md")
    Spacer()
    Icon("lock").foregroundStyle(.secondary)
    Text("Secure checkout", textStyle: "sm", color: "fg.muted")
  }
  .padding(.horizontal, 32)
  .padding(.vertical, 14)
  Separator()
  Container {
    Steps(["Basket", "Delivery", "Payment", "Review"], step: 1, size: "sm")
      .padding(.vertical, 20)
    HStack(alignment: .top, gap: 40) {
      Stack(gap: 24) {
        Fieldset("Delivery address", helperText: "We send the tracking link to your email address.") {
          SimpleGrid(columns: 2, gap: 16) {
            Field("Full name", required: true) { Input(value: "Ines Duarte") }
            Field("Email", required: true) { Input(value: "ines@example.com") }
            Field("Street and number", required: true) { Input(value: "14 Quayside Lane") }
            Field("Town", required: true) { Input(value: "Porthaven") }
          }
        }
        RadioCardGroup("Delivery method") {
          RadioCard("Standard", description: "3 to 5 working days", icon: "truck", addon: "Free", checked: true)
          RadioCard("Express", description: "Tomorrow before noon", icon: "zap", addon: "€9")
          RadioCard("Collect", description: "From the workshop", icon: "store", addon: "Free")
        }
        Checkbox("Bill to the same address", checked: true)
        HStack(gap: 12) {
          Button("Back to basket", variant: .ghost, icon: "arrow-left")
          Spacer()
          Button("Continue to payment", trailingIcon: "arrow-right", size: "lg")
        }
      }
      .frame(maxWidth: .infinity)
      Card("Order summary", description: "Three pieces, wrapped by hand") {
        HStack(gap: 12) {
          Avatar("Tide mug", icon: "package", shape: .rounded, size: "lg")
          Stack(gap: 0) {
            Text("Tide mug", textStyle: "label")
            Text("Sea green · 2", textStyle: "sm", color: "fg.muted")
          }
          Spacer()
          Text("€44", textStyle: "label")
        }
        HStack(gap: 12) {
          Avatar("Dune bowl", icon: "package", shape: .rounded, size: "lg")
          Stack(gap: 0) {
            Text("Dune bowl", textStyle: "label")
            Text("Sand, large · 1", textStyle: "sm", color: "fg.muted")
          }
          Spacer()
          Text("€38", textStyle: "label")
        }
        HStack(gap: 8) {
          Input(placeholder: "Gift card or code", size: "sm")
          Button("Apply", variant: .outline, size: "sm")
        }
        Separator()
        HStack { Text("Subtotal", textStyle: "sm", color: "fg.muted"); Spacer(); Text("€82", textStyle: "sm") }
        HStack { Text("Delivery", textStyle: "sm", color: "fg.muted"); Spacer(); Text("Free", textStyle: "sm") }
        Separator()
        HStack { Text("Total", fontWeight: .semibold); Spacer(); Text("€82", fontWeight: .semibold) }
        Text("Includes €15.33 VAT at 23 %", textStyle: "xs", color: "fg.muted")
        Alert("Free returns for 30 days", status: .info, size: "sm")
      }
      .frame(width: 380)
    }
  }
}
```

The gallery also shows `chakra-settings`, a workspace's settings with `Tabs`, fields, switches and an `ActionBar` for
the unsaved changes.
