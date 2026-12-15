# Mantine

The **mantine** pack imitates **Mantine 9** for React in its default theme: 36-point controls with 8-point corners, blue
as the primary colour, light tinted buttons and badges, and its own application shell. Palettes, radii, shadows and
text sizes are the theme's own, light and dark, taken from `@mantine/core` 9. Its icons are **Tabler Icons**, which
Mantine's documentation uses, copied unchanged from `@tabler/icons` under the MIT licence (the licence text is beside
them in the package). Text uses the system font. [Select it](../tour.md#choosing-a-pack) with

```swift
import Mantine      // or: import MantineCore, import MantineReact
```

Elements carry Mantine's component names, a compound part without its dot (`AppShell.Navbar` is `AppShellNavbar`):
`AppShell`, `Burger`, `NavLink`, `Button`, `ActionIcon`, `CloseButton`, `CopyButton`, `TextInput`, `PasswordInput`,
`NumberInput`, `Textarea`, `JsonInput`, `Select`, `MultiSelect`, `Autocomplete`, `TagsInput`, `PillsInput`, `ColorInput`,
`FileInput`, `PinInput`, `DatePickerInput`, `Calendar`, `Checkbox`, `Radio`, `Switch`, `Slider`, `RangeSlider`,
`SegmentedControl`, `Rating`, `Chip`, `Fieldset`, `Card`, `Paper`, `Table`, `List`, `Timeline`, `Tabs`, `Accordion`,
`Breadcrumbs`, `Pagination`, `Stepper`, `Tree`, `Menu`, `Modal`, `Drawer`, `Dialog`, `Popover`, `HoverCard`, `Tooltip`,
`Notification`, `Alert`, `Spotlight`, `LoadingOverlay`, `Loader`, `Progress`, `RingProgress`, `SemiCircleProgress`,
`Skeleton`, `Badge`, `Pill`, `Indicator`, `Avatar`, `ThemeIcon`, `Kbd`, `Code`, `Blockquote`, `Mark`, `Title`, `Text`,
`Anchor`, `Divider`, `Stack`, `Group`, `SimpleGrid`, `Grid`, `Container` and more: the [reference](../reference/mantine.md)
lists them all.

## Colour, variant, radius and size

`color:`, or `.color(_:)`, recolours a component in one of Mantine's fourteen palettes: `.dark`, `.gray`, `.red`, `.pink`,
`.grape`, `.violet`, `.indigo`, `.blue` (the default), `.cyan`, `.teal`, `.green`, `.lime`, `.yellow` and `.orange`.
`variant:` takes the kit's values, `radius:` (or `.radius(_:)`) and `size:` run from `"xs"` to `"xl"`.

```mockitdown source="true" appearance="both" device="fit" title="Colours, variants, radii and sizes"
import Mantine

Stack(gap: 16) {
  Group(gap: 12) {
    Button("Filled", color: .grape)
    Button("Light", variant: .light, color: .grape)
    Button("Outline", variant: .outline, color: .grape)
    Button("Subtle", variant: .subtle, color: .grape)
    Button("Default", variant: .default)
    Button("Gradient", variant: .gradient)
  }
  Group(gap: 12) {
    Button("Book", size: "xs", radius: "xs")
    Button("Book", size: "sm", radius: "sm", color: .violet)
    Button("Book", size: "md", radius: "md", color: .indigo)
    Button("Book", size: "lg", radius: "lg", color: .dark)
    Button("Book", size: "xl", radius: "xl", color: .red)
  }
}
```

## App shell

An analytics application: `AppShell` sets its header across the top and its navbar beside the page, as Mantine does. The
navbar holds `NavLink`s, one open over its children; the page shows four `Stat`s, the quarter's goals as `RingProgress`
and a striped `Table` with a `Progress` and a `Badge` in every row.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Meridian"
import Mantine

AppShell {
  AppShellHeader {
    Burger(size: "sm")
    Group(gap: 8) {
      ThemeIcon("sailboat", size: "md", variant: .gradient)
      Title("Meridian", order: 4)
    }
    Spacer()
    TextInput(placeholder: "Search reports", leftSection: "search", size: "xs").frame(width: 220)
    ActionIcon("bell", variant: .default, size: "lg")
    Avatar("Ana Lima", color: .cyan, size: "md")
  }
  AppShellNavbar(footer: {
    NavLink("Help", icon: "lifebuoy")
    NavLink("Sign out", icon: "logout")
  }) {
    NavLink("Dashboard", icon: "gauge")
    NavLink("Analytics", icon: "presentation-analytics", expanded: true) {
      NavLink("Audience", selected: true)
      NavLink("Acquisition")
      NavLink("Retention")
    }
    NavLink("Reports", icon: "report-analytics", badge: 3)
    NavLink("Campaigns", icon: "speakerphone", expanded: false) {
      NavLink("Newsletters")
    }
    NavLink("Releases", icon: "calendar-stats")
    NavLink("Settings", icon: "settings")
  }
  AppShellMain {
    Group {
      Stack(gap: 0) {
        Title("Audience", order: 2)
        Text("Visits to the harbour guide, 9 to 15 December", size: "sm", c: "dimmed")
      }
      Spacer()
      SegmentedControl(["Day", "Week", "Month"], value: "Week")
      Button("Export", leftSection: "download", variant: .default)
    }
    SimpleGrid(cols: 4) {
      Stat("Visitors", "18,204", change: "12%", caption: "since last week", icon: "users")
      Stat("Sessions", "31,960", change: "8%", caption: "since last week", icon: "activity")
      Stat("Bounce rate", "34%", change: "3%", positive: false, caption: "since last week", icon: "trending-down")
      Stat("Time on page", "2:41", change: "5%", caption: "since last week", icon: "clock")
    }
    HStack(alignment: .top, spacing: 16) {
      Card("Goals", subtitle: "Reached this quarter", withBorder: true) {
        Group(gap: 8) {
          RingProgress(value: 72, showValue: true, color: .teal).frame(width: 96)
          Stack(gap: 2) {
            Text("Newsletter sign-ups", size: "sm", fw: 600)
            Text("2,160 of 3,000", size: "xs", c: "dimmed")
          }
        }
        Group(gap: 8) {
          RingProgress(value: 45, showValue: true, color: .grape).frame(width: 96)
          Stack(gap: 2) {
            Text("Berths booked", size: "sm", fw: 600)
            Text("540 of 1,200", size: "xs", c: "dimmed")
          }
        }
        Group(gap: 8) {
          RingProgress(value: 88, showValue: true).frame(width: 96)
          Stack(gap: 2) {
            Text("Guides downloaded", size: "sm", fw: 600)
            Text("8,800 of 10,000", size: "xs", c: "dimmed")
          }
        }
      }
      .frame(width: 280)
      Card("Top pages", subtitle: "By visitors", withBorder: true) {
        Table(columns: ["Page", "Visitors", "Trend", "Source", "Status"], striped: true) {
          TableRow { Text("Tide tables", size: "sm", fw: 600); Text("6,120", size: "sm"); Progress(value: 82, size: "sm"); Text("Search", size: "sm"); Badge("Growing", color: .teal, variant: .light) }
          TableRow { Text("Berth prices", size: "sm", fw: 600); Text("3,874", size: "sm"); Progress(value: 64, size: "sm"); Text("Direct", size: "sm"); Badge("Steady", color: .blue, variant: .light) }
          TableRow { Text("Race calendar", size: "sm", fw: 600); Text("2,951", size: "sm"); Progress(value: 48, size: "sm"); Text("Newsletter", size: "sm"); Badge("Growing", color: .teal, variant: .light) }
          TableRow { Text("Harbour map", size: "sm", fw: 600); Text("2,240", size: "sm"); Progress(value: 37, size: "sm"); Text("Search", size: "sm"); Badge("Falling", color: .red, variant: .light) }
          TableRow { Text("Sailing school", size: "sm", fw: 600); Text("1,498", size: "sm"); Progress(value: 24, size: "sm"); Text("Social", size: "sm"); Badge("New", color: .grape, variant: .light) }
          TableRow { Text("Weather notes", size: "sm", fw: 600); Text("1,106", size: "sm"); Progress(value: 18, size: "sm"); Text("Direct", size: "sm"); Badge("Steady", color: .blue, variant: .light) }
        }
      }
      .frame(maxWidth: .infinity)
    }
  }
}
```

## Command palette

The same application with its `Spotlight` open: a `SpotlightSearch`, the pages and actions it found as
`SpotlightAction`s under their `SpotlightGroup`s, the chosen one filled, and a `SpotlightFooter` with the keys. It is
written inside the `AppShell`; the page behind it is veiled.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Meridian"
import Mantine

AppShell {
  AppShellHeader {
    Burger(size: "sm")
    Group(gap: 8) {
      ThemeIcon("sailboat", size: "md", variant: .gradient)
      Title("Meridian", order: 4)
    }
    Spacer()
    TextInput(placeholder: "Search reports", leftSection: "search", size: "xs").frame(width: 220)
    ActionIcon("bell", variant: .default, size: "lg")
    Avatar("Ana Lima", color: .cyan, size: "md")
  }
  AppShellNavbar(footer: {
    NavLink("Help", icon: "lifebuoy")
    NavLink("Sign out", icon: "logout")
  }) {
    NavLink("Dashboard", icon: "gauge")
    NavLink("Analytics", icon: "presentation-analytics", expanded: true) {
      NavLink("Audience", selected: true)
      NavLink("Acquisition")
      NavLink("Retention")
    }
    NavLink("Reports", icon: "report-analytics", badge: 3)
    NavLink("Campaigns", icon: "speakerphone", expanded: false) {
      NavLink("Newsletters")
    }
    NavLink("Releases", icon: "calendar-stats")
    NavLink("Settings", icon: "settings")
  }
  AppShellMain {
    Group {
      Stack(gap: 0) {
        Title("Audience", order: 2)
        Text("Visits to the harbour guide, 9 to 15 December", size: "sm", c: "dimmed")
      }
      Spacer()
      SegmentedControl(["Day", "Week", "Month"], value: "Week")
      Button("Export", leftSection: "download", variant: .default)
    }
    SimpleGrid(cols: 4) {
      Stat("Visitors", "18,204", change: "12%", caption: "since last week", icon: "users")
      Stat("Sessions", "31,960", change: "8%", caption: "since last week", icon: "activity")
      Stat("Bounce rate", "34%", change: "3%", positive: false, caption: "since last week", icon: "trending-down")
      Stat("Time on page", "2:41", change: "5%", caption: "since last week", icon: "clock")
    }
    HStack(alignment: .top, spacing: 16) {
      Card("Goals", subtitle: "Reached this quarter", withBorder: true) {
        Group(gap: 8) {
          RingProgress(value: 72, showValue: true, color: .teal).frame(width: 96)
          Stack(gap: 2) {
            Text("Newsletter sign-ups", size: "sm", fw: 600)
            Text("2,160 of 3,000", size: "xs", c: "dimmed")
          }
        }
        Group(gap: 8) {
          RingProgress(value: 45, showValue: true, color: .grape).frame(width: 96)
          Stack(gap: 2) {
            Text("Berths booked", size: "sm", fw: 600)
            Text("540 of 1,200", size: "xs", c: "dimmed")
          }
        }
        Group(gap: 8) {
          RingProgress(value: 88, showValue: true).frame(width: 96)
          Stack(gap: 2) {
            Text("Guides downloaded", size: "sm", fw: 600)
            Text("8,800 of 10,000", size: "xs", c: "dimmed")
          }
        }
      }
      .frame(width: 280)
      Card("Top pages", subtitle: "By visitors", withBorder: true) {
        Table(columns: ["Page", "Visitors", "Trend", "Source", "Status"], striped: true) {
          TableRow { Text("Tide tables", size: "sm", fw: 600); Text("6,120", size: "sm"); Progress(value: 82, size: "sm"); Text("Search", size: "sm"); Badge("Growing", color: .teal, variant: .light) }
          TableRow { Text("Berth prices", size: "sm", fw: 600); Text("3,874", size: "sm"); Progress(value: 64, size: "sm"); Text("Direct", size: "sm"); Badge("Steady", color: .blue, variant: .light) }
          TableRow { Text("Race calendar", size: "sm", fw: 600); Text("2,951", size: "sm"); Progress(value: 48, size: "sm"); Text("Newsletter", size: "sm"); Badge("Growing", color: .teal, variant: .light) }
          TableRow { Text("Harbour map", size: "sm", fw: 600); Text("2,240", size: "sm"); Progress(value: 37, size: "sm"); Text("Search", size: "sm"); Badge("Falling", color: .red, variant: .light) }
          TableRow { Text("Sailing school", size: "sm", fw: 600); Text("1,498", size: "sm"); Progress(value: 24, size: "sm"); Text("Social", size: "sm"); Badge("New", color: .grape, variant: .light) }
          TableRow { Text("Weather notes", size: "sm", fw: 600); Text("1,106", size: "sm"); Progress(value: 18, size: "sm"); Text("Direct", size: "sm"); Badge("Steady", color: .blue, variant: .light) }
        }
      }
      .frame(maxWidth: .infinity)
    }
  }
  Spotlight {
    SpotlightSearch("Search pages, reports and actions", value: "re")
    SpotlightGroup("Pages") {
      SpotlightAction("Reports", description: "Everything measured, by month", icon: "report-analytics", selected: true)
      SpotlightAction("Retention", description: "Who comes back, and how often", icon: "activity")
      SpotlightAction("Releases", description: "What changed in the guide, and when", icon: "calendar-stats")
    }
    SpotlightGroup("Actions") {
      SpotlightAction("Create a report", description: "From the figures on this page", icon: "plus") { Kbd(["⌘", "N"], size: "xs") }
      SpotlightAction("Resume the newsletter", description: "Paused since 2 December", icon: "player-play") { Kbd(["⌘", "R"], size: "xs") }
    }
    SpotlightFooter {
      Group(gap: 6) { Kbd("↑", size: "xs"); Kbd("↓", size: "xs"); Text("to move", size: "xs", c: "dimmed") }
      Group(gap: 6) { Kbd("↵", size: "xs"); Text("to open", size: "xs", c: "dimmed") }
      Spacer()
      Text("5 of 48 results", size: "xs", c: "dimmed")
    }
  }
}
```
