# Fluent UI React

The **fluent-web** pack imitates Microsoft's **Fluent UI React v9**, the web form of Fluent 2, as Microsoft Teams apps,
Office add-ins and Microsoft 365 pages show it: 32-point controls with 4-point corners, a field whose bottom stroke turns
into a brand underline when it has the focus, a selected tab marked by a brand bar below it, and the grey shell around a
white content pane. It differs from the `fluent` pack, which imitates WinUI 3 on Windows. Its colours, radii, shadows
and type ramp are Fluent UI's web light and web dark themes, taken from `@fluentui/tokens`; `.theme(.teams)` on the
screen switches to the Teams themes and their purple brand ramp. Its icons are **Fluent System Icons**, copied
unchanged from `@fluentui/svg-icons` under the MIT licence (the licence text is beside them in the package); the Teams,
Word, Excel and PowerPoint marks are drawn for this pack. Text asks for Segoe UI, which is not bundled, then for the
system font. [Select it](../tour.md#choosing-a-pack) with

```swift
import FluentWeb      // or: import FluentUIReact, import FluentReactComponents
```

Elements carry Fluent UI React's component names: `FluentProvider`, `Button` (`appearance: .primary | .outline |
.subtle | .transparent`, `size: .small | .medium | .large`), `CompoundButton`, `SplitButton`, `MenuButton`,
`ToggleButton`, `Toolbar` with `ToolbarButton`, `Input`, `SearchBox`, `Textarea`, `Field`, `Combobox`, `Dropdown`,
`Option`, `Checkbox`, `RadioGroup` with `Radio`, `Switch`, `Slider`, `SpinButton`, `DatePicker`, `TagPicker`, `Tag`,
`InteractionTag`, `Avatar`, `AvatarGroup`, `Persona`, `PresenceBadge`, `Badge`, `CounterBadge`, `Card` with
`CardHeader` and `CardFooter`, `DataGrid`, `Table`, `List`, `Tree`, `Accordion`, `TabList` with `Tab`, `Nav`,
`NavDrawer`, `Drawer`, `Breadcrumb`, `Dialog`, `Popover`, `TeachingPopover`, `Menu`, `MessageBar`, `Toast`,
`Tooltip`, `ProgressBar`, `Spinner`, `Skeleton`, `Divider`, `Link`, `Rating`, `Carousel` and the typography presets
(`Title1`, `Subtitle1`, `Body1`, `Caption1` and the rest); for the hosts, `TeamsShell` with `RailItem`,
`ChannelHeader`, `OfficeShell` and `TaskPane`.

## Teams tab

A project tab in a Teams channel. `TeamsShell` draws the title bar with its search and the app bar (`rail:`, of
`RailItem`s); `ChannelHeader` takes the team's name for its avatar and holds the channel's `TabList`. A `Persona` in
the `DataGrid` shows its `presence:` (`.available`, `.busy`, `.doNotDisturb`, `.away`, `.outOfOffice`, `.offline`).

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Crossing tracker"
import FluentWeb

// Microsoft Teams: a project tab in a channel. The title bar and the app bar (Teams selected), the team's channels, the
// channel's header with its tabs, and the tab's app: a toolbar, a message bar and a data grid of crossings whose captains
// show their presence.
TeamsShell(search: "Search", avatar: "Ana Lima", rail: {
  RailItem("Activity", icon: "alert", badge: 3)
  RailItem("Chat", icon: "chat", badge: 1)
  RailItem("Teams", icon: "people_team_filled", selected: true)
  RailItem("Calendar", icon: "calendar")
  RailItem("Calls", icon: "call")
  RailItem("OneDrive", icon: "cloud")
  RailItem("Apps", icon: "apps")
}) {
  HStack(alignment: .stretch, spacing: 0) {
    VStack(alignment: .stretch, spacing: 4) {
      HStack {
        Subtitle1("Teams")
        Spacer()
        ToolbarButton("Filter", icon: "filter")
        ToolbarButton("More", icon: "more_horizontal")
      }
      Tree {
        TreeItem("Harbour Ops", expanded: true) {
          TreeItem("General")
          TreeItem("Crossings", selected: true)
          TreeItem("Pier maintenance")
        }
        TreeItem("Ticket office", expanded: true) {
          TreeItem("General")
          TreeItem("Fares")
        }
        TreeItem("Crew rota")
      }
      Spacer()
    }
    .padding(12)
    .frame(width: 260)
    VStack(alignment: .stretch, spacing: 0) {
      ChannelHeader("Crossings", team: "Harbour Ops", actions: {
        Button("Meet", icon: "video", appearance: .outline, size: .small)
        ToolbarButton("Channel info", icon: "info")
        ToolbarButton("More", icon: "more_horizontal")
      }) {
        TabList(selectedValue: "Crossing tracker") {
          Tab("Posts")
          Tab("Files")
          Tab("Crossing tracker")
        }
        ToolbarButton("Add a tab", icon: "add")
      }
      VStack(alignment: .stretch, spacing: 12) {
        Toolbar {
          Button("New crossing", icon: "add", appearance: .primary)
          ToolbarButton("Export", icon: "arrow_export", iconOnly: false)
          ToolbarButton("Filter", icon: "filter")
          Spacer()
          SearchBox(placeholder: "Search crossings").frame(width: 220)
        }
        MessageBar("Two crossings leave late this morning", message: "The 08:15 and the 09:30 wait for the tide.", intent: .warning, actions: { Button("Notify passengers") })
        DataGrid(columns: ["Crossing", "Vessel", "Captain", "Departs", "Status"], selectionMode: .multiselect, selectedRows: [1], sortColumn: "Departs") {
          TableRow { Text("Ilha Verde"); Text("Tern"); Persona("Ana Lima", presence: .available); Text("07:40"); Badge("On time", appearance: .tint, color: .success) }
          TableRow { Text("Cais Novo"); Text("Gannet"); Persona("Ben Okafor", presence: .busy); Text("08:15"); Badge("Delayed", appearance: .tint, color: .warning) }
          TableRow { Text("Ponta Sul"); Text("Puffin"); Persona("Chen Wu", presence: .away); Text("09:30"); Badge("Delayed", appearance: .tint, color: .warning) }
          TableRow { Text("Ilha Verde"); Text("Tern"); Persona("Dana Park", presence: .doNotDisturb); Text("10:15"); Badge("Boarding", appearance: .tint, color: .brand) }
          TableRow { Text("Farol"); Text("Shearwater"); Persona("Eli Costa", presence: .offline); Text("11:00"); Badge("Cancelled", appearance: .tint, color: .danger) }
          TableRow { Text("Cais Novo"); Text("Gannet"); Persona("Ana Lima", presence: .available); Text("11:45"); Badge("On time", appearance: .tint, color: .success) }
        }
      }
      .padding(20)
      Spacer()
    }
    .frame(maxWidth: .infinity)
    .background(.surface)
  }
}
.theme(.teams)
```

Microsoft, Fluent, Microsoft Teams, Microsoft 365, Office, Word, Excel, PowerPoint and their logos are trademarks of the
Microsoft group of companies. mockitdown is not affiliated with or endorsed by Microsoft.
