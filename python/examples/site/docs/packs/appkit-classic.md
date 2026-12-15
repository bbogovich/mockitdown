# AppKit (macOS 14)

The **appkit-classic** pack imitates Mac applications built with **AppKit** as **macOS 14 Sonoma** draws them, before
Liquid Glass: windows with 10-point corners and the traffic lights, the unified title bar and toolbar whose items are
plain icons over a hairline, translucent sidebars, 22-point controls with 13-point text in the system font, the
system blue as the accent colour, and the translucent menu bar. Macs on macOS 13 Ventura and macOS 15 Sequoia draw
their windows and controls the same way but for details, so the pack stands for all three; the `swiftui` pack draws
macOS 26.

[Select it](../tour.md#choosing-a-pack) with `import AppKit` (also `Cocoa`, `AppKitClassic`) or
`pack="appkit-classic"` on the fence. Elements use AppKit's class names: `NSWindow`, `NSToolbar`, `NSToolbarItem`,
`NSSplitView`, `NSSourceList`, `NSOutlineView` with `NSOutlineItem`, `NSTableView` with `NSTableColumn` and
`NSTableRow` (`sortColumn:`, `.variant(.alternating)`), `NSBox`, `NSTabView` with `NSTabViewItem`, `NSButton`
(`.push`, `.default`, `.help`, `.disclosure`, `.gradient`, `.bevel`, `.inline`, `.recessed`), `NSSwitch`,
`NSPopUpButton`, `NSPullDownButton`, `NSComboBox`, `NSSegmentedControl`, `NSSearchField`, `NSTokenField`,
`NSSecureTextField`, `NSTextField`, `NSTextView`, `NSStepper`, `NSSlider`, `NSLevelIndicator`,
`NSProgressIndicator`, `NSColorWell`, `NSDatePicker`, `NSPathControl`, `NSRuleEditor`, `NSBrowser`, `NSPopover`,
`NSAlert`, `NSSheet`, `NSPanel`, `NSInspector`, `NSMenu` with `NSMenuItem`, `NSStatusItem`, `NSImageView`,
`NSVisualEffectView` and `NSScroller` — `mockitdown elements appkit-classic` lists them all. The SwiftUI names of the
core vocabulary work too, so a SwiftUI mockup shows Sonoma's controls here and macOS 26's in `swiftui`.
`.inactive()` draws a window or a control as it is in a window that is not the key window.

The pack also draws **macOS 14** itself: the desktop with its picture (rolling hills drawn in the stylesheet, never
Apple's picture), the menu bar with the Apple logo, the Dock, and the icons of the Finder, its folders, disks and
documents and of the applications in the Dock (`"appkit.finder"`, `"appkit.folder"`, `"appkit.drive.internal"`,
`"appkit.document.pdf"` …). The logo and icons are drawn anew in the pack's own files (see the trademarks notice on
the [reference page](../reference/appkit-classic.md)); every file and name is invented.

## The macOS 14 desktop

The Finder in front, Documents in list view: the source list under the traffic lights, the toolbar's plain icons,
the columns sorted by name, alternating rows and the selected row in the accent colour.

```mockitdown pack="appkit-classic" source="true" chrome="none" title="macOS 14 desktop" appearance="both" height="800"
// The macOS 14 Sonoma desktop on the 1280 x 800 screen: the translucent menu bar with the Apple logo over the drawn
// hills, the Finder frontmost with Documents open in list view (the sidebar under the traffic lights, the toolbar's
// plain icons, sortable columns and alternating rows), Macintosh HD at the top right, and the Dock with the Trash.
import AppKit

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
    MenuBarExtra("battery")
    MenuBarExtra("wifi")
    MenuBarExtra("magnifyingglass")
    MenuBarExtra("switch.2")
    MenuBarClock("Mon Nov 23  9:41 AM")
  }
  DesktopIcon("Macintosh HD", systemImage: "appkit.drive.internal").position(x: 1212, y: 80)
  Window("Documents") {
    HStack(alignment: .top, spacing: 0) {
      NSSourceList(selection: "Documents") {
        Section("Favorites") {
          Label("AirDrop", systemImage: "appkit.airdrop")
          Label("Recents", systemImage: "clock")
          Label("Applications", systemImage: "appkit.applications")
          Label("Desktop", systemImage: "appkit.desktop")
          Label("Documents", systemImage: "appkit.document")
          Label("Downloads", systemImage: "appkit.downloads")
        }
        Section("Locations") {
          Label("Macintosh HD", systemImage: "appkit.drive")
          Label("Network", systemImage: "globe")
        }
      }
      .frame(width: 180)
      VStack(alignment: .leading, spacing: 0) {
        NSToolbar {
          NSToolbarItem("Back", systemImage: "chevron.left")
          NSToolbarItem("Forward", systemImage: "chevron.right")
          Text("Documents")
          Spacer()
          NSToolbarItem("as Icons", systemImage: "square.grid.2x2")
          NSToolbarItem("as List", systemImage: "list.bullet").selected()
          NSToolbarItem("Group", systemImage: "square.grid.3x3")
          NSToolbarItem("Share", systemImage: "square.and.arrow.up")
          NSToolbarItem("Tags", systemImage: "tag")
          NSToolbarItem("Action", systemImage: "ellipsis")
          NSToolbarItem("Search", systemImage: "magnifyingglass")
        }
        NSTableView(sortColumn: "Name", selectedRows: [2]) {
          NSTableColumn("Name")
          NSTableColumn("Date Modified")
          NSTableColumn("Size")
          NSTableColumn("Kind")
          NSTableRow { Label("Field Notes", systemImage: "appkit.folder"); Text("Today at 8:12 AM"); Text("--"); Text("Folder") }
          NSTableRow { Label("Invoices", systemImage: "appkit.folder"); Text("Yesterday at 4:40 PM"); Text("--"); Text("Folder") }
          NSTableRow { Label("Photos of Porto", systemImage: "appkit.folder"); Text("Nov 18, 2026 at 6:05 PM"); Text("--"); Text("Folder") }
          NSTableRow { Label("Budget 2027.numbers", systemImage: "appkit.document.text"); Text("Nov 16, 2026 at 10:22 AM"); Text("312 KB"); Text("Numbers Spreadsheet") }
          NSTableRow { Label("Douro at Dusk.jpeg", systemImage: "appkit.document.image"); Text("Nov 14, 2026 at 7:51 PM"); Text("2.4 MB"); Text("JPEG image") }
          NSTableRow { Label("Floor Plan.pdf", systemImage: "appkit.document.pdf"); Text("Nov 9, 2026 at 3:15 PM"); Text("1.1 MB"); Text("PDF Document") }
          NSTableRow { Label("Itinerary.pdf", systemImage: "appkit.document.pdf"); Text("Nov 2, 2026 at 9:30 AM"); Text("486 KB"); Text("PDF Document") }
          NSTableRow { Label("Reading List.txt", systemImage: "appkit.document.text"); Text("Oct 28, 2026 at 11:02 PM"); Text("4 KB"); Text("Plain Text") }
          NSTableRow { Label("Team Offsite.key", systemImage: "appkit.document.text"); Text("Oct 21, 2026 at 2:47 PM"); Text("8.6 MB"); Text("Keynote Presentation") }
        }
        .variant(.alternating)
      }
      .frame(maxWidth: .infinity)
    }
  }
  .frame(width: 860, height: 470)
  .position(x: 560, y: 340)
  Dock {
    DockItem("Finder", systemImage: "appkit.finder").running()
    DockItem("Launchpad", systemImage: "appkit.launchpad")
    DockItem("Safari", systemImage: "appkit.safari")
    DockItem("Messages", systemImage: "appkit.messages")
    DockItem("Mail", systemImage: "appkit.mail")
    DockItem("Photos", systemImage: "appkit.photos")
    DockItem("Calendar", systemImage: "appkit.calendar")
    DockItem("Notes", systemImage: "appkit.notes")
    DockItem("Music", systemImage: "appkit.music")
    DockItem("TextEdit", systemImage: "appkit.textedit")
    DockItem("Xcode", systemImage: "appkit.xcode")
    DockItem("App Store", systemImage: "appkit.app.store")
    DockItem("System Settings", systemImage: "appkit.system.settings")
    DockSeparator()
    DockItem("Downloads", systemImage: "appkit.folder.downloads")
    DockItem("Trash", systemImage: "appkit.trash")
  }
  .position(x: 640, y: 760)
}
```

## A library window

An `NSSplitView` of a source list, a sortable table and an inspector, under a unified toolbar with a segmented
control and a search field.

```mockitdown pack="appkit-classic" source="true" appearance="both" chrome="none" width="1080" height="560" title="Field Recordings"
import AppKit

NSWindow("Field Recordings") {
  HStack(alignment: .top, spacing: 0) {
    NSSourceList(selection: "Recordings") {
      Section("Library") {
        Label("Recordings", systemImage: "music.note")
        Label("Favorites", systemImage: "star")
        Label("Recently Added", systemImage: "clock")
      }
      Section("Places") {
        Label("Coastline", systemImage: "folder")
        Label("Forest", systemImage: "folder")
        Label("City", systemImage: "folder")
      }
    }
    .frame(width: 190)
    VStack(alignment: .leading, spacing: 0) {
      NSToolbar {
        Text("Recordings")
        Spacer()
        NSSegmentedControl(["All", "Edited", "Raw"], selection: "All")
        NSToolbarItem("Import", systemImage: "square.and.arrow.down")
        NSToolbarItem("Share", systemImage: "square.and.arrow.up")
        NSSearchField("Search").frame(width: 150)
      }
      NSTableView(sortColumn: "Recorded", selectedRows: [1]) {
        NSTableColumn("Title")
        NSTableColumn("Place")
        NSTableColumn("Recorded")
        NSTableColumn("Length")
        NSTableRow { Text("Gulls at low tide"); Text("Coastline"); Text("Nov 21, 2026"); Text("4:12") }
        NSTableRow { Text("Rain on the boardwalk"); Text("Coastline"); Text("Nov 19, 2026"); Text("7:48") }
        NSTableRow { Text("Morning chorus"); Text("Forest"); Text("Nov 16, 2026"); Text("12:05") }
        NSTableRow { Text("Creek under the bridge"); Text("Forest"); Text("Nov 12, 2026"); Text("5:30") }
        NSTableRow { Text("Tram depot at night"); Text("City"); Text("Nov 8, 2026"); Text("9:17") }
        NSTableRow { Text("Market hall"); Text("City"); Text("Nov 3, 2026"); Text("6:44") }
      }
      .variant(.alternating)
    }
    .frame(maxWidth: .infinity)
    NSInspector("Recording") {
      NSTextField("Title", text: "Rain on the boardwalk")
      NSPopUpButton("Place", selection: "Coastline") { Text("Coastline"); Text("Forest"); Text("City") }
      NSTokenField { Tag("rain"); Tag("wood"); Tag("evening") }
      NSLevelIndicator(value: 0.8)
      NSSwitch("Normalize volume", isOn: true)
    }
    .frame(width: 230)
  }
}
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

## Settings

A settings window with an `NSTabView` of `NSBox`es, pop-up buttons, a slider with ticks, check boxes and a colour
well; its help button at the bottom right.

```mockitdown pack="appkit-classic" source="true" width="560" height="460" title="General"
import AppKit

VStack(alignment: .leading, spacing: 16) {
  NSTabView(selection: "General") {
    NSTabViewItem("General") {
      VStack(alignment: .leading, spacing: 12) {
        NSPopUpButton("Default folder", selection: "Recordings") { Text("Recordings"); Text("Desktop") }
        NSComboBox("Sample rate", selection: "48 kHz") { Text("44.1 kHz"); Text("48 kHz"); Text("96 kHz") }
        NSSlider("Input level", value: 0.6, ticks: 9)
        HStack { Text("Waveform colour"); NSColorWell(.teal) }
        Checkbox("Open the last recording at launch", isOn: true)
        Checkbox("Show the level meter in the menu bar", isOn: false)
      }
      .padding(16)
    }
    NSTabViewItem("Recording") { Text("Recording").padding() }
    NSTabViewItem("Advanced") { Text("Advanced").padding() }
  }
  .frame(maxWidth: .infinity)
  HStack {
    Spacer()
    NSButton("Help").variant(.help)
  }
}
.padding(20)
```

## A sheet and an alert

A sheet hangs from below the title bar over its dimmed window; an alert is narrow, centred and shows the
application's icon.

```mockitdown pack="appkit-classic" source="true" width="620" height="380" title="Rain on the boardwalk"
import AppKit

NSTextView(text: "Recorded on the boardwalk at dusk, the rain heavier after the first minute.")
  .padding(12)
NSSheet("Export Recording") {
  NSTextField("Save As", text: "Rain on the boardwalk.m4a").frame(width: 300)
  NSPopUpButton("Format", selection: "AAC") { Text("AAC"); Text("WAV"); Text("FLAC") }
  NSPathControl(["Macintosh HD", "Users", "dana", "Recordings"])
} actions: {
  NSButton("Cancel")
  NSButton("Export").variant(.default)
}
```

```mockitdown pack="appkit-classic" source="true" device="fit" title="Alert"
import AppKit

NSAlert("Delete “Market hall”?", message: "This recording will be deleted immediately. You can’t undo this action.") {
  Button("Cancel", role: .cancel)
  Button("Delete", role: .destructive)
}
```

## The menu bar

`menubar="File"` draws the translucent menu bar above the window, with its File menu open.

```mockitdown pack="appkit-classic" source="true" menubar="File" app="Field Recorder" width="760" height="420" title="Recordings"
import AppKit

NSOutlineView {
  NSOutlineItem("Coastline", systemImage: "folder") {
    NSOutlineItem("Gulls at low tide", systemImage: "music.note")
    NSOutlineItem("Rain on the boardwalk", systemImage: "music.note").selected()
  }
  NSOutlineItem("Forest", systemImage: "folder")
  NSOutlineItem("City", systemImage: "folder")
}
.padding(8)
.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
```

## Controls

```mockitdown pack="appkit-classic" source="true" device="fit" appearance="both" title="Controls"
import AppKit

VStack(alignment: .leading, spacing: 12) {
  HStack { NSButton("Cancel"); NSButton("Save").variant(.default); NSButton("Help").variant(.help); NSButton("Options").variant(.disclosure) }
  HStack { NSSwitch("Wi-Fi", isOn: true); Checkbox("Remember", isOn: true); RadioButton("Daily", isOn: true); RadioButton("Weekly") }
  NSSegmentedControl(["Day", "Week", "Month"], selection: "Week")
  HStack { NSSearchField("Search").frame(width: 180); NSStepper("Copies"); NSDatePicker("Due", selection: "2026-11-23") }
  NSProgressIndicator(value: 0.45).frame(width: 260)
  HStack { NSButton("Add", systemImage: "plus").variant(.gradient); NSButton("Remove", systemImage: "minus").variant(.gradient) }
  NSMenu {
    NSMenuItem("Open", shortcut: "⌘O")
    NSMenuItem("Duplicate", shortcut: "⇧⌘S").selected()
    Divider()
    NSMenuItem("Move to Trash", shortcut: "⌘⌫")
  }
}
.padding(4)
```
