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

## Office add-in

A task pane add-in beside a Word document. `OfficeShell` draws the title bar in the application's colour with its mark
(`app: .word`, `.excel` or `.powerpoint`) and the document's name, the `ribbon:` below it, and its content on the grey
canvas: a `Page` is the document's sheet, a `TaskPane` beside it the add-in, from the ribbon to the window's foot.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Crossing tracker add-in"
import FluentWeb

// An Office add-in: Word for the web with a task pane add-in beside the document. The title bar in Word's colour with
// its mark, the ribbon (its tabs and the Home tab's commands, the add-in's own button at the end), the page on its
// canvas, and the add-in's pane: a route and a date to pick, options, the crossings found and the command that inserts
// them into the document.
OfficeShell("Winter timetable 2026.docx", app: .word, ribbon: {
  TabList(selectedValue: "Home") {
    Tab("File")
    Tab("Home")
    Tab("Insert")
    Tab("Layout")
    Tab("References")
    Tab("Review")
    Tab("View")
  }
  Toolbar {
    ToolbarButton("Undo", icon: "arrow_undo")
    ToolbarButton("Paste", icon: "clipboard_paste")
    ToolbarDivider()
    Dropdown(value: "Aptos").frame(width: 120)
    SpinButton(value: 11).frame(width: 72)
    ToolbarDivider()
    ToolbarToggleButton("Bold", icon: "text_bold", checked: true)
    ToolbarButton("Italic", icon: "text_italic")
    ToolbarButton("Underline", icon: "text_underline")
    ToolbarDivider()
    ToolbarButton("Bullets", icon: "text_bullet_list_ltr")
    ToolbarButton("Align left", icon: "text_align_left")
    ToolbarButton("Centre", icon: "text_align_center")
    Spacer()
    ToolbarButton("Crossings", icon: "vehicle_ship", iconOnly: false)
  }
}) {
  Page {
    Title2("Winter timetable 2026")
    Body1("From 1 December to 28 February the Harbour Ferries sail the three island routes every day, the first boat at 06:30 and the last at 21:15. Crossings may wait for the tide; the boards at the piers show the times on the day.")
    Subtitle1("Ilha Verde, Saturday 19 December")
    Table(columns: ["Departs", "Vessel", "Pier", "Arrives"], rows: [["07:40", "Tern", "2", "08:15"], ["09:30", "Puffin", "3", "10:05"], ["11:45", "Gannet", "2", "12:20"]])
    Body1("Tickets are sold at the pier and on board; a season ticket covers every route.")
  }
  TaskPane("Crossing tracker", icon: "vehicle_ship") {
    Body1("Insert a route's crossings into the document as a table.")
    Dropdown("Route", value: "Ilha Verde") { Option("Ilha Verde"); Option("Ponta Sul"); Option("Farol") }
    DatePicker("Sailing date", value: "2026-12-19")
    RadioGroup("Show", value: "Departures") { Radio("Departures"); Radio("Departures and arrivals") }
    Checkbox("Include the vessel", checked: true)
    Checkbox("Include cancelled crossings")
    MessageBar("Table inserted", message: "3 crossings on Ilha Verde.", intent: .success)
    HStack {
      Button("Insert table", icon: "table", appearance: .primary)
      Button("Refresh", icon: "arrow_clockwise")
    }
    Spacer()
    Caption1("Harbour Ferries · signed in as Ana Lima")
  }
}
```

The gallery also shows `fluent-web-admin`, an administration centre with a navigation drawer, a command toolbar, message
bars and a data grid of users.

Microsoft, Fluent, Microsoft Teams, Microsoft 365, Office, Word, Excel, PowerPoint and their logos are trademarks of the
Microsoft group of companies. mockitdown is not affiliated with or endorsed by Microsoft.
