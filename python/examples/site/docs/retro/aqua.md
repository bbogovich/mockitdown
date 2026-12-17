# Mac OS X Aqua (2001)

The **aqua** pack imitates the first **Aqua** interface of **Mac OS X 10.0 Cheetah to 10.2 Jaguar**
(2001–2002), as Cocoa and Carbon applications drew it. Everything is made of *gel*: the clear
lozenge push buttons with their bright upper highlight, the blue gel default button that slowly
pulses, blue gel check boxes, radio buttons and scroll thumbs, pop-up buttons with a blue cap holding
the double arrows, and the red, yellow and green gel window buttons at the left of every title bar.
Window bodies are fine horizontal pinstripes; some applications use **brushed metal** instead. Menus
are translucent white with a blue gel highlight, sheets slide down from a window's title bar instead
of floating free, drawers slide out of a window's side, tab views are gel segments centred on the top
edge of a sunken box, and progress bars are blue gel with moving barber stripes. Type is Lucida Grande
13 pt. The Apple menu is titled with the blue gel Apple logo, drawn in the pack's own stylesheet (see the
trademarks notice on the [reference page](../reference/aqua.md)); every person, song, page and document is
invented.

How Mac OS X brought Aqua, translucency and smooth letters is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#mac-os-x-and-aqua).

The screen is the 1024 × 768 display of the Mac OS X screenshots, in millions of colours, so pictures are
shown as they are. The pack draws its own icons in colour: the Apple logo, the Finder's face, the hard disk,
the CD, folders, documents, the Applications "A", the Trash, the Finder toolbar's places, the Dock's
applications (Mail, iChat, Safari, iTunes, iPhoto, iCal, QuickTime Player, Sherlock, TextEdit, Terminal,
Address Book, System Preferences), Mail's and Safari's toolbar buttons, iTunes's sources and buttons and the
menu extras; other icons are written as their words. Shared examples are drawn with the controls Jaguar had:
a segmented control as radio buttons, a switch as a check box, a search field as a plain rounded field and a
toast as a message box in the middle of the screen.

[Select it](../tour.md#choosing-a-pack) with `import Aqua` (also `MacOSX`, `Cheetah`, `Jaguar`) or `pack="aqua"` on the fence. The
default device is a 720 × 500 document window drawn by the `window` chrome; `device="screen"` (1024 ×
768) gives a whole `Desktop`. The main elements use the Cocoa names: `Window` / `MetalWindow` /
`Panel`, `Sheet`, `Drawer`, `Alert`, `Toolbar` and `ToolbarButton`, `Button` / `DefaultButton` /
`BevelButton` / `RoundButton` / `HelpButton`, `PopUpButton`, `PullDownButton`, `ComboBox`, `CheckBox`,
`RadioButton` / `Matrix`, `TextField`, `SecureTextField`, `SearchField`, `Stepper`, `Slider`,
`ProgressIndicator`, `Spinner`, `TabView` / `TabViewItem`, `SegmentedControl`, `Box`, `ScrollView`,
`TableView`, `OutlineView`, `Browser` / `BrowserColumn` / `BrowserCell`, the desktop's `MenuBar`,
`AppleMenu`, `AppMenu`, `MenuTitle`, `MenuExtra`, `FolderIcon` / `DiskIcon` / `DocumentIcon`,
`PreferenceIcon`, the `Dock` with `DockItem` and `DockSeparator`, iTunes's `SourceList` and `SourceItem`
and Safari's `BookmarksBar` and `Bookmark`. A window given `systemImage:` shows its proxy icon before its
title; `.inactive()` greys a window's buttons, `.running()` marks a Dock application.

Aqua had no dark mode, but it had a second appearance: **Graphite**, which turned every blue and the
three window buttons slate grey for people who found the colour distracting. `appearance: dark`
uses a deepened Graphite: the same gel, darker pinstripes and surfaces, and a graphite Apple logo.

## The Finder

The Finder in front on the Jaguar desktop, the Apple menu pulled down under the blue Apple logo. Macintosh HD
is open in icon view with the Finder toolbar (Back, the View buttons, Computer, Home, Favorites and
Applications), its proxy icon before its title; the hard disk stands at the top of the right edge, and the
Dock runs along the bottom with the Finder running and the Trash at its end.

```mockitdown pack="aqua" source="true" device="screen" chrome="none" title="Mac OS X desktop" appearance="both"
// Mac OS X 10.2 Jaguar on the 1024 x 768 screen: the Finder is the frontmost application, its name in bold after
// the Apple menu, which is pulled down under the blue gel Apple logo. Macintosh HD is open in an icon-view window
// with the Finder toolbar (Back, View and the places Computer, Home, Favorites and Applications), its proxy icon
// before its title; the hard disk sits at the top of the right edge of the blue wave, and the Dock runs along the
// bottom with the Finder running and the Trash at its end.
Desktop {
  MenuBar {
    AppleMenu(open: true) {
      MenuItem("About This Mac")
      MenuItem("Get Mac OS X Software…")
      Divider()
      MenuItem("System Preferences…")
      MenuItem("Dock") {
        MenuItem("Turn Hiding On")
      }
      MenuItem("Location") {
        MenuItem("Automatic")
      }
      Divider()
      MenuItem("Recent Items") {
        MenuItem("TextEdit")
      }
      Divider()
      MenuItem("Force Quit…", shortcut: "⌥⌘⎋")
      Divider()
      MenuItem("Sleep")
      MenuItem("Restart…")
      MenuItem("Shut Down…")
      Divider()
      MenuItem("Log Out…", shortcut: "⇧⌘Q")
    }
    AppMenu("Finder")
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("Go")
    MenuTitle("Window")
    MenuTitle("Help")
    Spacer()
    MenuExtra(icon: "sound")
    MenuExtra(icon: "airport")
    MenuExtra(icon: "battery")
    Text("Tue 9:41 AM")
  }
  DiskIcon("Macintosh HD").position(x: 972, y: 64)
  Window("Macintosh HD", systemImage: "hardDisk") {
    Toolbar {
      ToolbarButton("Back", icon: "goBack")
      VStack(spacing: 2) {
        SegmentedControl(items: [["icon": "iconView"], ["icon": "listView"], ["icon": "columnView"]], selection: 0)
        Text("View").font(.caption)
      }
      Divider()
      ToolbarButton("Computer", icon: "computer")
      ToolbarButton("Home", icon: "home")
      ToolbarButton("Favorites", icon: "favorites")
      ToolbarButton("Applications", icon: "applications")
      Spacer()
    }
    InfoBar("7 items", "3.2 GB available")
    ScrollView {
      VStack(alignment: .leading, spacing: 18) {
        HStack(spacing: 34) {
          FolderIcon("Applications", icon: "applications")
          FolderIcon("Applications (Mac OS 9)")
          FolderIcon("Documents")
          FolderIcon("Library")
        }
        HStack(spacing: 34) {
          FolderIcon("System")
          FolderIcon("System Folder")
          FolderIcon("Users")
        }
      }
      .padding(.horizontal, 26)
      .padding(.vertical, 16)
    }
  }
  .frame(width: 560, height: 380)
  .position(x: 470, y: 290)
  Dock {
    DockItem("Finder", icon: "finder").running()
    DockItem("Mail", icon: "mail")
    DockItem("iChat", icon: "ichat")
    DockItem("Safari", icon: "safari")
    DockItem("iTunes", icon: "itunes")
    DockItem("iPhoto", icon: "iphoto")
    DockItem("iCal", icon: "ical")
    DockItem("QuickTime Player", icon: "quickTime")
    DockItem("Sherlock", icon: "sherlock")
    DockItem("System Preferences", icon: "systemPreferences")
    DockSeparator()
    DockItem("Documents", icon: "folder")
    DockItem("Trash", icon: "trash")
  }
  .position(x: 512, y: 735.5)
}
```

## Applications running

Mail in front: its menus fill the menu bar after the Apple menu and its bold name. Its viewer is active, with
the Mailboxes drawer slid out of its side, in front of Safari's and iTunes's brushed-metal windows, whose
window buttons are grey. Each running application carries the black triangle in the Dock.

```mockitdown pack="aqua" source="true" device="screen" chrome="none" title="Mail, Safari and iTunes" appearance="both"
// Mac OS X 10.2 Jaguar with Mail, Safari and iTunes running: Mail is in front, its name in bold after the Apple
// menu and its menus after it. Its viewer is the active window (the toolbar, the message list with the unread
// messages' blue dots, the message below) with the Mailboxes drawer slid out of its left side; Safari's and
// iTunes's brushed-metal windows lie behind it, inactive, their window buttons grey. The running applications
// carry the black triangle in the Dock.
Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Mail")
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("Mailbox")
    MenuTitle("Message")
    MenuTitle("Format")
    MenuTitle("Window")
    MenuTitle("Help")
    Spacer()
    MenuExtra(icon: "sound")
    MenuExtra(icon: "airport")
    MenuExtra(icon: "battery")
    Text("Tue 9:41 AM")
  }
  DiskIcon("Macintosh HD").position(x: 972, y: 64)
  MetalWindow("iTunes") {
    HStack(spacing: 8) {
      RoundButton(icon: "previous")
      RoundButton(icon: "pause").size(.large)
      RoundButton(icon: "next")
      Spacer()
      StatusDisplay("Harbour Lights", subtitle: "The Breakwater Quartet") {
        ProgressIndicator(value: 0.42)
      }
      .frame(width: 230)
      Spacer()
    }
    HStack(alignment: .top, spacing: 8) {
      SourceList {
        SourceItem("Library", icon: "library").selected()
        SourceItem("Radio", icon: "radio")
        SourceItem("Music Store", icon: "musicStore")
      }
      .frame(width: 110, maxHeight: .infinity)
      TableView(columns: ["Song Name", "Time", "Artist"], variant: .alternating) {
        TableRow { Text("Low Tide Waltz"); Text("3:12"); Text("The Breakwater Quartet") }
        TableRow { Text("Harbour Lights"); Text("4:39"); Text("The Breakwater Quartet") }.selected()
        TableRow { Text("Foghorn Blues"); Text("5:02"); Text("Mira Castellan") }
        TableRow { Text("Salt on the Window"); Text("3:47"); Text("Mira Castellan") }
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .frame(maxHeight: .infinity)
  }
  .inactive()
  .frame(width: 520, height: 300)
  .position(x: 650, y: 200)
  MetalWindow("The Harbour Gazette", systemImage: "document") {
    HStack(spacing: 6) {
      Button(icon: "goBack").variant(.metal)
      Button(icon: "goForward").variant(.metal)
      Button(icon: "reload").variant(.metal)
      Button(icon: "addBookmark").variant(.metal)
      TextField(text: "http://www.harbourgazette.example/").frame(maxWidth: .infinity)
    }
    BookmarksBar {
      Bookmark(icon: "bookmarks")
      Bookmark("News")
      Bookmark("Tides")
      Bookmark("Weather")
    }
    VStack(alignment: .leading, spacing: 6) {
      Text("The Harbour Gazette").font(.title).bold()
      Text("North Jetty lamp relit after the storm").font(.headline)
      Text("The keepers restored the light at the North Jetty on Tuesday night after the gale tripped its fuse panel twice.")
    }
    .padding(12)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.surface)
  }
  .inactive()
  .frame(width: 470, height: 330)
  .position(x: 300, y: 250)
  Drawer("Mailboxes") {
    OutlineView {
      OutlineItem("In", icon: "mail", badge: 2).selected()
      OutlineItem("Out", icon: "mail")
      OutlineItem("Drafts", icon: "document")
      OutlineItem("Sent", icon: "mail")
      OutlineItem("Trash", icon: "trash")
      OutlineItem("Survey", icon: "folder")
    }
  }
  .frame(width: 150, height: 340)
  .position(x: 271, y: 476)
  Window("In (2 unread)", systemImage: "mail") {
    Toolbar {
      ToolbarButton("Delete", icon: "trash")
      ToolbarButton("Reply", icon: "reply")
      ToolbarButton("Reply All", icon: "replyAll")
      ToolbarButton("New", icon: "compose")
      ToolbarButton("Forward", icon: "forwardMail")
      ToolbarButton("Get Mail", icon: "getMail")
      ToolbarButton("Junk", icon: "junk")
      Spacer()
    }
    TableView(columns: ["●", "From", "Subject", "Date Received"], sortColumn: 3, variant: .alternating) {
      TableRow { Text("●"); Text("Harbour Office"); Text("October readings, due Friday"); Text("Today 8:02 AM") }
      TableRow { Text("●"); Text("Mira Castellan"); Text("Lamp gaskets are on the way"); Text("Today 7:41 AM") }.selected()
      TableRow { Text(""); Text("Ollie Stroud"); Text("Re: gallery handrail paint"); Text("Yesterday") }
      TableRow { Text(""); Text("Tide Tables Weekly"); Text("Spring tides next week"); Text("11/16/02") }
    }
    .frame(height: 112)
    ScrollView {
      VStack(alignment: .leading, spacing: 5) {
        Text("From: Mira Castellan").font(.footnote)
        Text("Subject: Lamp gaskets are on the way").font(.footnote)
        Divider()
        Text("Hi Ollie, the brass gaskets shipped this morning, four in the pack. They should reach the jetty by Thursday's boat.")
        Text("Mira")
      }
      .padding(10)
    }
    .frame(maxHeight: .infinity)
  }
  .frame(width: 560, height: 360)
  .position(x: 625, y: 466)
  Dock {
    DockItem("Finder", icon: "finder").running()
    DockItem("Mail", icon: "mail").running()
    DockItem("iChat", icon: "ichat")
    DockItem("Safari", icon: "safari").running()
    DockItem("iTunes", icon: "itunes").running()
    DockItem("iPhoto", icon: "iphoto")
    DockItem("iCal", icon: "ical")
    DockItem("QuickTime Player", icon: "quickTime")
    DockItem("Sherlock", icon: "sherlock")
    DockItem("System Preferences", icon: "systemPreferences")
    DockSeparator()
    DockItem("Documents", icon: "folder")
    DockItem("Trash", icon: "trash")
  }
  .position(x: 512, y: 735.5)
}
```

## iTunes

iTunes 4 in its brushed-metal window: the transport buttons and the volume, the LCD display with the playing
song, the search field, the Source list with the Library, the Radio, the Music Store and the smart and plain
playlists, the song list and the buttons along the bottom.

```mockitdown pack="aqua" source="true" device="screen" chrome="none" title="iTunes"
// iTunes 4 on Mac OS X 10.2 Jaguar: its brushed-metal window is in front, the transport buttons and the volume at
// the top left, the LCD display with the playing song in the middle and the search field at the right; the Source
// list (the Library, the Radio, the Music Store, the smart playlists in purple and the playlists in blue) beside
// the song list, the playing song marked with the speaker; the buttons and the song count along the bottom. The
// Music folder's Finder window lies behind it, inactive.
Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("iTunes")
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Controls")
    MenuTitle("Visualizer")
    MenuTitle("Advanced")
    MenuTitle("Window")
    MenuTitle("Help")
    Spacer()
    MenuExtra(icon: "sound")
    MenuExtra(icon: "airport")
    MenuExtra(icon: "battery")
    Text("Tue 9:41 AM")
  }
  DiskIcon("Macintosh HD").position(x: 972, y: 64)
  Window("Music", systemImage: "folder") {
    Toolbar {
      ToolbarButton("Back", icon: "goBack")
      Divider()
      ToolbarButton("Computer", icon: "computer")
      ToolbarButton("Home", icon: "home")
      ToolbarButton("Applications", icon: "applications")
      Spacer()
    }
    InfoBar("2 items", "3.2 GB available")
    HStack(spacing: 34) {
      FolderIcon("iTunes")
      DocumentIcon("Harbour Lights.mp3")
    }
    .padding(20)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
  }
  .inactive()
  .frame(width: 420, height: 300)
  .position(x: 700, y: 230)
  MetalWindow("iTunes") {
    HStack(spacing: 10) {
      VStack(spacing: 6) {
        HStack(spacing: 6) {
          RoundButton(icon: "previous")
          RoundButton(icon: "pause").size(.large)
          RoundButton(icon: "next")
        }
        Slider(value: 0.7).frame(width: 110)
      }
      Spacer()
      StatusDisplay("Harbour Lights", subtitle: "The Breakwater Quartet") {
        ProgressIndicator(value: 0.42)
        HStack { Text("1:58"); Spacer(); Text("-2:41") }
      }
      .frame(width: 300)
      Spacer()
      SearchField("Search").frame(width: 120)
    }
    HStack(alignment: .top, spacing: 8) {
      SourceList {
        SourceItem("Library", icon: "library").selected()
        SourceItem("Radio", icon: "radio")
        SourceItem("Music Store", icon: "musicStore")
        SourceItem("My Top Rated", icon: "smartPlaylist")
        SourceItem("Recently Played", icon: "smartPlaylist")
        SourceItem("Top 25 Most Played", icon: "smartPlaylist")
        SourceItem("Evening Watch", icon: "playlist")
        SourceItem("Long Drive", icon: "playlist")
        SourceItem("Sea Shanties", icon: "playlist")
      }
      .frame(width: 150, maxHeight: .infinity)
      TableView(columns: ["", "Song Name", "Time", "Artist", "Album"], sortColumn: 3, variant: .alternating) {
        TableRow { Text(""); Text("Low Tide Waltz"); Text("3:12"); Text("The Breakwater Quartet"); Text("Night Ferry") }
        TableRow { Image(systemName: "sound"); Text("Harbour Lights"); Text("4:39"); Text("The Breakwater Quartet"); Text("Night Ferry") }.selected()
        TableRow { Text(""); Text("Foghorn Blues"); Text("5:02"); Text("Mira Castellan"); Text("Grey Morning") }
        TableRow { Text(""); Text("Salt on the Window"); Text("3:47"); Text("Mira Castellan"); Text("Grey Morning") }
        TableRow { Text(""); Text("The Keeper's Daughter"); Text("4:15"); Text("Ollie Stroud"); Text("Coastline") }
        TableRow { Text(""); Text("North Jetty"); Text("2:58"); Text("Ollie Stroud"); Text("Coastline") }
        TableRow { Text(""); Text("Signal Fires"); Text("6:20"); Text("Wren & Tamsin"); Text("Lantern Songs") }
        TableRow { Text(""); Text("Last Boat Home"); Text("3:33"); Text("Wren & Tamsin"); Text("Lantern Songs") }
        TableRow { Text(""); Text("Morning Ferry"); Text("4:02"); Text("Wren & Tamsin"); Text("Lantern Songs") }
        TableRow { Text(""); Text("Breakwater"); Text("3:21"); Text("Mira Castellan"); Text("Grey Morning") }
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .frame(maxHeight: .infinity)
    HStack(spacing: 6) {
      Button(icon: "add").variant(.metal)
      Button(icon: "shuffle").variant(.metal)
      Button(icon: "repeat").variant(.metal)
      Spacer()
      Text("212 songs, 14.6 hours, 1.02 GB").font(.footnote)
      Spacer()
      Button(icon: "equalizer").variant(.metal)
      Button(icon: "visualizer").variant(.metal)
      Button(icon: "eject").variant(.metal)
    }
  }
  .frame(width: 760, height: 470)
  .position(x: 440, y: 330)
  Dock {
    DockItem("Finder", icon: "finder").running()
    DockItem("Mail", icon: "mail")
    DockItem("iChat", icon: "ichat")
    DockItem("Safari", icon: "safari")
    DockItem("iTunes", icon: "itunes").running()
    DockItem("iPhoto", icon: "iphoto")
    DockItem("iCal", icon: "ical")
    DockItem("QuickTime Player", icon: "quickTime")
    DockItem("Sherlock", icon: "sherlock")
    DockItem("System Preferences", icon: "systemPreferences")
    DockSeparator()
    DockItem("Documents", icon: "folder")
    DockItem("Trash", icon: "trash")
  }
  .position(x: 512, y: 735.5)
}
```

## Safari

Safari 1.0 with its bookmarks bar, showing an invented local newspaper in front of a TextEdit document.

```mockitdown pack="aqua" source="true" device="screen" chrome="none" title="Safari"
// Safari 1.0 on Mac OS X 10.2 Jaguar: its brushed-metal window is in front, the Back, Forward, Reload and Add
// Bookmark buttons and the address field across the top with the search field at the right, the bookmarks bar
// under them (the bookmarks book first, then the bookmarks and a folder), and an invented local newspaper's page.
// A TextEdit document lies behind it, inactive.
Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Safari")
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("View")
    MenuTitle("History")
    MenuTitle("Bookmarks")
    MenuTitle("Window")
    MenuTitle("Help")
    Spacer()
    MenuExtra(icon: "sound")
    MenuExtra(icon: "airport")
    MenuExtra(icon: "battery")
    Text("Tue 9:41 AM")
  }
  DiskIcon("Macintosh HD").position(x: 972, y: 64)
  Window("Untitled", systemImage: "textEdit") {
    ScrollView {
      VStack(alignment: .leading, spacing: 8) {
        Text("Notes for the regatta article")
        Text("Ask the harbour office for the tide times on the second Saturday of June.")
        Text("Photos: the slipway at dawn, the committee boat, the prize-giving.")
      }
      .padding(10)
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
      .background(.surface)
    }
  }
  .inactive()
  .frame(width: 380, height: 280)
  .position(x: 720, y: 200)
  MetalWindow("The Harbour Gazette: Regatta on the second Saturday of June", systemImage: "document") {
    HStack(spacing: 6) {
      Button(icon: "goBack").variant(.metal)
      Button(icon: "goForward").variant(.metal)
      Button(icon: "reload").variant(.metal)
      Button(icon: "addBookmark").variant(.metal)
      TextField(text: "http://www.harbourgazette.example/news/regatta.html").frame(maxWidth: .infinity)
      SearchField("Search").frame(width: 150)
    }
    BookmarksBar {
      Bookmark(icon: "bookmarks")
      Bookmark("Harbour Gazette")
      Bookmark("Tide Tables")
      Bookmark("Weather")
      Bookmark("Ferry Times")
      Bookmark("Clubs").variant(.folder)
    }
    HStack(alignment: .top, spacing: 18) {
      VStack(alignment: .leading, spacing: 8) {
        Text("The Harbour Gazette").font(.largeTitle).bold()
        Text("Tuesday, 12 November 2002").font(.footnote)
        Divider()
        Text("Regatta on the second Saturday of June").font(.title2).bold()
        Text("The sailing club's committee has set the summer regatta for the second Saturday of June. Entries close on the first of the month; forms are at the boat house and the harbour office.")
        Text("The club asks entrants to bring their own lifejackets this year while the club's are re-stitched. Tea and cakes will be served on the slipway after the prize-giving.")
        Text("North Jetty lamp relit after the storm").font(.title3).bold()
        Text("The keepers restored the light at the North Jetty on Tuesday night after the gale tripped its fuse panel twice.")
      }
      .frame(maxWidth: .infinity, alignment: .topLeading)
      VStack(alignment: .leading, spacing: 6) {
        Text("In this issue").font(.headline)
        Link("Tide tables", destination: "#")
        Link("Ferry times", destination: "#")
        Link("Letters", destination: "#")
        Link("Classifieds", destination: "#")
        Divider()
        Text("High water 7:12 AM").font(.footnote)
        Text("Low water 1:30 PM").font(.footnote)
      }
      .frame(width: 160, alignment: .topLeading)
    }
    .padding(16)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.surface)
  }
  .frame(width: 800, height: 560)
  .position(x: 440, y: 340)
  Dock {
    DockItem("Finder", icon: "finder").running()
    DockItem("Mail", icon: "mail")
    DockItem("iChat", icon: "ichat")
    DockItem("Safari", icon: "safari").running()
    DockItem("iTunes", icon: "itunes")
    DockItem("iPhoto", icon: "iphoto")
    DockItem("iCal", icon: "ical")
    DockItem("TextEdit", icon: "textEdit").running()
    DockItem("Sherlock", icon: "sherlock")
    DockItem("System Preferences", icon: "systemPreferences")
    DockSeparator()
    DockItem("Documents", icon: "folder")
    DockItem("Trash", icon: "trash")
  }
  .position(x: 512, y: 735.5)
}
```

## A document window with a sheet

Saving a new document: the sheet slides down from under the title bar of the window it belongs to,
so it is modal for that document only, and nothing is dimmed. The *Save* button is the pulsing blue
default button. Shown in both appearances (Aqua Blue and the deepened Graphite).

```mockitdown pack="aqua" title="Untitled" appearance="both" source="true"
ScrollView {
  VStack(alignment: .leading, spacing: 10) {
    Text("**North Jetty — survey notes**").font(.title3)
    Text("Fog lifted at seven. The lamp was relit twice in the night after the fuse panel tripped again; the spare fuses are in the second drawer of the chart table.")
    Text("High tide 7:12 AM (5.8 ft), low 1:30 PM. Wind NNW 12 knots, backing west by afternoon.")
    Text("To do: order lamp gaskets, repaint the gallery handrail, send the October readings to the harbour office.")
  }
  .padding(16)
}
.frame(maxWidth: .infinity, maxHeight: .infinity)

Sheet(buttons: ["Cancel", "Save"], primary: "Save") {
  VStack(alignment: .leading, spacing: 12) {
    HStack(spacing: 8) {
      Text("Save as:")
      TextField(text: "Survey notes").state(.focused).frame(width: 240)
    }
    HStack(spacing: 8) {
      Text("Where:")
      PopUpButton(items: ["Documents", "Desktop", "Home"], selection: "Documents").frame(width: 200)
      HelpButton()
    }
    CheckBox("Hide extension")
  }
  .padding(.leading, 30)
}
```

## System Preferences

An invented *Appearance* pane under the toolbar of favourite panes. The pane uses a `TabView` (gel
segments straddling the sunken box), pop-up buttons, a radio matrix, check boxes and a slider with
tick marks; the *Show All* view would list `PreferenceIcon`s in `PrefRow`s.

```mockitdown pack="aqua" title="Appearance" appearance="both" width="660" height="520"
import "aqua/components"

VStack(spacing: 0) {
  Toolbar {
    PreferenceIcon("Show All", icon: "square.grid.3x3", color: .gray)
    Separator()
    PreferenceIcon("Displays", icon: "computer")
    PreferenceIcon("Sound", icon: "Sound")
    PreferenceIcon("Network", icon: "network")
    PreferenceIcon("Startup Disk", icon: "hardDisk")
    Spacer()
  }
  VStack(alignment: .leading, spacing: 12) {
    TabView(selection: "Look") {
      TabViewItem("Look") {
        HStack(spacing: 8) {
          PopUpButton("Appearance:", items: ["Blue", "Graphite"], selection: "Blue").frame(width: 260)
        }
        Text("For the overall look of buttons, menus and windows").font(.footnote).foregroundStyle(.secondary)
        HStack(spacing: 8) {
          PopUpButton("Highlight Color:", items: ["Blue", "Gold", "Graphite", "Green", "Purple"], selection: "Blue").frame(width: 260)
        }
        Separator()
        Matrix("Place scroll arrows:", items: ["Together", "At top and bottom"], selection: "Together")
        Separator()
        CheckBox("Use smooth scrolling", checked: true)
        CheckBox("Minimize when double clicking a window title bar")
        Slider("Number of recent items:", value: 0.4, ticks: 4, minLabel: "None", maxLabel: "50").frame(width: 300)
      }
      TabViewItem("Fonts")
      TabViewItem("Text Smoothing")
    }
    .frame(maxWidth: .infinity)
    HStack {
      HelpButton()
      Spacer()
      Button("Revert")
      DefaultButton("Apply")
    }
  }
  .padding(16)
}
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

## Every control

A movable *Print* panel showing the Aqua controls together: pop-up and pull-down buttons, a combo
box, a text field with the focus ring, the stepper, radio buttons and check boxes (with the mixed
state), the segmented control, the barber-pole progress bar and the spinner, the round help button and
the pulsing default button.

```mockitdown pack="aqua" title="Print" appearance="both" source="true" width="600" height="440"
VStack(alignment: .leading, spacing: 12) {
  HStack(spacing: 10) {
    PopUpButton("Printer:", items: ["Lighthouse LaserWriter", "Inkjet 480"], selection: "Lighthouse LaserWriter").frame(width: 300)
    Spacer()
    PullDownButton("Presets")
  }
  Separator()
  HStack(alignment: .top, spacing: 24) {
    Box("Copies & Pages") {
      HStack(spacing: 6) {
        TextField(label: "Copies:", text: "2").state(.focused).frame(width: 110)
        Stepper()
      }
      Matrix("Pages:", items: ["All", "From 3 to 7"], selection: "All")
      ComboBox("Paper:", items: ["US Letter", "A4"], selection: "US Letter").frame(width: 190)
    }
    Box("Options") {
      CheckBox("Collated", checked: true)
      CheckBox("Reverse page order")
      CheckBox("Fractional widths", checked: .mixed)
      CheckBox("Cover page").disabled()
      SegmentedControl(label: "Layout:", items: ["1-up", "2-up", "4-up"], selection: 0)
    }
  }
  ProgressIndicator("Preparing pages…", value: 0.55)
  HStack(spacing: 8) {
    ProgressIndicator().frame(width: 220)
    Spinner()
  }
  Spacer()
  HStack(spacing: 12) {
    HelpButton()
    Button("Preview")
    Button("Save As PDF…")
    Spacer()
    Button("Cancel")
    DefaultButton("Print")
  }
}
.padding(18)
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

## An alert on the desktop

An application-modal alert: the application's icon at the left, the bold message, the smaller
informative text, and the buttons at the right with the pulsing default button; *Don't Save* stands
apart at the left. Around it, an inactive Terminal (black on white, as it shipped), a Stickies note and
an inactive document window with greyed window buttons.

```mockitdown pack="aqua" device="screen" title="Alert"
import "aqua/components"

Desktop {
  AquaMenuBar(app: "Scribe") {
    MenuTitle("File")
    MenuTitle("Edit")
    MenuTitle("Format")
    MenuTitle("Window")
    MenuTitle("Help")
  }
  Window("Survey notes.rtf") {
    ScrollView {
      VStack(alignment: .leading, spacing: 10) {
        Text("**North Jetty — survey notes**").font(.title3)
        Text("Fog lifted at seven. The lamp was relit twice in the night after the fuse panel tripped again.")
        Text("High tide 7:12 AM (5.8 ft), low 1:30 PM. Wind NNW 12 knots.")
      }
      .padding(16)
    }
  }
  .inactive()
  .frame(width: 560, height: 420)
  .position(x: 380, y: 300)

  Terminal(code: "Last login: Tue Nov 24 08:02:17 on ttyp1\nWelcome to Darwin!\n[harbour:~] keeper% ls Documents\nCorrespondence      Lighthouse Survey   Recipes\n[harbour:~] keeper% ", title: "Terminal — tcsh (ttyp1)")
    .frame(width: 380, height: 150)
    .position(x: 800, y: 560)

  StickyNote("Call the harbour office before Friday about the October readings.").frame(width: 170).position(x: 900, y: 150)

  DiskIcon("Macintosh HD").position(x: 970, y: 300)

  Alert("Do you want to save changes to this document before closing?",
        message: "If you don't save, your changes will be lost.",
        icon: "doc",
        buttons: ["Don't Save", "Cancel", "Save"], primary: "Save")
}
```

## Anatomy of the Dock

The Dock close up, with the pointer over *Mail*: its name appears above it (#1); running applications such as *Finder* and *iTunes* carry the small black triangle (#2); the separator (#3) divides applications from
documents, folders and the Trash (#4). The icons are `DockItem`s drawn with the pack's own pictures.

```mockitdown pack="aqua" device="fit" title="Dock"
import "aqua/components"

Desktop {
  Dock {
    DockApp(name: "Finder", icon: "finder", running: true).callout(2, alignment: .bottomLeading)
    DockApp(name: "Mail", icon: "mail", hover: true).callout(1, alignment: .topLeading)
    DockApp(name: "Safari", icon: "safari")
    DockApp(name: "iTunes", icon: "itunes", running: true)
    DockApp(name: "iPhoto", icon: "iphoto")
    DockApp(name: "System Preferences", icon: "systemPreferences")
    DockSeparator().callout(3, alignment: .top)
    DockApp(name: "Documents", icon: "folder")
    DockApp(name: "Trash", icon: "trash").callout(4, alignment: .top)
  }
  .position(x: 340, y: 150)
}
.frame(width: 680, height: 190)
```
