# SwiftUI for iOS and iPadOS

The `swiftui` pack imitates **SwiftUI** in the Liquid Glass generation; this page shows it on **iOS 26 and iPadOS 26**:
the SF Pro type stack with the Dynamic Type sizes (Large Title 34 · Title 28 · Title 2 22 ·
Title 3 20 · Headline 17 semibold · Body 17 · Callout 16 · Subheadline 15 · Footnote 13 · Caption 12 ·
Caption 2 11), the system colours (`systemBlue` `#007AFF` / `#0A84FF`, `systemGroupedBackground`
`#F2F2F7` / black, label / secondaryLabel / tertiaryLabel, separators), inset-grouped lists with
rounded sections, a large-title navigation bar whose buttons sit in glass capsules, the floating glass
tab bar, 51 × 31 green switches, capsule segmented controls and sliders, the iOS alert and action
sheet, sheets with a grabber and glass context menus.

How the iPhone brought multi-touch to phones, the App Store and the iPad, and how iOS turned flat and then to Liquid
Glass, is told on the History page [Touch](../history/touch.md#the-iphone-and-multi-touch).

The pack's five platforms share one import, `import SwiftUI` ([how a pack is selected](../tour.md#choosing-a-pack)).
The iPhone is what a [fence](../installation.md#fence-attributes) draws when it names nothing else (`platform="ios"` or `device="phone"`); `device="tablet"` is
the iPad, with a floating sidebar and a top tab bar. Every element and variant offered for iOS and iPadOS is on the
[reference page](../reference/swiftui.md), and every example in the
[gallery](https://bbogovich.github.io/mockitdown/gallery/#pack=swiftui&platform=ios). The other platforms have pages of their own:

| Platform | How to choose it | What its page shows |
|---|---|---|
| [macOS](swiftui-macos.md) | `platform="macos"`, or `device="desktop"` or `"wide"` | [The macOS desktop](swiftui-macos.md#the-macos-desktop){ #the-macos-desktop }, [Applications running on the Mac](swiftui-macos.md#applications-running-on-the-mac){ #applications-running-on-the-mac }, [Mac mail](swiftui-macos.md#mac-mail){ #mac-mail }, [Mac menu bar](swiftui-macos.md#mac-menu-bar){ #mac-menu-bar }, the Mac's controls, a settings window and a document app |
| [watchOS](swiftui-watchos.md) | `platform="watchos"` or `device="watch"` | [Apple Watch](swiftui-watchos.md){ #apple-watch }: apps, a notification, Now Playing and a watch face |
| [visionOS](swiftui-visionos.md) | `platform="visionos"` or `device="vision"` | [Apple Vision Pro](swiftui-visionos.md){ #apple-vision-pro }: a window of glass and the Home View |
| [tvOS](swiftui-tvos.md) | `platform="tvos"` or `device="tv"` | [Apple TV](swiftui-tvos.md){ #apple-tv }: a film library and the Home Screen |

The mockup syntax is SwiftUI, so the element names are SwiftUI's own, the same on every platform: `NavigationStack`,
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

`.badge(_:)` on a row of a `List` (`Text("Inbox").badge(4)`, a `Label`) is the row's count: its number in the secondary
text colour at the row's end, without a capsule, as Apple's
[documentation of `badge(_:)`](https://developer.apple.com/documentation/swiftui/view/badge(_:)-8adyq) shows it in a list ("Badges
appear in list rows, tab bars, toolbar items, and menus", checked 2026-12-21); on a tab and an app icon it stays the red
capsule. On a button it hangs over the corner of the button's box; in the glass capsule that groups an iPad's or a Mac's
toolbar buttons it stands inside its button, after the symbol, and the button widens to hold it, so the capsule keeps its
even spacing.

The custom components used below (`SettingsRow`, `SettingsToggle`, `TripRow`, `MetricCard`) live in
[`mockups/swiftui/components.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/swiftui/components.mockitdown) and are [imported](../components.md#importing-a-component-library) with
`import "swiftui/components"`.

The pack also draws the systems themselves, for mockups of apps where people use them: here the **iOS 26** and
**iPadOS 26** Home Screens with their widgets. The wallpapers, the Apple logo (`Image(systemName: "apple.logo")` or
`AppleLogo()`) and the icons of the apps, folders and documents (`"apple.safari"`, `"apple.folder"`,
`"apple.document.pdf"` …) are drawn in the pack's own files, never copied pictures (see the trademarks notice on the
[reference page](../reference/swiftui.md)); every person, file, message and web page is invented. The gallery also
shows Safari on the iPhone.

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
