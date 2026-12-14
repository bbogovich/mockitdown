# Atlassian

The **atlassian** pack imitates the **Atlassian Design System** (ADS) in its current visual refresh, as Jira and
Confluence Cloud show it: the top navigation with the product's logo and a central search, the white side navigation with
its selected item in blue, rounded outlined buttons, uppercase board columns on the sunken grey surface. Its colours
and shadows are the pack's own, computed from a few base hues to come close to the refresh's look in light and in dark;
they are not Atlassian's values. Its icons and logos are drawn for this pack: nothing is copied from ADS. Text asks for Atlassian Sans, which is not bundled, then for the system font.
[Select it](../tour.md#choosing-a-pack) with

```swift
import Atlassian      // or: import Atlaskit
```

Elements carry ADS's component names: `TopNavigation` with `EndItem`, `PageLayout`, `SideNavigation` with
`NavigationSection` / `NavigationItem`, `Main`, `PageHeader`, `Breadcrumbs`, `Button` (`variant: "default" | "primary" |
"subtle" | "warning" | "danger" | "discovery"`), `IconButton`, `SplitButton`, `ButtonGroup`, `Textfield`, `SearchField`,
`TextArea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `DatePicker`, `Avatar`, `AvatarGroup`, `Lozenge`, `Badge`, `Tag`,
`Banner`, `SectionMessage`, `Flag`, `InlineMessage`, `Modal`, `Popup`, `DropdownMenu`, `Tabs`, `DynamicTable`,
`ProgressBar`, `Spinner`, `Tooltip` and `EmptyState`; Jira's `Board`, `BoardColumn` and `IssueCard`; Confluence's
`PageTree` and `PageTreeItem`.

## Scrum board

A sprint's work items in Jira. An `IssueCard` takes the work item's `type:` (`"story"`, `"task"`, `"bug"`, `"epic"` or
`"subtask"`), its `key:`, `labels:`, `points:`, `priority:` (`"highest"` to `"lowest"`) and `assignee:`.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Ferry board"
import Atlassian

// Jira: a Scrum board. The top navigation, the project's side navigation with the board selected, the board's header
// with its tabs, sprint, filters and the team's avatars, and the sprint's work items in four columns.
VStack(alignment: .stretch, spacing: 0) {
  TopNavigation("Jira", product: "jira", search: "Search", notifications: 3, avatar: "Ana Lima") {
    Button("Create", variant: "primary", icon: "add")
    EndItem("help")
    EndItem("settings")
  }
  PageLayout {
    SideNavigation(width: 264) {
      NavigationItem("For you", icon: "person.circle")
      NavigationItem("Recent", icon: "clock", variant: "flyout")
      NavigationItem("Starred", icon: "star", variant: "flyout")
      NavigationItem("Plans", icon: "timeline", variant: "flyout")
      NavigationSection("Projects") {
        NavigationItem("Harbour app", icon: "space.blue", expanded: true) {
          NavigationItem("Ferry board", icon: "board", selected: true)
          NavigationItem("Pier screens", icon: "board")
          NavigationItem("Releases", icon: "releases")
        }
        NavigationItem("Ticket office", icon: "space.orange")
        NavigationItem("Crew rota", icon: "space.green")
      }
      NavigationItem("Filters", icon: "filter", variant: "flyout")
      NavigationItem("Dashboards", icon: "reports", variant: "flyout")
      NavigationItem("Teams", icon: "teams", variant: "external")
    }
    Main {
      PageHeader("Ferry board", breadcrumbs: { Breadcrumbs(["Projects", "Harbour app"]) }, actions: {
        IconButton("share", variant: "subtle")
        IconButton("more", variant: "subtle")
      })
      Tabs(selection: "Board") {
        Tab("Summary", icon: "globe")
        Tab("Timeline", icon: "timeline")
        Tab("Backlog", icon: "backlog")
        Tab("Board", icon: "board")
        Tab("Calendar", icon: "calendar")
        Tab("Reports", icon: "reports")
      }
      HStack(spacing: 8) {
        SearchField("Search board").frame(width: 180)
        AvatarGroup {
          Avatar("Ana Lima")
          Avatar("Ben Okafor")
          Avatar("Chen Wu")
          Avatar("Dana Park")
        }
        Button("Epic", dropdown: true)
        Button("Type", dropdown: true)
        Spacer()
        Text("Sprint 14").font(.headline)
        Lozenge("4 days left", variant: "inprogress")
        Button("Complete sprint")
      }
      Board {
        BoardColumn("To do", count: 3) {
          IssueCard("Show the next three departures on the pier screens", type: "story", key: "HARB-118", labels: ["timetable"], priority: "high", points: 5, assignee: "Ana Lima")
          IssueCard("Translate the boarding notices", type: "task", key: "HARB-121", priority: "low", points: 2, assignee: "Dana Park")
          IssueCard("Add a spinner while tickets load", type: "subtask", key: "HARB-124", priority: "lowest", points: 1, assignee: "Chen Wu")
        }
        BoardColumn("In progress", count: 3) {
          IssueCard("Timetable is empty on Sundays", type: "bug", key: "HARB-112", labels: ["timetable", "urgent"], priority: "highest", points: 3, assignee: "Ben Okafor")
          IssueCard("Pay for a return ticket in one step", type: "story", key: "HARB-109", labels: ["checkout"], priority: "medium", points: 8, assignee: "Chen Wu")
          IssueCard("Offline tickets", type: "epic", key: "HARB-90", priority: "medium", assignee: "Ana Lima")
        }
        BoardColumn("In review", count: 2) {
          IssueCard("Remember the last pier a passenger used", type: "story", key: "HARB-104", priority: "medium", points: 3, assignee: "Dana Park")
          IssueCard("Wrong fare for bicycles", type: "bug", key: "HARB-110", labels: ["checkout"], priority: "high", points: 2, assignee: "Ben Okafor")
        }
        BoardColumn("Done", count: 2) {
          IssueCard("Move ticket emails to the new template", type: "task", key: "HARB-97", priority: "low", points: 2, assignee: "Ana Lima")
          IssueCard("Show delays in the departures list", type: "story", key: "HARB-95", labels: ["timetable"], priority: "high", points: 5, assignee: "Chen Wu")
        }
      }
    }
  }
}
```

## Confluence page

A page of a space. The `PageTree` in the side navigation shows where the page is; `DynamicTable` with
`variant: "bordered"` is the ruled table of a page. A `Comment` takes its `author:` and `time:`, then its actions as a
`ButtonGroup` of `"subtle-link"` buttons; a `Comment` inside another is a reply. The gallery also has a Jira work item
with its details panel (`atlassian-issue`).

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Winter timetable"
import Atlassian

// Confluence: a page of a space. The top navigation, the space's side navigation with its page tree, the breadcrumbs
// and the page's actions, then the page: title, byline, headings, an info panel, a table and the comments.
VStack(alignment: .stretch, spacing: 0) {
  TopNavigation("Confluence", product: "confluence", search: "Search", notifications: 2, avatar: "Ben Okafor") {
    Button("Create", variant: "primary", icon: "add")
    EndItem("help")
    EndItem("settings")
  }
  PageLayout {
    SideNavigation(width: 296) {
      NavigationItem("For you", icon: "person.circle")
      NavigationItem("Recent", icon: "clock", variant: "flyout")
      NavigationItem("Starred", icon: "star", variant: "flyout")
      NavigationItem("Spaces", icon: "globe", variant: "flyout")
      NavigationItem("Apps", icon: "apps")
      VStack(alignment: .stretch) { Divider() }.padding(.vertical, 8)
      NavigationItem("Harbour handbook", icon: "space.teal")
      NavigationItem("Shortcuts", icon: "link")
      NavigationItem("Content", icon: "copy")
      SearchField("Search by title").padding(8)
      PageTree {
        PageTreeItem("Welcome aboard")
        PageTreeItem("Piers and berths", hasChildren: true, expanded: false)
        PageTreeItem("Timetables") {
          PageTreeItem("Summer timetable")
          PageTreeItem("Winter timetable", selected: true)
          PageTreeItem("Public holidays")
        }
        PageTreeItem("Meeting notes", hasChildren: true, expanded: false)
        PageTreeItem("Team rituals", hasChildren: true, expanded: false)
        PageTreeItem("Lost property")
      }
    }
    Main {
      HStack(spacing: 8) {
        Breadcrumbs(["Harbour handbook", "Timetables"])
        Spacer()
        Text("Updated 2h ago").font("body-small").foregroundStyle(.secondary)
        Button("Edit", variant: "subtle", icon: "edit")
        SplitButton {
          Button("Share", icon: "lock.open")
          IconButton("link")
        }
        IconButton("star", variant: "subtle")
        IconButton("more", variant: "subtle")
      }
      VStack(alignment: .center) {
        VStack(alignment: .stretch, spacing: 12) {
          Text("Winter timetable").font("heading-xlarge")
          HStack(spacing: 8) {
            Avatar("Ana Lima", size: "small")
            Text("By Ana Lima")
            Lozenge("Approved", variant: "success")
            Label("3 min", systemImage: "book").foregroundStyle(.secondary)
            Label("41 people viewed", systemImage: "chart.line").foregroundStyle(.secondary)
          }
          VStack(alignment: .stretch, spacing: 4) {
            Text("What changes").font("heading-medium")
            Text("From 4 January the last boats leave earlier, and the first boat from the Old Pier leaves at 07:00.")
          }
          SectionMessage(message: "The pier screens switch by themselves at midnight. Nobody needs to restart them.")
          VStack(alignment: .stretch, spacing: 4) {
            Text("Departures").font("heading-medium")
            DynamicTable(columns: ["Pier", "First boat", "Last boat", "Every", "Status"], variant: "bordered") {
              TableRow { Text("Old Pier"); Text("07:00"); Text("21:30"); Text("20 min"); Lozenge("Confirmed", variant: "success") }
              TableRow { Text("North Quay"); Text("06:45"); Text("20:45"); Text("30 min"); Lozenge("Confirmed", variant: "success") }
              TableRow { Text("Lighthouse"); Text("08:15"); Text("18:15"); Text("60 min"); Lozenge("In review", variant: "inprogress") }
            }
          }
          Text("Comments").font("heading-small")
          Comment("Can we keep the 22:00 boat on Fridays? The theatre crowd fills it every week.", author: "Chen Wu", time: "Yesterday at 16:20") {
            ButtonGroup { Button("Reply", variant: "subtle-link"); Button("Like", variant: "subtle-link") }
            Comment("Good point. I have asked the crew rota.", author: "Ana Lima", time: "Yesterday at 17:05") {
              ButtonGroup { Button("Reply", variant: "subtle-link"); Button("Edit", variant: "subtle-link"); Button("Like", variant: "subtle-link") }
            }
          }
          HStack(spacing: 8) {
            Avatar("Ben Okafor")
            Textfield(placeholder: "Add a comment").frame(maxWidth: .infinity)
          }
        }
        .frame(width: 760)
      }
    }
  }
}
```

## Statuses and messages

```mockitdown source="true" appearance="both" title="Statuses and messages"
import Atlassian

VStack(alignment: .stretch, spacing: 16) {
  HStack(spacing: 8) {
    Lozenge("To do")
    Lozenge("In progress", variant: "inprogress")
    Lozenge("Done", variant: "success")
    Lozenge("Blocked", variant: "removed")
    Lozenge("New", variant: "new", emphasis: "bold")
    Lozenge("Moved", variant: "moved", emphasis: "bold")
    Tag("checkout", color: "green", removable: true)
    Badge(12, variant: "primary")
  }
  SectionMessage("Editing is restricted", message: "Only the space's admins can change this page.", actions: {
    Link("Request access")
    Link("About permissions")
  })
  SectionMessage("The release is out", message: "Version 2.4 is on every pier.", severity: "success", icon: "status.success")
}
```

## Trademarks

Atlassian, Jira, Confluence and their logos are trademarks of Atlassian Pty Ltd. mockitdown is not affiliated with
Atlassian.
