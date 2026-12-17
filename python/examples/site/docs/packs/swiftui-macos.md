# SwiftUI for macOS

The `swiftui` pack draws Mac apps as **macOS 26** shows them: windows with the traffic lights, a glass sidebar and
toolbar items in glass capsules, the menu bar above them, 13-point text, push buttons, pop-up buttons and check boxes.

How SwiftUI came to the Mac, and then Liquid Glass, is told on the History page [The modern
desktop](../history/modern-desktop.md#swiftui-and-liquid-glass).

The pack's five platforms share one import, `import SwiftUI`. Choose the Mac with `platform="macos"` on the
[fence](../installation.md#fence-attributes), or with its device: `device="desktop"` (1280 × 800 points) or `device="wide"` (1440 × 900). The other platforms have
pages of their own: [iOS and iPadOS](swiftui.md), [watchOS](swiftui-watchos.md), [visionOS](swiftui-visionos.md) and [tvOS](swiftui-tvos.md). Every element and variant offered for macOS is on the
[reference page](../reference/swiftui-macos.md), and every example in the
[gallery](https://bbogovich.github.io/mockitdown/gallery/#pack=swiftui&platform=macos).

The pack also draws **macOS 26** itself, for mockups of apps where people use them: the desktop with the menu bar and the
Apple logo, windows, the Finder and the Dock. Figures of the whole desktop take `chrome="none"`; without it the
mockup is the inside of one window. The wallpaper, the logo (`AppleLogo()`) and the icons (`"apple.finder"`,
`"apple.folder"`, `"apple.document.pdf"` …) are drawn in the pack's own files, never copied pictures (see the trademarks
notice on the reference page); every person, file, message and web page is invented. For a Mac on macOS 13 to 15 use
[AppKit](appkit-classic.md), and for an iPad app on the Mac [Mac Catalyst](catalyst.md).

## The macOS desktop

The Finder is the frontmost app, with Documents open in a window whose glass sidebar holds the traffic lights. An
external disk is at the top right; the Dock ends with the Downloads folder and the Trash.

```mockitdown source="true" device="desktop" chrome="none" title="macOS desktop" appearance="both"
// The macOS 26 desktop on the 1280 x 800 screen: the menu bar with the Apple logo over the wallpaper, the Finder
// frontmost with Documents open in a window whose glass sidebar holds the traffic lights, an external disk at the
// top right, and the glass Dock with the apps, the Downloads folder and the Trash.
import SwiftUI

Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Finder")
    MenuBarMenu("File")
    MenuBarMenu("Edit")
    MenuBarMenu("View")
    MenuBarMenu("Go")
    MenuBarMenu("Window")
    MenuBarMenu("Help")
    Spacer()
    MenuBarExtra("wifi")
    MenuBarExtra("magnifyingglass")
    MenuBarExtra("switch.2")
    MenuBarExtra("apple.siri")
    MenuBarClock("Mon Nov 23  9:41 AM")
  }
  DesktopIcon("Field Drive", systemImage: "apple.external.disk").position(x: 1216, y: 84)
  Window("Documents") {
    HStack(alignment: .top, spacing: 0) {
      List(selection: "Documents") {
        Section("Favorites") {
          Label("Recents", systemImage: "clock")
          Label("Applications", systemImage: "square.grid.2x2")
          Label("Desktop", systemImage: "apple.symbol.desktop")
          Label("Documents", systemImage: "doc")
          Label("Downloads", systemImage: "arrow.down.circle")
        }
        Section("Locations") {
          Label("iCloud Drive", systemImage: "cloud")
          Label("Field Drive", systemImage: "apple.symbol.drive")
        }
      }
      .listStyle(.sidebar)
      .frame(width: 180)
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          ControlGroup {
            Button("Back", systemImage: "chevron.left")
            Button("Forward", systemImage: "chevron.right")
          }
          Text("Documents").font(.headline)
          Spacer()
          ControlGroup {
            Button("View", systemImage: "square.grid.2x2")
            Button("Group", systemImage: "list.bullet")
          }
          ControlGroup {
            Button("Share", systemImage: "square.and.arrow.up")
            Button("Tags", systemImage: "tag")
            Button("More", systemImage: "ellipsis.circle")
          }
          ControlGroup {
            Button("Search", systemImage: "magnifyingglass")
          }
        }
        VStack(alignment: .leading, spacing: 16) {
            HStack(alignment: .top, spacing: 14) {
              FileIcon("Field Notes", systemImage: "apple.folder")
              FileIcon("Invoices", systemImage: "apple.folder")
              FileIcon("Photos of Porto", systemImage: "apple.folder").selected()
              FileIcon("Trip Plan", systemImage: "apple.document.pages")
              FileIcon("Budget 2027", systemImage: "apple.document.numbers")
            }
            HStack(alignment: .top, spacing: 14) {
              FileIcon("Team Offsite", systemImage: "apple.document.keynote")
              FileIcon("Itinerary.pdf", systemImage: "apple.document.pdf")
              FileIcon("Douro at Dusk.jpeg", systemImage: "apple.document.picture")
              FileIcon("Reading List", systemImage: "apple.document.pages")
              FileIcon("Floor Plan.pdf", systemImage: "apple.document.pdf")
            }
        }
        .padding(16)
        Spacer()
      }
      .frame(maxWidth: .infinity)
    }
  }
  .frame(width: 800, height: 452)
  .position(x: 560, y: 366)
  Dock {
    DockItem("Finder", systemImage: "apple.finder").running()
    DockItem("Apps", systemImage: "apple.apps")
    DockItem("Safari", systemImage: "apple.safari")
    DockItem("Messages", systemImage: "apple.messages")
    DockItem("Mail", systemImage: "apple.mail")
    DockItem("Maps", systemImage: "apple.maps")
    DockItem("Photos", systemImage: "apple.photos")
    DockItem("FaceTime", systemImage: "apple.facetime")
    DockItem("Phone", systemImage: "apple.phone")
    DockItem("Calendar", systemImage: "apple.calendar")
    DockItem("Contacts", systemImage: "apple.contacts")
    DockItem("Reminders", systemImage: "apple.reminders")
    DockItem("Notes", systemImage: "apple.notes")
    DockItem("TV", systemImage: "apple.tv")
    DockItem("Music", systemImage: "apple.music")
    DockItem("Keynote", systemImage: "apple.keynote")
    DockItem("Numbers", systemImage: "apple.numbers")
    DockItem("Pages", systemImage: "apple.pages")
    DockItem("Games", systemImage: "apple.games")
    DockItem("App Store", systemImage: "apple.app.store")
    DockItem("iPhone Mirroring", systemImage: "apple.iphone.mirroring")
    DockItem("System Settings", systemImage: "apple.system.settings")
    DockSeparator()
    DockItem("Downloads", systemImage: "apple.folder.downloads")
    DockItem("Trash", systemImage: "apple.trash")
  }
  .position(x: 640, y: 763)
}
```

## Applications running on the Mac

Safari in front of Mail and the Finder. The windows behind have grey traffic lights, the menu bar names Safari, and a
dot in the Dock marks each running app.

```mockitdown source="true" device="desktop" chrome="none" title="Safari, Mail and the Finder" appearance="both"
// The macOS 26 desktop with applications running: Safari frontmost with a web page under its glass toolbar and
// address field, over a Mail window and a Finder window whose traffic lights are grey; the menu bar names Safari
// and the Dock marks the three running apps with a dot.
import SwiftUI

Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Safari")
    MenuBarMenu("File")
    MenuBarMenu("Edit")
    MenuBarMenu("View")
    MenuBarMenu("History")
    MenuBarMenu("Bookmarks")
    MenuBarMenu("Window")
    MenuBarMenu("Help")
    Spacer()
    MenuBarExtra("wifi")
    MenuBarExtra("magnifyingglass")
    MenuBarExtra("switch.2")
    MenuBarExtra("apple.siri")
    MenuBarClock("Mon Nov 23  9:41 AM")
  }
  DesktopIcon("Field Drive", systemImage: "apple.external.disk").position(x: 1216, y: 84)
  Window("Downloads") {
    HStack(alignment: .top, spacing: 0) {
      List(selection: "Downloads") {
        Section("Favorites") {
          Label("Recents", systemImage: "clock")
          Label("Applications", systemImage: "square.grid.2x2")
          Label("Desktop", systemImage: "apple.symbol.desktop")
          Label("Documents", systemImage: "doc")
          Label("Downloads", systemImage: "arrow.down.circle")
        }
        Section("Locations") {
          Label("iCloud Drive", systemImage: "cloud")
          Label("Field Drive", systemImage: "apple.symbol.drive")
        }
      }
      .listStyle(.sidebar)
      .frame(width: 170)
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          ControlGroup {
            Button("Back", systemImage: "chevron.left")
            Button("Forward", systemImage: "chevron.right")
          }
          Text("Downloads").font(.headline)
          Spacer()
          ControlGroup {
            Button("View", systemImage: "square.grid.2x2")
            Button("Group", systemImage: "list.bullet")
          }
          ControlGroup {
            Button("Share", systemImage: "square.and.arrow.up")
            Button("Tags", systemImage: "tag")
            Button("More", systemImage: "ellipsis.circle")
          }
          ControlGroup {
            Button("Search", systemImage: "magnifyingglass")
          }
        }
        VStack(alignment: .leading, spacing: 16) {
            HStack(alignment: .top, spacing: 14) {
              FileIcon("Itinerary.pdf", systemImage: "apple.document.pdf")
              FileIcon("Floor Plan.pdf", systemImage: "apple.document.pdf")
              FileIcon("Harbor.jpeg", systemImage: "apple.document.picture")
              FileIcon("Budget 2027", systemImage: "apple.document.numbers")
            }
        }
        .padding(16)
        Spacer()
      }
      .frame(maxWidth: .infinity)
    }
  }
  .variant(.inactive)
  .frame(width: 620, height: 380)
  .position(x: 340, y: 240)
  Window("Inbox") {
    HStack(alignment: .top, spacing: 0) {
      List(selection: "Inbox") {
        Section("Favorites") {
          Label("Inbox", systemImage: "tray").badge(3)
          Label("VIPs", systemImage: "star")
          Label("Flagged", systemImage: "flag").badge(2)
          Label("Drafts", systemImage: "doc")
          Label("Sent", systemImage: "paperplane")
        }
        Section("iCloud") {
          Label("Archive", systemImage: "archivebox")
          Label("Junk", systemImage: "xmark.bin")
          Label("Trash", systemImage: "trash")
        }
      }
      .listStyle(.sidebar)
      .frame(width: 176)
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          VStack(alignment: .leading, spacing: 0) {
            Text("Inbox").font(.headline)
            Text("5 messages, 3 unread").font(.caption).foregroundStyle(.secondary)
          }
          Spacer()
          ControlGroup {
            Button("Filter", systemImage: "line.3.horizontal.decrease")
          }
        }
        List {
          Row("Ana Lima", subtitle: "Porto on Friday", detail: "9:38 AM").selected()
          Row("Ben Okafor", subtitle: "Build 214 is ready", detail: "9:12 AM")
          Row("Riverside Library", subtitle: "Two books are due", detail: "8:30 AM")
          Row("Chen Wu", subtitle: "Notes from the review", detail: "Yesterday")
          Row("Dana Park", subtitle: "Photos from the hike", detail: "Yesterday")
        }
        .listStyle(.plain)
      }
      .frame(width: 250)
      Divider()
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          ControlGroup {
            Button("New Message", systemImage: "square.and.pencil")
          }
          Spacer()
          ControlGroup {
            Button("Search", systemImage: "magnifyingglass")
          }
        }
        VStack(alignment: .leading, spacing: 14) {
          HStack(spacing: 10) {
            Avatar("Ana Lima")
            VStack(alignment: .leading, spacing: 1) {
              Text("Ana Lima").bold()
              Text("Porto on Friday")
              Text("To: Nathan Lee").font(.caption).foregroundStyle(.secondary)
            }
            Spacer()
            Text("9:38 AM").font(.caption).foregroundStyle(.secondary)
          }
          Divider()
          Text("Hi Nathan,")
          Text("I booked the 8:05 train, coach 4. Shall we meet at the main entrance at a quarter to eight? The hotel is a ten-minute walk from the station, and they will keep our bags until the room is ready.")
          Text("The plan for the weekend is attached. I left Sunday morning free for the walk along the river.")
          Text("See you on Friday,")
          Text("Ana")
          HStack(spacing: 8) {
            Image(systemName: "apple.document.pdf").font(.largeTitle)
            VStack(alignment: .leading, spacing: 1) {
              Text("Itinerary.pdf").bold()
              Text("184 KB").font(.caption).foregroundStyle(.secondary)
            }
          }
        }
        .padding(18)
        Spacer()
      }
      .frame(maxWidth: .infinity)
    }
  }
  .variant(.inactive)
  .frame(width: 720, height: 420)
  .position(x: 786, y: 250)
  Window("Harbor Coffee Roasters") {
    WindowToolbar {
      ControlGroup {
        Button("Sidebar", systemImage: "sidebar.left")
      }
      ControlGroup {
        Button("Back", systemImage: "chevron.left")
        Button("Forward", systemImage: "chevron.right")
      }
      Spacer()
      AddressField {
        Image(systemName: "doc.plaintext")
        Spacer()
        Image(systemName: "lock.fill")
        Text("harbor.example")
        Spacer()
        Image(systemName: "arrow.clockwise")
      }
      .frame(width: 340)
      Spacer()
      ControlGroup {
        Button("Share", systemImage: "square.and.arrow.up")
        Button("New Tab", systemImage: "plus")
        Button("Tab Overview", systemImage: "doc.on.doc")
      }
    }
    VStack(alignment: .leading, spacing: 16) {
      HStack(spacing: 22) {
        Text("Harbor Coffee Roasters").font(.headline)
        Spacer()
        Text("Beans")
        Text("Brewing guides")
        Text("Visit")
        Image(systemName: "cart")
      }
      Divider()
      HStack(alignment: .center, spacing: 24) {
        VStack(alignment: .leading, spacing: 10) {
          Text("Roasted this morning, on your table tomorrow.").font(.largeTitle).bold()
          Text("Small batches from six farms, roasted above the old harbor since 1998.").foregroundStyle(.secondary)
          Button("Shop the winter roast").buttonStyle(.borderedProminent)
        }
        .frame(maxWidth: .infinity)
        ZStack {
          RoundedRectangle(cornerRadius: 16).fill(.orange).opacity(0.22).frame(width: 260, height: 170)
          VStack { Circle().fill(.white).frame(width: 136, height: 136) }
          VStack { Circle().fill(.secondary).opacity(0.25).frame(width: 97, height: 97) }
          VStack { Circle().fill(.brown).frame(width: 81, height: 81) }
        }
      }
      HStack(spacing: 12) {
        GroupBox("Lighthouse") { Text("Cocoa, orange peel · $16").foregroundStyle(.secondary) }.frame(maxWidth: .infinity)
        GroupBox("North Pier") { Text("Hazelnut, toffee · $15").foregroundStyle(.secondary) }.frame(maxWidth: .infinity)
        GroupBox("Low Tide") { Text("Decaf, brown sugar · $17").foregroundStyle(.secondary) }.frame(maxWidth: .infinity)
      }
    }
    .padding(.horizontal, 28)
    .padding(.vertical, 12)
  }
  .frame(width: 800, height: 440)
  .position(x: 776, y: 450)
  Dock {
    DockItem("Finder", systemImage: "apple.finder").running()
    DockItem("Apps", systemImage: "apple.apps")
    DockItem("Safari", systemImage: "apple.safari").running()
    DockItem("Messages", systemImage: "apple.messages")
    DockItem("Mail", systemImage: "apple.mail").running()
    DockItem("Maps", systemImage: "apple.maps")
    DockItem("Photos", systemImage: "apple.photos")
    DockItem("FaceTime", systemImage: "apple.facetime")
    DockItem("Phone", systemImage: "apple.phone")
    DockItem("Calendar", systemImage: "apple.calendar")
    DockItem("Contacts", systemImage: "apple.contacts")
    DockItem("Reminders", systemImage: "apple.reminders")
    DockItem("Notes", systemImage: "apple.notes")
    DockItem("TV", systemImage: "apple.tv")
    DockItem("Music", systemImage: "apple.music")
    DockItem("Keynote", systemImage: "apple.keynote")
    DockItem("Numbers", systemImage: "apple.numbers")
    DockItem("Pages", systemImage: "apple.pages")
    DockItem("Games", systemImage: "apple.games")
    DockItem("App Store", systemImage: "apple.app.store")
    DockItem("iPhone Mirroring", systemImage: "apple.iphone.mirroring")
    DockItem("System Settings", systemImage: "apple.system.settings")
    DockSeparator()
    DockItem("Downloads", systemImage: "apple.folder.downloads")
    DockItem("Trash", systemImage: "apple.trash")
  }
  .position(x: 640, y: 763)
}
```

## Mac menu bar

`menubar` draws the macOS menu bar above the window (`macos` chrome only): the standard menus, merged
with the app's `.commands`, and one menu open — named by `menubar="Format"` or marked `.open()`.

```mockitdown device="desktop" appearance="both" app="Notes" menubar="Format"
import SwiftUI

NavigationSplitView {
  List {
    Label("All iCloud", systemImage: "folder")
    Label("Notes", systemImage: "folder")
    Label("Recently Deleted", systemImage: "trash")
  }.navigationTitle("Folders")
} detail: {
  VStack(alignment: .leading, spacing: 8) {
    Text("Groceries").font(.title)
    Text("Milk, eggs, bread, coffee")
  }.padding()
}
.commands {
  CommandGroup(after: .newItem) { Button("New Folder").keyboardShortcut("n", modifiers: [.shift, .command]) }
  CommandMenu("Format") {
    Button("Bold").keyboardShortcut("b")
    Button("Italic").keyboardShortcut("i")
    Divider()
    Toggle("Show Ruler", isOn: true)
    Button("Paste Style") {}.disabled(true)
    Menu("Font") { Button("Bigger") {} }
  }
}
```

## Mac mail

A three-column `NavigationSplitView` on macOS (`device="desktop"`): the glass sidebar with
mailboxes and unread counts, the message list built from `MailRow`, and the message with a
toolbar, a `ControlGroup` and the search field in the title bar.

```mockitdown device="desktop" appearance="both" title="Inbox — 3 unread"
import SwiftUI
import "swiftui/components"

NavigationSplitView {
  List {
    Section("Favorites") {
      NavigationLink("Inbox", systemImage: "tray").badge(3).selected()
      Label("Flagged", systemImage: "flag")
      Label("Drafts", systemImage: "doc")
      Label("Sent", systemImage: "paperplane")
    }
    Section("iCloud") {
      Label("Archive", systemImage: "archivebox")
      Label("Junk", systemImage: "xmark.bin")
      Label("Trash", systemImage: "trash")
    }
  }
  .listStyle(.sidebar)
} content: {
  NavigationStack {
    List {
      MailRow(sender: "Maya Chen", subject: "Offsite agenda", time: "9:41",
              preview: "Here is the draft agenda for Thursday. Let me know if the timing works.",
              unread: true).selected()
      MailRow(sender: "GitHub", subject: "[mockitdown] PR #42 merged", time: "8:15",
              preview: "Merged swiftui pack: Liquid Glass tab bar, sheets and alerts.", unread: true)
      MailRow(sender: "Jonas Weber", subject: "Re: Invoice 2026-118", time: "Yesterday",
              preview: "Thanks, received. Payment goes out on Friday.")
      MailRow(sender: "Apple Developer", subject: "WWDC session videos", time: "Monday",
              preview: "Catch up on the latest sessions about Liquid Glass and SwiftUI.", unread: true)
    }
    .listStyle(.plain)
    .navigationTitle("Inbox")
    .navigationSubtitle("3 unread")
  }
} detail: {
  NavigationStack {
    ScrollView {
      VStack(alignment: .leading, spacing: 12) {
        HStack(spacing: 10) {
          Avatar("Maya Chen")
          VStack(alignment: .leading, spacing: 2) {
            Text("Maya Chen").font(.headline)
            Text("To: Team").font(.subheadline).foregroundStyle(.secondary)
          }
          Spacer()
          Text("Today, 9:41").font(.subheadline).foregroundStyle(.secondary)
        }
        Text("Offsite agenda").font(.title2).bold()
        Divider()
        Text("Hi all,")
        Text("Here is the draft agenda for Thursday. We start at **9:00** with a review of the Q4 roadmap, then split into groups after lunch.")
        Text("Let me know if the timing works for you.")
        Text("— Maya").foregroundStyle(.secondary)
      }
      .padding(20)
    }
    .navigationTitle("Offsite agenda")
    .searchable(text: "", prompt: "Search")
    .toolbar {
      ControlGroup {
        Button(systemImage: "arrowshape.turn.up.left")
        Button(systemImage: "arrowshape.turn.up.right")
      }
      Button(systemImage: "archivebox")
      Button(systemImage: "trash")
      Button(systemImage: "flag")
    }
  }
}
```

## Controls

With `platform="macos"` and `device="fit"` a figure shows controls as the Mac draws them, without a window around
them.

```mockitdown source="true" platform="macos" device="fit" title="The Mac's controls" appearance="both"
import SwiftUI

Form {
  Toggle("Open at login", isOn: true)
  Toggle("Show in the menu bar", isOn: false)
  Toggle("Share with the team", isOn: true).toggleStyle(.switch)
  Picker("Save surveys to", selection: "Documents") { Text("Documents"); Text("Desktop") }
  Picker("Depths in", selection: "Metres") { Text("Metres"); Text("Feet") }.pickerStyle(.radioGroup)
  DatePicker("Next survey", selection: "2026-11-23", displayedComponents: .date)
  TextField("Surveyor", text: "Dana Park")
  Button("Choose Folder…")
  Link("About tide data", destination: "https://example.com")
  HStack {
    Button("Cancel")
    Button("Save").buttonStyle(.borderedProminent)
  }
}
.formStyle(.columns)
.padding()
```

A `Button`, `Menu` or `PhotosPicker` without a style is a push button, and a `Toggle` a check box; in a form with
`.formStyle(.grouped)`, as in System Settings, or with `.toggleStyle(.switch)` it is a switch. A `Picker` with
`.pickerStyle(.radioGroup)` or `.inline` is a group of radio buttons, a `DatePicker` a field with a small stepper, and a
`Stepper` a pair of arrows. An `Alert` or `ConfirmationDialog` has the app's icon and its title at the leading edge.
A `DatePicker` with `.datePickerStyle(.graphical)` is a small month beside a clock; `displayedComponents: .date` shows
only the month, `.hourAndMinute` only the clock. Labels stand beside their control and have no colon, a `GroupBox` has its
label above the box, and only a grouped form shows a chevron at the end of a `NavigationLink`.
A `Sheet` is a card in
front of its window with its buttons at the bottom right, and a `TabView` a segmented control at the top.
`.link`, `.accessoryBar` and `.accessoryBarAction` are button styles of the Mac's own.

## A settings window

`Settings` is the window an app opens with **Settings…** (⌘,): the `Tab`s of its `TabView` are the panes in its toolbar,
the open pane's name is its title, and its minimise and zoom buttons are dimmed. The pane is a `Form` in two columns.

```mockitdown source="true" device="desktop" chrome="none" title="Mail settings" appearance="both"
// Mail's settings window on the macOS 26 desktop: the panes as a toolbar of icons, the visible pane's name as the
// title, the minimise and zoom buttons grey, and the pane a form in two columns. The Inbox window stands behind it.
import SwiftUI

Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Mail")
    MenuBarMenu("File")
    MenuBarMenu("Edit")
    MenuBarMenu("View")
    MenuBarMenu("Mailbox")
    MenuBarMenu("Message")
    MenuBarMenu("Format")
    MenuBarMenu("Window")
    MenuBarMenu("Help")
    Spacer()
    MenuBarExtra("wifi")
    MenuBarExtra("magnifyingglass")
    MenuBarExtra("switch.2")
    MenuBarExtra("apple.siri")
    MenuBarClock("Mon Nov 23  9:41 AM")
  }
  DesktopIcon("Field Drive", systemImage: "apple.external.disk").position(x: 1216, y: 84)
  Window("Inbox") {
    HStack(alignment: .top, spacing: 0) {
      List(selection: "Inbox") {
        Section("Favorites") {
          Label("Inbox", systemImage: "tray").badge(3)
          Label("VIPs", systemImage: "star")
          Label("Flagged", systemImage: "flag").badge(2)
          Label("Drafts", systemImage: "doc")
          Label("Sent", systemImage: "paperplane")
        }
      }
      .listStyle(.sidebar)
      .frame(width: 176)
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          VStack(alignment: .leading, spacing: 0) {
            Text("Inbox").font(.headline)
            Text("6 messages, 3 unread").font(.caption).foregroundStyle(.secondary)
          }
          Spacer()
          ControlGroup {
            Button("New Message", systemImage: "square.and.pencil")
          }
          ControlGroup {
            Button("Search", systemImage: "magnifyingglass")
          }
        }
        List {
          Row("Ana Lima", subtitle: "Porto on Friday", detail: "9:38 AM")
          Row("Ben Okafor", subtitle: "Build 214 is ready", detail: "9:12 AM")
          Row("Riverside Library", subtitle: "Two books are due", detail: "8:30 AM")
          Row("Chen Wu", subtitle: "Notes from the review", detail: "Yesterday")
          Row("Dana Park", subtitle: "Photos from the hike", detail: "Yesterday")
          Row("Harbor Cycling Club", subtitle: "Saturday ride", detail: "Sunday")
        }
        .listStyle(.plain)
      }
      .frame(maxWidth: .infinity)
    }
  }
  .variant(.inactive)
  .frame(width: 860, height: 560)
  .position(x: 476, y: 350)
  Settings {
    TabView(selection: "General") {
      Tab("General", systemImage: "gear") {
        Form {
          Picker("Check for new messages", selection: "Automatically") { Text("Automatically"); Text("Every hour"); Text("Manually") }
          Picker("New messages sound", selection: "Chime") { Text("Chime"); Text("None") }
          Toggle("Play sounds for other mail actions", isOn: true)
          Picker("Dock unread count", selection: "Inbox only") { Text("Inbox only"); Text("All mailboxes") }
          Picker("Downloads folder", selection: "Downloads") { Text("Downloads"); Text("Desktop") }
          Toggle("Add invitations to Calendar", isOn: true)
          Toggle("Show messages when a search starts", isOn: false)
          Button("Choose Mailboxes…")
        }
      }
      Tab("Accounts", systemImage: "person.circle") { Text("Accounts") }
      Tab("Junk Mail", systemImage: "xmark.bin") { Text("Junk Mail") }
      Tab("Viewing", systemImage: "eye") { Text("Viewing") }
      Tab("Composing", systemImage: "square.and.pencil") { Text("Composing") }
      Tab("Rules", systemImage: "line.3.horizontal.decrease") { Text("Rules") }
    }
  }
  .frame(width: 600)
  .position(x: 830, y: 420)
  Dock {
    DockItem("Finder", systemImage: "apple.finder").running()
    DockItem("Apps", systemImage: "apple.apps")
    DockItem("Safari", systemImage: "apple.safari")
    DockItem("Messages", systemImage: "apple.messages")
    DockItem("Mail", systemImage: "apple.mail").running()
    DockItem("Maps", systemImage: "apple.maps")
    DockItem("Photos", systemImage: "apple.photos")
    DockItem("FaceTime", systemImage: "apple.facetime")
    DockItem("Phone", systemImage: "apple.phone")
    DockItem("Calendar", systemImage: "apple.calendar")
    DockItem("Contacts", systemImage: "apple.contacts")
    DockItem("Reminders", systemImage: "apple.reminders")
    DockItem("Notes", systemImage: "apple.notes")
    DockItem("TV", systemImage: "apple.tv")
    DockItem("Music", systemImage: "apple.music")
    DockItem("Keynote", systemImage: "apple.keynote")
    DockItem("Numbers", systemImage: "apple.numbers")
    DockItem("Pages", systemImage: "apple.pages")
    DockItem("Games", systemImage: "apple.games")
    DockItem("App Store", systemImage: "apple.app.store")
    DockItem("iPhone Mirroring", systemImage: "apple.iphone.mirroring")
    DockItem("System Settings", systemImage: "apple.system.settings")
    DockSeparator()
    DockItem("Downloads", systemImage: "apple.folder.downloads")
    DockItem("Trash", systemImage: "apple.trash")
  }
  .position(x: 640, y: 763)
}
```

## A document app

A `Table` with `sortColumn:` and `sortOrder:` marks the column it is sorted by, and a `DisclosureTableRow` shows the rows
in its braces while `isExpanded:` is true. The filter bar above it is made of `.accessoryBar` buttons, and a
`UtilityWindow` floats in front with the selected survey. `OpenPanel` and `SavePanel` draw the panels a document app
opens and saves with; the reference page shows both.

```mockitdown source="true" device="desktop" chrome="none" title="Tideline" appearance="both"
// A document app on the macOS 26 desktop: Tideline, an invented app for shore surveys. A sidebar of collections, a
// filter bar of accessory bar buttons, and a table sorted by date whose folders open to the surveys in them; the
// floating utility window shows the selected survey. The Dock is hidden until the pointer reaches the bottom edge.
import SwiftUI

Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Tideline")
    MenuBarMenu("File")
    MenuBarMenu("Edit")
    MenuBarMenu("View")
    MenuBarMenu("Survey")
    MenuBarMenu("Window")
    MenuBarMenu("Help")
    Spacer()
    MenuBarExtra("wifi")
    MenuBarExtra("magnifyingglass")
    MenuBarExtra("switch.2")
    MenuBarExtra("apple.siri")
    MenuBarClock("Mon Nov 23  9:41 AM")
  }
  DesktopIcon("Field Drive", systemImage: "apple.external.disk").position(x: 1216, y: 84)
  Window("Surveys") {
    HStack(alignment: .top, spacing: 0) {
      List(selection: "All Surveys") {
        Section("Library") {
          Label("All Surveys", systemImage: "folder").badge(14)
          Label("Recents", systemImage: "clock")
          Label("Starred", systemImage: "star")
        }
        Section("Stations") {
          Label("Estuary", systemImage: "mappin")
          Label("Harbour", systemImage: "mappin")
          Label("North Pier", systemImage: "mappin")
        }
      }
      .listStyle(.sidebar)
      .frame(width: 180)
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          VStack(alignment: .leading, spacing: 0) {
            Text("All Surveys").font(.headline)
            Text("14 documents").font(.caption).foregroundStyle(.secondary)
          }
          Spacer()
          ControlGroup {
            Button("New Survey", systemImage: "plus")
          }
          ControlGroup {
            Button("Share", systemImage: "square.and.arrow.up")
            Button("Info", systemImage: "info.circle")
          }
          ControlGroup {
            Button("Search", systemImage: "magnifyingglass")
          }
        }
        HStack(spacing: 4) {
          Button("All").buttonStyle(.accessoryBar).selected()
          Button("This Month").buttonStyle(.accessoryBar)
          Button("Unfinished").buttonStyle(.accessoryBar)
          Spacer()
          Button("Save Filter").buttonStyle(.accessoryBarAction)
        }
        .padding(.horizontal, 16)
        .padding(.vertical, 6)
        Divider()
        Table(columns: ["Name", "Date Modified", "Kind", "Size"], sortColumn: "Date Modified", sortOrder: .reverse) {
          DisclosureTableRow(["Autumn 2026", "22 Nov 2026", "Folder", "--"], isExpanded: true) {
            TableRow { Text("Harbour wall"); Text("22 Nov 2026"); Text("Survey"); Text("2.1 MB") }.selected()
            TableRow { Text("Estuary mouth"); Text("19 Nov 2026"); Text("Survey"); Text("1.8 MB") }
            TableRow { Text("North Pier piles"); Text("12 Nov 2026"); Text("Survey"); Text("940 KB") }
          }
          DisclosureTableRow(["Tide tables", "8 Nov 2026", "Folder", "--"], isExpanded: true) {
            TableRow { Text("December 2026"); Text("8 Nov 2026"); Text("Table"); Text("48 KB") }
            TableRow { Text("November 2026"); Text("2 Nov 2026"); Text("Table"); Text("48 KB") }
          }
          TableRow { Text("Station list"); Text("30 Oct 2026"); Text("Table"); Text("22 KB") }
          DisclosureTableRow(["Summer 2026", "14 Sep 2026", "Folder", "--"], isExpanded: false) {
            TableRow { Text("Harbour wall"); Text("14 Sep 2026"); Text("Survey"); Text("2.0 MB") }
          }
          TableRow { Text("Method notes"); Text("3 Aug 2026"); Text("Text"); Text("12 KB") }
        }
        Spacer()
      }
      .frame(maxWidth: .infinity)
    }
  }
  .frame(width: 920, height: 660)
  .position(x: 500, y: 410)
  UtilityWindow("Survey Info") {
    VStack(alignment: .leading, spacing: 8) {
      Text("Harbour wall").font(.headline)
      LabeledContent("Station", value: "Harbour")
      LabeledContent("Points", value: "128")
      LabeledContent("Low water", value: "6:14 AM")
      LabeledContent("Surveyor", value: "Dana Park")
      Divider()
      Toggle("Include in report", isOn: true)
      Button("Open Station Page").buttonStyle(.link)
    }
    .padding()
  }
  .frame(width: 250)
  .position(x: 1104, y: 400)
}
```
