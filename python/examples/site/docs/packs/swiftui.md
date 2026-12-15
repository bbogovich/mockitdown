# SwiftUI

The `swiftui` pack imitates **SwiftUI on iOS 26, iPadOS 26 and macOS 26** (and watchOS 26, visionOS 26 and tvOS 26: [Apple Watch](#apple-watch), [Apple Vision Pro](#apple-vision-pro), [Apple TV](#apple-tv)) — the Liquid Glass
generation: the SF Pro type stack with the Dynamic Type sizes (Large Title 34 · Title 28 · Title 2 22 ·
Title 3 20 · Headline 17 semibold · Body 17 · Callout 16 · Subheadline 15 · Footnote 13 · Caption 12 ·
Caption 2 11), the system colours (`systemBlue` `#007AFF` / `#0A84FF`, `systemGroupedBackground`
`#F2F2F7` / black, label / secondaryLabel / tertiaryLabel, separators), inset-grouped lists with
rounded sections, a large-title navigation bar whose buttons sit in glass capsules, the floating glass
tab bar, 51 × 31 green switches, capsule segmented controls and sliders, the iOS alert and action
sheet, sheets with a grabber and glass context menus. [Select it](../tour.md#choosing-a-pack) with `import SwiftUI`.

The mockup syntax is SwiftUI, so the element names are SwiftUI's own: `NavigationStack`,
`NavigationSplitView`, `TabView` / `Tab`, `List`, `Form`, `Section`, `NavigationLink`,
`LabeledContent`, `DisclosureGroup`, `OutlineGroup`, `GroupBox`, `ControlGroup`, `Table`, `Menu`,
`Picker` (`.menu`, `.segmented`, `.inline`, `.navigationLink`), `Toggle`, `Slider`, `Stepper`,
`DatePicker`, `MultiDatePicker`, `ColorPicker`, `TextField`, `SecureField`, `TextEditor`,
`ProgressView`, `Gauge` (`.accessoryCircular`, `.linearCapacity`, …), `Chart` with `BarMark`,
`LineMark`, `AreaMark` and `SectorMark` shorthands, `Map`, `VideoPlayer`, `ShareLink`, `EditButton`,
`PasteButton`, `PhotosPicker`, `SignInWithAppleButton`, `TipView`, `ContentUnavailableView` and
the iOS 26 additions `ToolbarSpacer`, `.buttonStyle(.glass)` and `.buttonStyle(.glassProminent)`.
Presentations use the real modifiers: `.alert`, `.confirmationDialog`, `.sheet`, `.popover`,
`.inspector`, `.searchable`, `.toolbar`. Rows take `iconColor:` to draw the tinted icon squares of
the Settings app.

The device decides the platform: `phone` (the default) renders iOS, `tablet` renders iPadOS with a
floating sidebar and a top tab bar, `desktop` renders macOS with 13 pt type, compact controls and a
glass sidebar, `watch` renders watchOS, `vision` visionOS and `tv` tvOS. The custom components used below (`SettingsRow`, `SettingsToggle`, `TripRow`,
`MetricCard`, `MailRow`) live in [`mockups/swiftui/components.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/swiftui/components.mockitdown) and are [imported](../components.md#importing-a-component-library) with
`import "swiftui/components"`.

The pack also draws the systems themselves, for mockups of apps where people use them: the **macOS 26** desktop with
the menu bar and the Apple logo, windows, the Finder and the Dock, and the **iOS 26** and **iPadOS 26** Home Screens
with their widgets. The wallpapers, the Apple logo (`Image(systemName: "apple.logo")` or `AppleLogo()`) and the icons
of the apps, folders and documents (`"apple.finder"`, `"apple.safari"`, `"apple.folder"`, `"apple.document.pdf"` …)
are drawn in the pack's own files, never copied pictures (see the trademarks notice on the
[reference page](../reference/swiftui.md)); every person, file, message and web page is invented. The SwiftUI
controls below look as they always have. The gallery also shows Mail on the Mac and Safari on the iPhone.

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

## The iPhone Home Screen

The wallpaper runs behind the status bar; the Search capsule sits above the glass Dock.

```mockitdown source="true" title="iPhone Home Screen" appearance="both"
// The iPhone home screen on iOS 26: the Weather and Calendar widgets, the system's apps in rows of four, the Search
// capsule and the glass Dock over the wallpaper, which runs behind the status bar.
import SwiftUI

HomeScreen {
  HStack(spacing: 18) {
    HomeWidget("Weather") {
      Text("Porto").font(.subheadline).bold()
      Text("18°").font(.largeTitle).fontWeight(.light)
      Spacer()
      Image(systemName: "apple.weather.partly.cloudy")
      Text("Partly Cloudy").font(.footnote).bold()
      Text("H:20° L:12°").font(.footnote).bold()
    }
    .variant(.weather)
    HomeWidget("Calendar") {
      Text("MONDAY").font(.caption2).bold().foregroundStyle(.red)
      Text("23").font(.largeTitle).fontWeight(.regular)
      Spacer()
      Text("Design review").font(.footnote).bold()
      Text("11:00 – 11:45 AM").font(.caption).foregroundStyle(.secondary)
    }
  }
  Spacer()
  HomeGrid {
    AppIcon("FaceTime", systemImage: "apple.facetime")
    AppIcon("Calendar", systemImage: "apple.calendar")
    AppIcon("Photos", systemImage: "apple.photos")
    AppIcon("Camera", systemImage: "apple.camera")
    AppIcon("Mail", systemImage: "apple.mail").badge(3)
    AppIcon("Notes", systemImage: "apple.notes")
    AppIcon("Reminders", systemImage: "apple.reminders")
    AppIcon("Clock", systemImage: "apple.clock")
    AppIcon("News", systemImage: "apple.news")
    AppIcon("TV", systemImage: "apple.tv")
    AppIcon("Games", systemImage: "apple.games")
    AppIcon("App Store", systemImage: "apple.app.store")
    AppIcon("Maps", systemImage: "apple.maps")
    AppIcon("Health", systemImage: "apple.health")
    AppIcon("Wallet", systemImage: "apple.wallet")
    AppIcon("Settings", systemImage: "apple.system.settings")
  }
  Spacer()
  HomeSearch()
  Spacer()
  HomeDock {
    AppIcon("Phone", systemImage: "apple.phone")
    AppIcon("Safari", systemImage: "apple.safari")
    AppIcon("Messages", systemImage: "apple.messages").badge(2)
    AppIcon("Music", systemImage: "apple.music")
  }
}
```

## An app running on the iPhone

A conversation in Messages under the system's status bar.

```mockitdown source="true" title="Messages" appearance="both"
// Messages on iPhone (iOS 26) under the system's status bar: a conversation with the contact in the middle of the
// glass bar, the bubbles of both sides, and the iMessage field in a glass capsule above the home indicator.
import SwiftUI

VStack(spacing: 0) {
  HStack(alignment: .top) {
    Button("Back", systemImage: "chevron.left").buttonStyle(.glass).labelStyle(.iconOnly).frame(width: 44, height: 44)
    Spacer()
    VStack(spacing: 4) {
      Avatar("Ana Lima").size(.large)
      Text("Ana Lima").font(.footnote).bold()
    }
    Spacer()
    Button("FaceTime", systemImage: "video").buttonStyle(.glass).labelStyle(.iconOnly).frame(width: 44, height: 44)
  }
  .padding(.horizontal, 16)
  .padding(.bottom, 8)
  VStack(spacing: 8) {
    Text("**Today** 9:24 AM").font(.caption2).foregroundStyle(.secondary)
    MessageBubble("Morning! Are we still on for Porto on Friday?", from: .them)
    MessageBubble("Yes! I booked the 8:05 train, coach 4.", from: .me)
    MessageBubble("Perfect. I'll bring the guide book and the snacks.", from: .them)
    MessageBubble("Could you print the hotel confirmation too? My printer is out of ink.", from: .me)
    MessageBubble("Sure, no problem.", from: .them)
    MessageBubble("Shall we meet at the main entrance at a quarter to eight?", from: .them)
    MessageBubble("See you there!", from: .me)
    HStack {
      Spacer()
      Text("Delivered").font(.caption2).foregroundStyle(.secondary)
    }
  }
  .padding(.horizontal, 14)
  Spacer()
  HStack(spacing: 8) {
    Button("Add", systemImage: "plus").buttonStyle(.glass).labelStyle(.iconOnly).frame(width: 44, height: 44)
    AddressField {
      Text("iMessage").foregroundStyle(.secondary)
      Spacer()
      Image(systemName: "mic")
    }
    .frame(width: 289, height: 40)
  }
  .padding(.horizontal, 16)
  .padding(.vertical, 8)
}
```

## The iPad Home Screen

```mockitdown source="true" device="tablet" title="iPad Home Screen" appearance="both"
// The iPad home screen on iPadOS 26: the battery, Reminders, Calendar and Weather widgets, the system's apps in rows
// of six, the page dots and the glass Dock over the wallpaper, which runs behind the status bar.
import SwiftUI

HomeScreen {
  HStack(alignment: .top, spacing: 32) {
    VStack(spacing: 14) {
      HomeWidget("Batteries") {
        HStack(spacing: 14) {
          VStack(spacing: 4) {
            Gauge(value: 0.81, currentValueLabel: { Image(systemName: "apple.symbol.ipad") })
              .gaugeStyle(.accessoryCircularCapacity)
              .tint(.green)
            Text("81%").font(.footnote).bold()
          }
          VStack(spacing: 4) {
            Gauge(value: 1.0, currentValueLabel: { Image(systemName: "apple.symbol.iphone") })
              .gaugeStyle(.accessoryCircularCapacity)
              .tint(.green)
            Text("100%").font(.footnote).bold()
          }
          VStack(spacing: 4) {
            Gauge(value: 0.64, currentValueLabel: { Image(systemName: "pencil") })
              .gaugeStyle(.accessoryCircularCapacity)
              .tint(.green)
            Text("64%").font(.footnote).bold()
          }
        }
      }
      .variant(.glass)
      .frame(width: 310, height: 153)
      HomeWidget("Reminders") {
        Text("2").font(.title2).bold()
        Text("Reminders").font(.footnote).bold().foregroundStyle(.orange)
        Spacer()
        Text("Pack the guide book").font(.footnote)
        Text("Return library books").font(.footnote)
      }
      .frame(width: 310, height: 153)
    }
    HomeWidget("Calendar") {
      Text("MONDAY").font(.caption).bold().foregroundStyle(.red)
      Text("23").font(.largeTitle).fontWeight(.regular)
      Spacer()
      Text("Design review").font(.subheadline).bold()
      Text("11:00 – 11:45 AM").font(.footnote).foregroundStyle(.secondary)
      Divider()
      Text("Lunch with Ana").font(.subheadline).bold()
      Text("12:30 – 1:30 PM").font(.footnote).foregroundStyle(.secondary)
      Divider()
      Text("Pack for Porto").font(.subheadline).bold()
      Text("6:00 PM").font(.footnote).foregroundStyle(.secondary)
    }
    .frame(width: 310, height: 320)
    HomeWidget("Weather") {
      HStack(alignment: .top) {
        VStack(alignment: .leading, spacing: 0) {
          Text("Porto").font(.headline)
          Text("18°").font(.largeTitle).fontWeight(.light)
        }
        Spacer()
        VStack(alignment: .trailing, spacing: 2) {
          Image(systemName: "apple.weather.partly.cloudy")
          Text("H:20° L:12°").font(.footnote).bold()
        }
      }
      Spacer()
      HStack {
          VStack(spacing: 3) {
            Text("10AM").font(.caption2)
            Image(systemName: "apple.weather.sunny")
            Text("18°").font(.footnote).bold()
          }
          Spacer()
          VStack(spacing: 3) {
            Text("11AM").font(.caption2)
            Image(systemName: "apple.weather.sunny")
            Text("19°").font(.footnote).bold()
          }
          Spacer()
          VStack(spacing: 3) {
            Text("12PM").font(.caption2)
            Image(systemName: "apple.weather.partly.cloudy")
            Text("20°").font(.footnote).bold()
          }
          Spacer()
          VStack(spacing: 3) {
            Text("1PM").font(.caption2)
            Image(systemName: "apple.weather.partly.cloudy")
            Text("20°").font(.footnote).bold()
          }
          Spacer()
          VStack(spacing: 3) {
            Text("2PM").font(.caption2)
            Image(systemName: "apple.weather.sunny")
            Text("19°").font(.footnote).bold()
          }
      }
      Spacer()
      Text("Partly cloudy until the evening.").font(.footnote)
    }
    .variant(.weather)
    .frame(width: 310, height: 320)
  }
  Spacer()
  HomeGrid {
    AppIcon("FaceTime", systemImage: "apple.facetime")
    AppIcon("Files", systemImage: "apple.files")
    AppIcon("Reminders", systemImage: "apple.reminders").badge(2)
    AppIcon("Maps", systemImage: "apple.maps")
    AppIcon("Home", systemImage: "apple.home")
    AppIcon("Camera", systemImage: "apple.camera")
    AppIcon("App Store", systemImage: "apple.app.store")
    AppIcon("Books", systemImage: "apple.books")
    AppIcon("Podcasts", systemImage: "apple.podcasts")
    AppIcon("TV", systemImage: "apple.tv")
    AppIcon("News", systemImage: "apple.news")
    AppIcon("Settings", systemImage: "apple.system.settings")
  }
  Spacer()
  HStack(spacing: 9) {
    Circle().fill(.white).frame(width: 7, height: 7)
    Circle().fill(.white).frame(width: 7, height: 7).opacity(0.4)
    Circle().fill(.white).frame(width: 7, height: 7).opacity(0.4)
  }
  Spacer()
  HomeDock {
    AppIcon("Phone", systemImage: "apple.phone")
    AppIcon("Messages", systemImage: "apple.messages").badge(2)
    AppIcon("Safari", systemImage: "apple.safari")
    AppIcon("Music", systemImage: "apple.music")
    AppIcon("Mail", systemImage: "apple.mail")
    AppIcon("Calendar", systemImage: "apple.calendar")
    AppIcon("Notes", systemImage: "apple.notes")
    AppIcon("Photos", systemImage: "apple.photos")
  }
}
```

## Apple Watch

The device form `watch` (208 × 248 points, the 46 mm Apple Watch) draws watchOS 26 on the watch's black display in
both appearances, the case and the Digital Crown around it: the navigation title stands under the time,
a `List`'s rows are separate platters, a `Button` is a full-width capsule, a `Toggle` a platter with its switch, a
`Picker` a wheel, a `TabView` vertical pages with their indicator beside the Digital Crown, and the text takes
watchOS's sizes (Large Title 40 · Title 38 · Title 2 30 · Title 3 20 · Headline 17 semibold · Body 17 · Caption 16 ·
Caption 2 15 · Footnote 14).

A `.borderedProminent` button is filled with the tint, watchOS's green unless `.tint(…)` sets another. The back button
(`NavigationStack(back: true)`) and the toolbar's items are glass circles in the display's corners
(`.topBarLeading`, `.topBarTrailing`, `.bottomBar`), and the time and title make room for them. A
`NavigationSplitView` shows its sidebar alone. `.containerBackground(.blue.gradient, for: .navigation)` tints the display
behind the content.

`WatchFace`, `Complication` (`.circular`, `.rectangular`, `.corner`, `.inline`) and `SmartStack` draw the system's own
screens. A `Gauge` in a complication is drawn as watchOS draws it: `.accessoryCircular` an open arc with a marker,
`.accessoryCircularCapacity` a closed ring, `.accessoryLinearCapacity` a bar, in the colours of `.tint(…)` or
`.tint(Gradient(colors: […]))`. `WatchFace(…).variant(.infograph)` is an analogue dial with its hands at the face's time.

```mockitdown source="true" device="watch" title="Outdoor Run" appearance="both"
// A workout app on Apple Watch (watchOS 26): the elapsed time large in yellow, then the heart rate, the energy,
// the distance and the pace, one of the workout's pages (the indicator beside the Digital Crown). The title
// stands under the time, in the accent colour.
import SwiftUI

TabView {
  Tab("Metrics", systemImage: "figure.run") {
    NavigationStack {
      VStack(alignment: .leading, spacing: 2) {
        Text("0:24:07.15").font(.system(size: 30)).bold().foregroundStyle(.yellow)
        HStack(spacing: 4) {
          Text("142").font(.title3).bold()
          Image(systemName: "heart.fill").foregroundStyle(.red)
          Text("BPM").font(.caption2).foregroundStyle(.secondary)
        }
        HStack(spacing: 4) {
          Text("236").font(.title3).bold()
          Text("ACTIVE CAL").font(.caption2).foregroundStyle(.secondary)
        }
        HStack(spacing: 4) {
          Text("4.21").font(.title3).bold()
          Text("KM").font(.caption2).foregroundStyle(.secondary)
        }
        HStack(spacing: 4) {
          Text("5'44\"").font(.title3).bold()
          Text("/KM AVG").font(.caption2).foregroundStyle(.secondary)
        }
        Spacer()
      }
      .padding(.horizontal, 12)
      .navigationTitle("Outdoor Run")
    }
  }
  Tab("Controls", systemImage: "pause") { Text("Pause") }
  Tab("Now Playing", systemImage: "music.note") { Text("Now Playing") }
}
.tabViewStyle(.verticalPage)
```

```mockitdown source="true" device="watch" title="Ferry"
// A question pushed from a list: the close button in the top leading corner, the display tinted, the primary
// action filled with watchOS's green.
import SwiftUI

NavigationStack {
  VStack(spacing: 6) {
    Text("18:40 to Heron Island").font(.headline)
    Text("2 seats left")
    Button("Book") {}.buttonStyle(.borderedProminent)
    Button("Later sailing") {}
  }
  .toolbar {
    ToolbarItem(placement: .cancellationAction) { Button("Close", systemImage: "xmark") {} }
  }
  .containerBackground(.indigo.gradient, for: .navigation)
}
```

```mockitdown source="true" device="watch" title="Infograph face"
// The analogue face: gauges on the dial and along its corners.
import SwiftUI

WatchFace("10:09") {
  Complication("Air quality") {
    Gauge(value: 0.28, label: "AQI", currentValueLabel: "42")
      .gaugeStyle(.accessoryCircular)
      .tint(Gradient(colors: [.green, .yellow, .orange, .red, .purple]))
  }
  Complication("Battery") {
    Gauge(value: 0.8, label: "Battery", currentValueLabel: "80").gaugeStyle(.accessoryCircularCapacity).tint(.green)
  }
  Complication("UV") { Text("3") }
  Complication("Timer") {
    Gauge(value: 0.5, label: "", currentValueLabel: "14:59").gaugeStyle(.accessoryLinearCapacity).tint(.orange)
  }
  .variant(.corner)
  Complication("Temperature") {
    Text("18°")
    Gauge(value: 0.7, label: "").gaugeStyle(.accessoryLinearCapacity).tint(Gradient(colors: [.green, .yellow, .orange]))
  }
  .variant(.corner)
}
.variant(.infograph)
```

## Apple Vision Pro

The device form `vision` (1280 × 720 points, visionOS's default window) draws a visionOS 26 window of glass over a
drawn room, the close button and the window bar below it, the text white in both appearances (the room is darker in
dark appearance). Controls are raised glass (buttons, the selected row) or recessed glass (text fields, a list's
rows); a `NavigationSplitView`'s sidebar is darker glass; a root `TabView` is the tab bar ornament outside the
window's leading edge, and the `.bottomBar` or `.bottomOrnament` toolbar an ornament overlapping its bottom edge.
Text takes visionOS's sizes (Large Title 29 bold · Title 26 · Title 2 22 · Title 3 19 · Body 17). `Ornament`
(`.bottom`, `.top`, `.leading`, `.trailing`) and `VolumeView` are visionOS's own; with `HomeScreen` and `HomeGrid`
the window gives way to the Home View, which the gallery shows.

```mockitdown source="true" device="vision" title="Library"
// A photo library on Apple Vision Pro (visionOS 26): the window of glass over the room, the tab bar as an
// ornament outside its leading edge, the library's photos in a grid, and the toolbar ornament at its bottom edge
// choosing Years, Months or All. The photos are drawn shapes.
import SwiftUI

TabView {
  Tab("Library", systemImage: "photo.on.rectangle") {
    NavigationStack {
      ScrollView {
        LazyVGrid(columns: 6, spacing: 4) {
          RoundedRectangle(cornerRadius: 6).fill(.orange).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.teal).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.green).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.indigo).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.yellow).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.cyan).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.pink).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.blue).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.mint).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.brown).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.purple).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.red).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.teal).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.orange).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.gray).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.green).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.indigo).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.yellow).frame(height: 150)
        }
        .padding(.horizontal, 28)
      }
      .navigationTitle("Library")
      .toolbar {
        ToolbarItem(placement: .topBarTrailing) { Button("Select") {} }
        ToolbarItem(placement: .topBarTrailing) { Button("Search", systemImage: "magnifyingglass") {} }
        ToolbarItem(placement: .bottomOrnament) {
          Picker("Show", selection: "All Photos") { Text("Years"); Text("Months"); Text("All Photos") }.pickerStyle(.segmented)
        }
      }
    }
  }
  Tab("Collections", systemImage: "rectangle.stack") { Text("Collections") }
  Tab("Spatial", systemImage: "cube") { Text("Spatial") }
  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }
}
```

## Apple TV

The device form `tv` (1920 × 1080 points) draws tvOS 26's full screen, without a window or status bar, its content
inset by the safe area (60 points at the top and bottom, 80 at the sides), in the mockup's appearance. Every control
is focusable: buttons are capsules and a list's rows separate rounded rows on a translucent fill, a `Toggle` a row
reading On or Off (or the words of `onText:` and `offText:`), and the one view carrying `.focused()` is drawn focused,
raised, enlarged and white with its shadow; a focused poster or app tile keeps its artwork and catches a light from
above. A `TabView` is the tab bar at the top centre, a tab's symbol beside its title, a horizontal `ScrollView` a shelf running on past the screen's
trailing edge, and text takes tvOS's sizes (Title 1 76 · Title 2 57 · Title 3 48 · Headline 38 · Body 29 · Caption
25). `Shelf`, `PosterCard` (`.poster`, `.landscape`) and `TopShelf` are tvOS's own; with `HomeScreen`, `HomeDock` and
`HomeGrid` the screen becomes the Home Screen, its wallpaper light or dark with the appearance and the apps' artwork as
wide tiles, which the gallery shows.

```mockitdown source="true" device="tv" title="Films"
// A film library on Apple TV (tvOS 26): the tab bar at the top centre, a shelf of films to continue and a shelf of
// posters with one focused, raised and enlarged with its shadow, its title moving down with it. The posters are drawn
// shapes; the films are invented.
import SwiftUI

TabView {
  Tab("Home", systemImage: "house") {
    ScrollView {
      VStack(alignment: .leading, spacing: 0) {
        Shelf("Continue Watching") {
          PosterCard("Harbour Lights", subtitle: "S2, E4 · 18 min left") {
            Circle().fill(.orange).frame(width: 120, height: 120)
          }
          .variant(.landscape).tint(.indigo)
          PosterCard("The Long Field", subtitle: "1 h 12 min left") {
            Image(systemName: "sun.max")
          }
          .variant(.landscape).tint(.green)
          PosterCard("Night Train", subtitle: "S1, E7 · 32 min left") {
            Image(systemName: "moon")
          }
          .variant(.landscape).tint(.purple)
          PosterCard("Paper Kites", subtitle: "Start watching") {
            Image(systemName: "paperplane")
          }
          .variant(.landscape).tint(.teal)
        }
        Shelf("Films") {
          PosterCard("Northern Lights") { Image(systemName: "sparkles") }.tint(.teal)
          PosterCard("The Quiet Summit", subtitle: "Drama · 2026") { Image(systemName: "star.fill") }.tint(.orange).focused()
          PosterCard("Salt and Iron") { Image(systemName: "bolt") }.tint(.red)
          PosterCard("Weather Station") { Image(systemName: "cloud") }.tint(.blue)
          PosterCard("A Year of Rain") { Image(systemName: "globe") }.tint(.indigo)
          PosterCard("Lighthouse") { Image(systemName: "lightbulb") }.tint(.yellow)
          PosterCard("Long Way Home") { Image(systemName: "map") }.tint(.brown)
        }
      }
    }
  }
  Tab("Films", systemImage: "video") { Text("Films") }
  Tab("TV Shows", systemImage: "play") { Text("TV Shows") }
  Tab("Library", systemImage: "square.grid.2x2") { Text("Library") }
  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }
}
```

## Sign in

A single-screen sign-in with rounded-border fields, a large prominent button and the Sign in with
Apple button.

```mockitdown source="true" title="Sign in"
import SwiftUI

VStack(spacing: 14) {
  Spacer()
  Image(systemName: "bolt.fill")
    .font(.system(size: 40))
    .foregroundStyle(.white)
    .frame(width: 84, height: 84)
    .background(.indigo)
    .clipShape(.rect(cornerRadius: 20))
  Text("Welcome back").font(.largeTitle).bold()
  Text("Sign in to sync your notes across all your devices.")
    .foregroundStyle(.secondary)
    .multilineTextAlignment(.center)
  VStack(spacing: 10) {
    TextField("Email", text: "alex@example.com").textFieldStyle(.roundedBorder)
    SecureField("Password", text: "").textFieldStyle(.roundedBorder).state(.focused)
  }
  .padding(.top, 12)
  Button("Sign In")
    .buttonStyle(.borderedProminent)
    .controlSize(.large)
    .frame(maxWidth: .infinity)
  Text("or").font(.footnote).foregroundStyle(.secondary)
  SignInWithAppleButton().frame(maxWidth: .infinity)
  Spacer()
  Link("Forgot password?", destination: "https://example.com/reset")
}
.padding(.horizontal, 24)
.padding(.bottom, 16)
```

## Settings

The iPhone Settings app: a searchable inset-grouped list, an account row, and rows with tinted
icon squares (`iconColor:`), values, chevrons and switches.

```mockitdown source="true" appearance="both" title="Settings"
import SwiftUI
import "swiftui/components"

NavigationStack {
  List {
    Section {
      NavigationLink("Alex Morgan", subtitle: "Apple Account, iCloud, and more",
                     image: "assets/images/avatar-2.svg")
    }
    Section {
      SettingsToggle(title: "Airplane Mode", icon: "airplane", color: .orange)
      SettingsRow(title: "Wi-Fi", icon: "wifi", color: .blue, value: "Home")
      SettingsRow(title: "Cellular", icon: "antenna.radiowaves.left.and.right", color: .green)
      SettingsRow(title: "Personal Hotspot", icon: "personalhotspot", color: .green, value: "Off")
      SettingsRow(title: "Battery", icon: "battery.100", color: .green)
    }
    Section {
      SettingsRow(title: "General", icon: "gear", color: .gray)
      SettingsRow(title: "Accessibility", icon: "accessibility", color: .blue)
      SettingsRow(title: "Camera", icon: "camera.fill", color: .gray)
      SettingsRow(title: "Search", icon: "magnifyingglass", color: .gray)
    }
    Section {
      SettingsRow(title: "Notifications", icon: "bell.badge.fill", color: .red)
      SettingsToggle(title: "Do Not Disturb", icon: "moon.fill", color: .indigo, isOn: true)
      SettingsRow(title: "Screen Time", icon: "hourglass", color: .indigo)
    }
  }
  .navigationTitle("Settings")
  .searchable(text: "", prompt: "Search")
}
```

## List → detail

An inset-grouped navigation list with thumbnails and an open sort `Menu`, then the detail screen
it pushes: an inline title, a glass back button, a `Map`, a segmented `Picker`, `LabeledContent`
rows — and the iOS alert raised by "Delete Trip".

```mockitdown title="Trips"
import SwiftUI
import "swiftui/components"

NavigationStack {
  List {
    Section("Upcoming") {
      TripRow(name: "Lisbon", dates: "Mar 12 – 18", photo: "assets/images/photo-1.svg", nights: 6)
      TripRow(name: "Kyoto", dates: "Apr 3 – 14", photo: "assets/images/photo-2.svg", nights: 11)
    }
    Section("Past") {
      TripRow(name: "Reykjavík", dates: "Oct 2 – 6, 2025", photo: "assets/images/photo-3.svg", nights: 4)
      TripRow(name: "Lake Como", dates: "Jul 20 – 27, 2025", photo: "assets/images/photo-4.svg", nights: 7)
      TripRow(name: "Marrakesh", dates: "Feb 9 – 13, 2025", photo: "assets/images/photo-5.svg", nights: 4)
    }
  }
  .navigationTitle("Trips")
  .toolbar {
    ToolbarItem(placement: .topBarLeading) { EditButton() }
    ToolbarItemGroup(placement: .topBarTrailing) {
      Menu(systemImage: "arrow.up.arrow.down", open: true) {
        Button("Date", systemImage: "calendar", checked: true)
        Button("Name", systemImage: "list.bullet", checked: false)
        Button("Length", systemImage: "clock", checked: false)
        Divider()
        Button("Show Past Trips", systemImage: "eye", checked: true)
      }
      Button(systemImage: "plus")
    }
  }
}
```

```mockitdown title="Trip detail"
import SwiftUI

NavigationStack(back: "Trips") {
  List {
    Section {
      Map("Lisbon").frame(height: 190)
    }
    Section {
      Picker("View", selection: "Itinerary") {
        Text("Itinerary"); Text("Stays"); Text("Notes")
      }
      .pickerStyle(.segmented)
      LabeledContent("Dates", value: "Mar 12 – 18")
      LabeledContent("Flight", value: "TP 1351 · 08:40")
      LabeledContent("Hotel", value: "Casa do Bairro")
      NavigationLink("Day plans", systemImage: "list.bullet", detail: "6")
    }
    Section {
      Toggle("Share with travel companions", isOn: true)
      DatePicker("Reminder", selection: "2026-03-10")
    } footer: {
      Text("Companions can see the itinerary and add notes.")
    }
    Section {
      Button("Delete Trip", role: .destructive)
    }
  }
  .navigationTitle("Lisbon")
  .navigationBarTitleDisplayMode(.inline)
  .toolbar {
    ToolbarItem(placement: .topBarTrailing) { ShareLink(item: "trip").labelStyle(.iconOnly) }
  }
  .alert("Delete Trip?", isPresented: true) {
    Button("Cancel", role: .cancel)
    Button("Delete", role: .destructive)
  } message: {
    Text("“Lisbon” and its day plans will be removed from all your devices.")
  }
}
```

## Tab app

A Music-style app: a `TabView` of `Tab`s with the floating Liquid Glass tab bar, horizontally
scrolling artwork and a list underneath.

```mockitdown appearance="both" title="Listen Now"
import SwiftUI

TabView {
  Tab("Home", systemImage: "house.fill") {
    NavigationStack {
      ScrollView {
        VStack(alignment: .leading, spacing: 10) {
          Text("Top Picks for You").font(.title2).bold()
          ScrollView(.horizontal) {
            HStack(spacing: 12) {
              ForEach([("Morning Mix", "photo-1"), ("Focus", "photo-2"), ("Road Trip", "photo-3")]) { name, pic in
                VStack(alignment: .leading, spacing: 6) {
                  Image("assets/images/\(pic).svg").resizable().scaledToFill()
                    .frame(width: 168, height: 168).cornerRadius(12)
                  Text(name).font(.subheadline)
                  Text("Apple Music").font(.footnote).foregroundStyle(.secondary)
                }
              }
            }
          }
          HStack {
            Text("Recently Played").font(.title2).bold()
            Spacer()
            Button("See All")
          }
          .padding(.top, 8)
          Row("Golden Hour", subtitle: "Album · Lumen", image: "assets/images/photo-4.svg") {
            Image(systemName: "ellipsis").foregroundStyle(.secondary)
          }
          Row("Night Drive", subtitle: "Playlist · 42 songs", image: "assets/images/photo-5.svg") {
            Image(systemName: "ellipsis").foregroundStyle(.secondary)
          }
        }
        .padding(.horizontal, 16)
      }
      .navigationTitle("Home")
      .toolbar { ToolbarItem(placement: .topBarTrailing) { Button(systemImage: "person.crop.circle") } }
    }
  }
  Tab("New", systemImage: "square.grid.2x2.fill") { Text("New") }
  Tab("Radio", systemImage: "dot.radiowaves.left.and.right") { Text("Radio") }
  Tab("Library", systemImage: "music.note.list") { Text("Library") }.badge(2)
  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }
}
```

## Health dashboard

Summary tiles built from a reusable `MetricCard` (a `GroupBox`), with `Gauge`s, a `BarMark` chart, a
line chart and a linear-capacity gauge, on the grouped background.

```mockitdown source="true" title="Summary"
import SwiftUI
import "swiftui/components"

NavigationStack {
  ScrollView {
    VStack(spacing: 14) {
      MetricCard(title: "Activity", icon: "flame.fill", color: .red, value: "412",
                 unit: "/ 600 kcal", caption: "9:41") {
        HStack(spacing: 20) {
          Gauge(value: 0.69, label: { Text("Move") }, currentValueLabel: { Text("69%") }).tint(.red)
          Gauge(value: 0.83, label: { Text("Exercise") }, currentValueLabel: { Text("25") }).tint(.green)
          Gauge(value: 0.5, label: { Text("Stand") }, currentValueLabel: { Text("6") }).tint(.cyan)
        }
        .frame(maxWidth: .infinity)
      }
      MetricCard(title: "Steps", icon: "figure.walk", color: .orange, value: "8,214",
                 unit: "steps", caption: "Today") {
        BarMark(values: [4.2, 6.8, 5.1, 9.4, 7.7, 3.2, 8.2],
                labels: ["M", "T", "W", "T", "F", "S", "S"], height: 120).tint(.orange)
      }
      MetricCard(title: "Heart Rate", icon: "heart.fill", color: .pink, value: "64",
                 unit: "BPM", caption: "2 min ago") {
        LineMark(values: [72, 68, 75, 64, 70, 66, 62, 64], height: 70).tint(.pink)
      }
      MetricCard(title: "Sleep", icon: "bed.double.fill", color: .mint, value: "7 h 22 min",
                 caption: "Last night") {
        Gauge(value: 0.92, label: { Text("Goal 8 h") }).gaugeStyle(.linearCapacity).tint(.mint)
      }
    }
    .padding(.horizontal, 16)
  }
  .navigationTitle("Summary")
  .toolbar { ToolbarItem(placement: .topBarTrailing) { Button(systemImage: "person.crop.circle") } }
}
```

## Sheet

A calendar screen with the graphical `DatePicker`, presenting a "New Event" sheet whose `Form`
uses a text field, switches, compact date pickers, a navigation-link `Picker`, a `ColorPicker`
and a `Stepper`.

```mockitdown title="New Event"
import SwiftUI

NavigationStack {
  VStack(alignment: .leading, spacing: 16) {
    DatePicker("Date", selection: "2026-11-24", events: ["2026-11-27", "2026-11-30"])
      .datePickerStyle(.graphical)
    Text("Tuesday, November 24").font(.headline)
    Row("Design review", subtitle: "10:00 – 11:00 · Room 4", systemImage: "circle.fill")
  }
  .padding(.horizontal, 16)
  .navigationTitle("November")
  .sheet(isPresented: true) {
    NavigationStack {
      Form {
        Section {
          TextField("Title", text: "Team offsite")
          TextField("Location or Video Call", text: "")
        }
        Section {
          Toggle("All-day", isOn: false)
          DatePicker("Starts", selection: "2026-11-27 09:00")
          DatePicker("Ends", selection: "2026-11-27 17:00")
          Picker("Repeat", selection: "Never") { Text("Never"); Text("Weekly") }
            .pickerStyle(.navigationLink)
        }
        Section {
          ColorPicker("Calendar Color")
          Stepper("Guests", value: 12)
        }
      }
      .navigationTitle("New Event")
      .navigationBarTitleDisplayMode(.inline)
      .toolbar {
        ToolbarItem(placement: .cancellationAction) { Button(systemImage: "xmark") }
        ToolbarItem(placement: .confirmationAction) {
          Button(systemImage: "checkmark").buttonStyle(.borderedProminent)
        }
      }
    }
  }
}
```

## Empty state and action sheet

A `ContentUnavailableView` for an empty folder, a `TipView`, glass bottom-bar items, and a
`.confirmationDialog` presented as the iOS action sheet.

```mockitdown appearance="both" title="Empty folder"
import SwiftUI

NavigationStack(back: "Folders") {
  VStack {
    TipView("Pin your favourite notes", message: "Swipe right on a note to keep it at the top.")
    ContentUnavailableView("No Notes", systemImage: "note.text",
                           description: Text("Notes you add to this folder appear here.")) {
      Button("New Note").buttonStyle(.bordered)
    }
  }
  .padding(.horizontal, 16)
  .navigationTitle("Recipes")
  .toolbar {
    ToolbarItem(placement: .topBarTrailing) { Button(systemImage: "ellipsis") }
    ToolbarItem(placement: .bottomBar) { Text("0 Notes") }
    ToolbarItem(placement: .bottomBar) { Button(systemImage: "square.and.pencil") }
  }
  .confirmationDialog("Delete “Recipes”?", isPresented: true) {
    Button("Delete Folder", role: .destructive)
    Button("Move Notes to “Notes”")
    Button("Cancel", role: .cancel)
  } message: {
    Text("The folder will be moved to Recently Deleted.")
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
