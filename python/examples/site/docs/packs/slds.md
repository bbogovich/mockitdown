# Salesforce Lightning

The **slds** pack imitates the **Salesforce Lightning Design System 2** (SLDS 2) with its **Cosmos** theme, as
Lightning Experience shows it: the global header with the Salesforce logo over the navigation bar, rounded white cards
on the light grey page, pill-shaped buttons and the electric blue of the brand. Its colours
and shadows are the pack's own, computed from a few base hues to come close to the theme's look in light and in dark;
they are not Salesforce's values. Text asks for Salesforce Sans, which is not bundled, then for the system
font. [Select it](../tour.md#choosing-a-pack) with

```swift
import SLDS      // or: import Lightning
```

Elements carry the names of the SLDS component blueprints: `GlobalHeader` with `HeaderAction`, `NavigationBar` with
`NavigationTab`, `AppLauncher` / `AppTile`, `PageBody`, `PageHeader` with `Highlights`, `Path`, `Card`, `RecordLayout` /
`RecordField`, `ExpandableSection`, `MediaObject`, `ListView` with `ListViewFilters`, `DataTable` with `RowActions`,
`Activity` / `ActivityItem`, `Tabs` and `ScopedTabs`, `VerticalNavigation`, `Tree`, `Button` (`variant: "neutral" |
"brand" | "outline-brand" | "destructive" | "text-destructive" | "success" | "stateful" | "base"`), `ButtonIcon`,
`ButtonGroup`, `ButtonMenu`, `Input`, `SearchInput`, `Textarea`, `Combobox`, `Checkbox`, `Radio`, `Toggle`,
`DatePicker`, `Badge`, `Pill`, `Avatar`, `StandardIcon`, `Modal`, `Toast`, `ScopedNotification`, `Spinner`,
`ProgressBar` and `Tooltip`.

## Record page

An opportunity in the Sales app: the page header with the record's highlights and actions, the sales path with two
stages complete, the details and related lists beside the activity timeline.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Opportunity"
import SLDS

// Lightning Experience: an opportunity's record page. The global header and the navigation bar, the record's page
// header with its highlights and actions, the sales path, the details beside the activity timeline, related lists.
VStack(alignment: .stretch, spacing: 0) {
  GlobalHeader(search: "Search…", notifications: 3, avatar: "Ana Lima") {
    HeaderAction("favorite")
    HeaderAction("add")
    HeaderAction("help")
    HeaderAction("setup")
  }
  NavigationBar("Sales") {
    NavigationTab("Home")
    NavigationTab("Opportunities", selected: true, menu: true)
    NavigationTab("Leads", menu: true)
    NavigationTab("Accounts", menu: true)
    NavigationTab("Contacts", menu: true)
    NavigationTab("Campaigns", menu: true)
    NavigationTab("Dashboards", menu: true)
    NavigationTab("Reports", menu: true)
  }
  PageBody {
    PageHeader("Tidewater Cafés: 40 espresso machines", object: "Opportunity", icon: "standard:opportunity", actions: {
      Button("Follow", icon: "add")
      ButtonGroup {
        Button("Edit")
        Button("New Case")
        Button("New Note")
        ButtonIcon("utility:down")
      }
    }) {
      Highlights {
        RecordField("Account Name", Link("Tidewater Cafés"))
        RecordField("Close Date", "12/18/2026")
        RecordField("Amount", "$84,000.00")
        RecordField("Opportunity Owner", Link("Ana Lima"))
      }
    }
    HStack(spacing: 24) {
      Path(["Qualification", "Needs Analysis", "Proposal", "Negotiation", "Closed"], current: 2)
      Button("Mark Stage as Complete", variant: "brand", icon: "check")
    }
    .frame(maxWidth: .infinity)
    HStack(alignment: .top, spacing: 12) {
      VStack(alignment: .stretch, spacing: 12) {
        Card("Details") {
          RecordLayout(columns: 2) {
            RecordField("Opportunity Name", "Tidewater Cafés: 40 espresso machines")
            RecordField("Stage", "Proposal")
            RecordField("Type", "New Business")
            RecordField("Probability (%)", "50%")
            RecordField("Primary Campaign", Link("Autumn Coffee Fair"))
            RecordField("Next Step", "Send the revised quote")
          }
        }
        HStack(alignment: .top, spacing: 12) {
          Card("Contact Roles (2)", icon: "standard:contact", footer: { Link("View All") }) {
            MediaObject("Ben Okafor", subtitle: "Decision Maker", icon: "standard:contact")
            MediaObject("Chen Wu", subtitle: "Technical Buyer", icon: "standard:contact")
          }
          Card("Products (2)", icon: "standard:product", footer: { Link("View All") }) {
            MediaObject("Espresso machine E40", subtitle: "Quantity: 40", icon: "standard:product")
            MediaObject("Service plan, 3 years", subtitle: "Quantity: 1", icon: "standard:product")
          }
        }
      }
      .frame(maxWidth: .infinity)
      Card {
        Tabs(selection: "Activity") {
          Tab("Activity") {
            HStack(spacing: 8) {
              ButtonIcon("email")
              ButtonIcon("log_a_call")
              ButtonIcon("event")
              ButtonIcon("task")
            }
            Activity {
              ActivityItem("Send the revised quote", icon: "standard:task", time: "Dec 16", description: "You have an upcoming task")
              ActivityItem("Tasting at the Porto branch", icon: "standard:event", time: "Dec 11", description: "You had an event with Ben Okafor")
              ActivityItem("Re: Delivery dates", icon: "standard:email", time: "Dec 9", description: "You sent an email to Chen Wu")
              ActivityItem("Call about the service plan", icon: "standard:log_a_call", time: "Dec 4", description: "You logged a call")
            }
          }
          Tab("Chatter") { Text("No posts yet") }
        }
      }
      .frame(width: 400)
    }
  }
}
```

## List view

The Accounts tab of the same app. `ListView` names the object and the list, whose arrow opens the list switcher;
`ListViewFilters` holds the search and the list's controls; `DataTable` draws the selection column, the sorted header and
the row actions.

```mockitdown source="true" appearance="both" device="desktop" chrome="browser" title="Accounts"
import SLDS

// Lightning Experience: the Accounts tab's list view. The global header and the navigation bar, the list view's header
// with its name, its switcher and its actions, the search and the list's controls, the records with some selected.
VStack(alignment: .stretch, spacing: 0) {
  GlobalHeader(search: "Search…", notifications: 3, avatar: "Ana Lima") {
    HeaderAction("favorite")
    HeaderAction("add")
    HeaderAction("help")
    HeaderAction("setup")
  }
  NavigationBar("Sales") {
    NavigationTab("Home")
    NavigationTab("Opportunities", menu: true)
    NavigationTab("Leads", menu: true)
    NavigationTab("Accounts", selected: true, menu: true)
    NavigationTab("Contacts", menu: true)
    NavigationTab("Campaigns", menu: true)
    NavigationTab("Dashboards", menu: true)
    NavigationTab("Reports", menu: true)
  }
  PageBody {
    ListView("All Accounts", object: "Accounts", icon: "standard:account", info: "12 items • 2 items selected • Sorted by Account Name • Filtered by All accounts • Updated a few seconds ago", actions: {
      ButtonGroup {
        Button("New")
        Button("Import")
        Button("Assign Label")
        ButtonIcon("down")
      }
    }) {
      ListViewFilters(search: "Search this list…") {
        ButtonIcon("settings")
        ButtonIcon("table")
        ButtonIcon("refresh")
        ButtonIcon("edit")
        ButtonIcon("chart")
        ButtonIcon("filterList")
      }
      DataTable(columns: ["Account Name", "Type", "Billing City", "Phone", "Last Activity", "Account Owner", ""], selectable: true, selectedRows: [2, 4], sortColumn: "Account Name") {
        TableRow { Link("Alder Bakery"); Text("Customer"); Text("Lisbon"); Link("(351) 555-0101"); Text("12/11/2026"); Link("Ana Lima"); RowActions() }
        TableRow { Link("Birch & Barley"); Text("Prospect"); Text("Braga"); Link("(351) 555-0108"); Text("12/9/2026"); Link("Dana Park"); RowActions() }
        TableRow { Link("Cobalt Catering"); Text("Customer"); Text("Coimbra"); Link("(351) 555-0112"); Text("12/8/2026"); Link("Chen Wu"); RowActions() }
        TableRow { Link("Dune Street Diner"); Text("Prospect"); Text("Aveiro"); Link("(351) 555-0115"); Text("12/8/2026"); Link("Ana Lima"); RowActions() }
        TableRow { Link("Fern Hill Farm Shop"); Text("Partner"); Text("Évora"); Link("(351) 555-0119"); Text("12/4/2026"); Link("Ben Okafor"); RowActions() }
        TableRow { Link("Harbour Hotels"); Text("Customer"); Text("Porto"); Link("(351) 555-0102"); Text("12/3/2026"); Link("Ben Okafor"); RowActions() }
        TableRow { Link("Juniper Foods"); Text("Customer"); Text("Faro"); Link("(351) 555-0103"); Text("12/2/2026"); Link("Ana Lima"); RowActions() }
        TableRow { Link("Lantern Books"); Text("Prospect"); Text("Lisbon"); Link("(351) 555-0124"); Text("12/1/2026"); Link("Dana Park"); RowActions() }
        TableRow { Link("Maple Lane Nursery"); Text("Customer"); Text("Setúbal"); Link("(351) 555-0127"); Text("11/27/2026"); Link("Chen Wu"); RowActions() }
        TableRow { Link("Quay Coworking"); Text("Partner"); Text("Porto"); Link("(351) 555-0131"); Text("11/25/2026"); Link("Ben Okafor"); RowActions() }
        TableRow { Link("Saltwater Spa"); Text("Prospect"); Text("Cascais"); Link("(351) 555-0136"); Text("11/20/2026"); Link("Ana Lima"); RowActions() }
        TableRow { Link("Tidewater Cafés"); Text("Customer"); Text("Porto"); Link("(351) 555-0104"); Text("11/18/2026"); Link("Chen Wu"); RowActions() }
      }
    }
  }
}
```

## Editing a record in a modal

```mockitdown source="true" title="New contact" device="fit"
import SLDS

Modal("New Contact", footer: { Button("Cancel"); Button("Save & New"); Button("Save", variant: "brand") }) {
  RecordLayout(columns: 2) {
    Input("First Name", value: "Ben")
    Input("Last Name", value: "Okafor", required: true)
    Input("Email", value: "ben.okafor", error: "You have entered an invalid format.")
    Combobox("Lead Source", value: "Trade Show")
    DatePicker("Birthdate", selection: "1988-04-02")
    Toggle("Email opt-out", isOn: false)
  }
  Textarea("Description", value: "Prefers to be called in the morning.")
}
```

## Buttons, badges and pills

```mockitdown source="true" title="Buttons" device="fit"
import SLDS

VStack(alignment: .leading, spacing: 16) {
  HStack(spacing: 8) {
    Button("Neutral")
    Button("Brand", variant: "brand")
    Button("Outline Brand", variant: "outline-brand")
    Button("Destructive", variant: "destructive")
    Button("Success", variant: "success")
    Button("Following", variant: "stateful", selected: true)
  }
  HStack(spacing: 8) {
    ButtonGroup { Button("Edit"); Button("Delete"); ButtonIcon("down") }
    ButtonIcon("settings")
    ButtonIcon("edit", variant: "bare")
    ButtonIcon("add", variant: "brand")
  }
  HStack(spacing: 8) {
    Badge("Default")
    Badge("Inverse", variant: "inverse")
    Badge("Success", variant: "success")
    Badge("Warning", variant: "warning")
    Badge("Error", variant: "error")
    Pill("Ben Okafor", icon: "standard:contact")
  }
}
```

## Navigation: app launcher, vertical navigation and scoped tabs

```mockitdown source="true" title="Navigation" device="fit"
import SLDS

HStack(alignment: .top, spacing: 16) {
  AppLauncher {
    SearchInput("Search apps and items…")
    AppTile("Sales", description: "Accounts, leads and opportunities", icon: "standard:opportunity")
    AppTile("Service", description: "Cases and knowledge", icon: "standard:case")
  }
  VerticalNavigation {
    VerticalNavigationSection("Reports") {
      NavigationItem("Recent", selected: true)
      NavigationItem("Created by Me")
      NavigationItem("All Reports")
    }
  }
  ScopedTabs(selection: "Details") {
    Tab("Activity") { Text("Upcoming and overdue") }
    Tab("Details") { RecordField("Stage", "Proposal"); RecordField("Amount", "84,000", variant: "edit") }
  }
}
```

## On a phone

In a phone's frame, as in the Salesforce mobile app, the header keeps the logo, the search, the notifications and the
user, and page headers put their actions on a line of their own.

```mockitdown source="true" title="Account" device="phone"
import SLDS

VStack(alignment: .stretch, spacing: 0) {
  GlobalHeader(search: "Search…", notifications: 2, avatar: "Ana Lima")
  PageBody {
    PageHeader("Harbour Hotels", object: "Account", icon: "standard:account", actions: {
      Button("Follow", icon: "add")
      ButtonGroup { Button("Edit"); Button("New Contact"); ButtonIcon("down") }
    }) {
      Highlights { RecordField("Type", "Customer"); RecordField("Phone", "(351) 555-0102") }
    }
    Card("Contacts (2)", icon: "standard:contact", footer: { Link("View All") }) {
      MediaObject("Ben Okafor", subtitle: "Head of Purchasing", icon: "standard:contact")
      MediaObject("Chen Wu", subtitle: "Operations Manager", icon: "standard:contact")
    }
    Card("Activity") {
      Activity {
        ActivityItem("Renewal call", icon: "standard:log_a_call", time: "Dec 10", description: "You logged a call")
        ActivityItem("Site visit", icon: "standard:event", time: "Dec 3", description: "You had an event with Chen Wu")
      }
    }
  }
}
```

## Icons

The pack shows SLDS's own icons, by their SLDS names: utility icons such as `"settings"`, `"utility:filterList"` or
`"log_a_call"` take the colour of their text, and standard object icons such as `"standard:account"` sit on the object's
coloured tile. The icon names of every other pack work too and show the SLDS icon with the same meaning.

```mockitdown source="true" title="Icons" device="fit"
import SLDS

HStack(spacing: 12) {
  StandardIcon("standard:account")
  StandardIcon("standard:contact")
  StandardIcon("standard:opportunity")
  StandardIcon("standard:lead")
  StandardIcon("standard:case")
  StandardIcon("standard:campaign")
  StandardIcon("standard:report")
  Icon("search")
  Icon("settings")
  Icon("notification")
  Icon("edit")
  Icon("utility:filterList")
}
```

The icons are part of the Salesforce Lightning Design System icon set, © Salesforce, Inc., used unmodified under the
[Creative Commons Attribution-NoDerivatives 4.0 International licence](https://creativecommons.org/licenses/by-nd/4.0/).
The colours and sizes come from the stylesheet. All names, accounts and figures on this page are invented.
