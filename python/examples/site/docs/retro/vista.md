# Windows Vista / 7 (Aero)

The **vista** pack imitates **Windows Vista** (2007) and **Windows 7** (2009) with the **Aero Glass**
theme: translucent window frames with soft highlights and diagonal light streaks, black caption text
with a white glow, the grouped glossy Minimize/Maximize pill and the red Close button hanging from
the top edge, the black glass taskbar with the round Start orb, Explorer's breadcrumb address bar,
search box, dark blue command bar and Details pane, task dialogs with the big blue main instruction
(`#003399`) and command links, glossy grey buttons that turn light blue on hover, the green
progress bar with its sheen, Sidebar gadgets, and the User Account Control consent dialog. Text is
Segoe UI 9 pt (12 px).

How Windows Vista drew its glass with the graphics card is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#windows-vista).

Real glass blurs whatever is behind the window; a static page cannot, so the frames are painted
with layered translucent gradients over a fixed streak pattern instead. The Start orb carries the Windows flag,
drawn in the pack's own stylesheet (see the trademarks notice on the [reference page](../reference/vista.md)); the
wallpaper is the aurora drawn in the stylesheet and every picture a drawn thumbnail, never a photograph; every
person, song, message and file is invented.

The screen is the 1024 × 768 display of the Windows Vista screenshots, in 32-bit colour, so pictures are shown as
they are. The pack draws its own icons in colour: the Windows flag, Computer, the user's folders, Network, the
Recycle Bin, Control Panel, Internet Explorer, Windows Mail, Windows Media Player, Windows Photo Gallery, the
Welcome Center, Windows Media Center, Paint, the Calculator, the Command Prompt, drives, files, Explorer's command
bar, Windows Mail's folders and toolbar, the players' transport and the tray; other icons are written as their
words. Shared examples are drawn with the controls Vista had: a segmented control as option buttons, a switch as a
check box, a search field as a plain edit control and a toast as a notification balloon in the middle of the
screen.

[Select it](../tour.md#choosing-a-pack) with `import WindowsVista` (also `Vista`, `Aero`, `Windows7`) or `pack="vista"`. Desktop
fences get the glass window frame; use `chrome="none"` for full-screen scenes. Main elements:
`Window`, `DialogBody`, `DialogFooter`, `TaskDialog`, `MainInstruction`, `CommandLink`,
`ExpandoButton`, `ConsentBanner`, `Wizard`, `TabControl`, `GroupBox`, `PushButton`,
`DefaultButton`, `CheckBox`, `RadioButtonList`, `TextBox`, `ComboBox`, `DropDownList`, `UpDown`,
`TrackBar`, `ProgressBar`, `NavigationBar`, `BreadcrumbBar`, `SearchBox`, `CommandBar`,
`CommandButton`, `NavigationPane`, `FavoriteLink`, `ListView`, `DetailsPane`, `TreeView`,
`Desktop`, `Taskbar`, `StartOrb`, `StartMenu`, `StartSearch`, `GadgetSidebar`, `ClockGadget`,
`WeatherGadget` and `Balloon` — `mockitdown elements vista` lists them all. The dark appearance
colourises the glass graphite and darkens the content.

## The Windows Vista desktop

The desktop a minute after logging on: the Recycle Bin at the top left, the Sidebar with the Clock, Slide Show and
Feed Headlines gadgets, Computer open on its drives with their capacity bars, and the Start menu open under the orb
with the user's picture, Internet and E-mail pinned, the recently used programs, **All Programs** and **Start Search**
on the white side, the folders and places on the glass side, and the power, lock and arrow buttons.

```mockitdown pack="vista" source="true" chrome="none" title="Windows Vista desktop" appearance="both" height="768"
// Windows Vista (2007) with Aero on a 1024 x 768 screen in 32-bit colour: the aurora wallpaper, the Recycle Bin at
// the top left, the Sidebar along the right edge with the Clock, Slide Show and Feed Headlines gadgets, Computer
// open on its drives, and the Start menu open over the taskbar under the Start orb with the Windows flag: the user's
// picture above it, Internet and E-mail pinned, the recently used programs, All Programs and Start Search on the
// white side, the user's folders and the system places on the glass side, the power, lock and arrow buttons. The
// Start menu has the focus, so Computer is inactive and its taskbar button is not pressed.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 42)
    Window("Computer", systemImage: "computer") {
      NavigationBar {
        BackButton()
        ForwardButton()
        BreadcrumbBar(["Computer"])
        RefreshButton()
        SearchBox()
      }
      CommandBar {
        CommandButton("Organize", systemImage: "organize", dropdown: true)
        CommandButton("Views", systemImage: "views", dropdown: true)
        CommandButton("System properties", systemImage: "system.properties")
        CommandButton("Map network drive", systemImage: "map.drive")
      }
      HStack(spacing: 0) {
        NavigationPane("Favorite Links") {
          FavoriteLink("Documents", systemImage: "documents")
          FavoriteLink("Pictures", systemImage: "pictures")
          FavoriteLink("Music", systemImage: "music")
        }
        VStack(alignment: .leading, spacing: 6) {
          GroupHeader("Hard Disk Drives (1)")
          DriveTile("Local Disk (C:)", subtitle: "14.2 GB free of 30.0 GB", systemImage: "drive") {
            ProgressBar(value: 0.53)
          }
          .frame(width: 250)
          GroupHeader("Devices with Removable Storage (1)")
          DriveTile("DVD Drive (D:)", systemImage: "dvd.drive").frame(width: 250)
          Spacer()
        }
        .padding(10)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      DetailsPane("NATHAN-PC", subtitle: "Workgroup: WORKGROUP", systemImage: "computer") {
        PropertyRow("Processor:", "Intel(R) Core(TM)2 CPU 1.86GHz")
        PropertyRow("Memory:", "2.00 GB")
      }
    }
    .variant(.inactive)
    .frame(width: 600, height: 440)
    .position(x: 548, y: 286)
    GadgetSidebar {
      ClockGadget("")
      SlideShowGadget {
        Thumbnail().variant(.autumn)
      }
      FeedGadget("View headlines")
      Spacer()
    }
    .frame(width: 150, height: 738)
    .position(x: 949, y: 369)
    StartMenu("Nathan", systemImage: "user.picture") {
      StartMenuPrograms {
        StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")
        StartMenuItem("E-mail", subtitle: "Windows Mail", systemImage: "email")
        Divider()
        StartMenuItem("Welcome Center", systemImage: "welcome.center")
        StartMenuItem("Windows Media Center", systemImage: "media.center")
        StartMenuItem("Windows Media Player", systemImage: "media.player")
        StartMenuItem("Windows Photo Gallery", systemImage: "photo.gallery")
        StartMenuItem("Windows DVD Maker", systemImage: "dvd.maker")
        StartMenuItem("Windows Meeting Space", systemImage: "meeting.space")
        StartMenuItem("Paint", systemImage: "paint")
        Spacer()
        AllProgramsButton()
        StartSearch()
      }
      StartMenuPlaces {
        StartMenuItem("Nathan")
        StartMenuItem("Documents")
        StartMenuItem("Pictures")
        StartMenuItem("Music")
        StartMenuItem("Games")
        Divider()
        StartMenuItem("Search")
        StartMenuItem("Recent Items", submenu: true)
        StartMenuItem("Computer")
        StartMenuItem("Network")
        StartMenuItem("Connect To")
        Divider()
        StartMenuItem("Control Panel").selected()
        StartMenuItem("Default Programs")
        StartMenuItem("Help and Support")
        Spacer()
        HStack {
          PowerButton()
          LockButton()
          PowerMenuButton()
        }
      }
    }
    .frame(width: 408, height: 520)
    .position(x: 204, y: 478)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartOrb().selected()
    QuickLaunch {
      IconButton("show.desktop")
      IconButton("switch.windows")
    }
    TaskbarButton("Computer", systemImage: "computer")
    NotificationArea {
      TrayIcon("wifi")
      TrayIcon("volume")
      TrayIcon("security")
      Clock("3:06 PM")
    }
  }
}
```

## Applications running

The Pictures folder in Windows Explorer and Windows Media Player behind Windows Photo Gallery, which is active: its
frame deeper and its Close button red. The taskbar holds a button for each window, the active one's pressed.

```mockitdown pack="vista" source="true" chrome="none" title="Windows Photo Gallery, Windows Media Player and Pictures" appearance="both" height="768"
// Windows Vista with applications running: the Pictures folder in Windows Explorer and Windows Media Player behind
// Windows Photo Gallery. Only the front window is active: its glass frame deeper and its Close button red, the
// others' frames pale; the taskbar holds a button for each window, Windows Photo Gallery's pressed.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 42)
    Window("Pictures", systemImage: "pictures") {
      NavigationBar {
        BackButton()
        ForwardButton()
        BreadcrumbBar(["Nathan", "Pictures"])
        RefreshButton()
        SearchBox()
      }
      CommandBar {
        CommandButton("Organize", systemImage: "organize", dropdown: true)
        CommandButton("Views", systemImage: "views", dropdown: true)
        CommandButton("Slide Show", systemImage: "slide.show")
      }
      HStack(spacing: 0) {
        NavigationPane("Favorite Links") {
          FavoriteLink("Documents", systemImage: "documents")
          FavoriteLink("Pictures", systemImage: "pictures").selected()
          FavoriteLink("Music", systemImage: "music")
        }
        IconView {
          Thumbnail("Harbor at dawn").variant(.sea)
          Thumbnail("Maple walk").variant(.autumn)
          Thumbnail("Garden").variant(.flower)
          Thumbnail("Ridge trail").variant(.hills)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .variant(.inactive)
    .frame(width: 520, height: 360)
    .position(x: 370, y: 214)
    MediaPlayer("Windows Media Player") {
      PlayerTabs {
        PlayerTab("Now Playing")
        PlayerTab("Library").selected()
        PlayerTab("Rip")
        PlayerTab("Burn")
      }
      HStack(spacing: 0) {
        Thumbnail().variant(.hills).frame(width: 96)
        VStack(alignment: .leading, spacing: 2) {
          Text("**Harbour Lights**")
          Text("The Lanterns")
          Text("Northern Road")
          Spacer()
        }
        .padding(8)
        Spacer()
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      SeekBar(value: 35, in: 0...100)
      TransportBar {
        TransportButton(systemImage: "stop")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "pause").variant(.large)
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "mute")
      }
    }
    .variant(.inactive)
    .frame(width: 420, height: 284)
    .position(x: 650, y: 178)
    Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery") {
      NavigationBar {
        BackButton()
        ForwardButton()
        Spacer()
        SearchBox()
      }
      CommandBar {
        CommandButton("File", dropdown: true)
        CommandButton("Fix", systemImage: "fix")
        CommandButton("Info", systemImage: "info")
        CommandButton("Print", systemImage: "printer", dropdown: true)
        CommandButton("E-mail", systemImage: "email")
      }
      HStack(spacing: 0) {
        TreeView {
          TreeViewItem("All Pictures and Videos", systemImage: "photo.gallery", expanded: true) {
            TreeViewItem("Pictures", systemImage: "photo").selected()
            TreeViewItem("Videos", systemImage: "video")
          }
          TreeViewItem("Tags", systemImage: "tag")
          TreeViewItem("Date Taken", systemImage: "date.taken")
        }
        .frame(width: 160)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 6) {
          GroupHeader("2007 - 4 items")
          IconView {
            Thumbnail("Lighthouse").variant(.sea)
            Thumbnail("Dunes").variant(.desert)
            Thumbnail("First snow").variant(.winter)
            Thumbnail("Tulips").variant(.flower)
          }
          Spacer()
        }
        .padding(8)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      TransportBar {
        TransportButton(systemImage: "zoom")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "slide.show").variant(.large)
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "rotate.left")
        TransportButton(systemImage: "rotate.right")
        TransportButton(systemImage: "delete.item")
      }
    }
    .frame(width: 580, height: 410)
    .position(x: 420, y: 526)
    GadgetSidebar {
      ClockGadget("")
      SlideShowGadget {
        Thumbnail().variant(.flower)
      }
      FeedGadget("View headlines")
      Spacer()
    }
    .frame(width: 150, height: 738)
    .position(x: 949, y: 369)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartOrb()
    QuickLaunch {
      IconButton("show.desktop")
      IconButton("switch.windows")
    }
    TaskbarButton("Pictures", systemImage: "pictures")
    TaskbarButton("Windows Media Player", systemImage: "media.player")
    TaskbarButton("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery").selected()
    NotificationArea {
      TrayIcon("wifi")
      TrayIcon("volume")
      TrayIcon("security")
      Clock("3:14 PM")
    }
  }
}
```

## Windows Media Player 11

The black glass player with its tabs, the Library in album view with the navigation tree and the List pane, and the
transport with the round blue Pause.

```mockitdown pack="vista" source="true" chrome="none" title="Windows Media Player" height="768"
// Windows Media Player 11 (2006) as Windows Vista shipped it: the black glass frame with the tabs Now Playing, Library,
// Rip, Burn, Sync and Media Guide, the Library chosen in album view (Music > Library > Songs) with its navigation
// tree, the List pane with the songs queued, and the transport along the bottom: shuffle, repeat, stop, previous, the
// round blue Pause, next, mute and the volume, the seek bar above it. Every song and artist is invented.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 42)
    MediaPlayer("Windows Media Player") {
      PlayerTabs {
        BackButton()
        ForwardButton()
        PlayerTab("Now Playing")
        PlayerTab("Library").selected()
        PlayerTab("Rip")
        PlayerTab("Burn")
        PlayerTab("Sync")
        PlayerTab("Media Guide")
      }
      HStack(spacing: 6) {
        BreadcrumbBar(["Music", "Library", "Songs"])
        SearchBox()
      }
      HStack(spacing: 0) {
        TreeView {
          TreeViewItem("Playlists", systemImage: "playlist", expanded: true) {
            TreeViewItem("Create Playlist", systemImage: "playlist")
          }
          TreeViewItem("Library", systemImage: "library", expanded: true) {
            TreeViewItem("Recently Added", systemImage: "recent")
            TreeViewItem("Artist", systemImage: "person")
            TreeViewItem("Album", systemImage: "rip")
            TreeViewItem("Songs", systemImage: "music.note").selected()
            TreeViewItem("Genre", systemImage: "tag")
            TreeViewItem("Year", systemImage: "date.taken")
            TreeViewItem("Rating", systemImage: "rating")
          }
        }
        .frame(width: 150)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 8) {
          HStack(alignment: .top, spacing: 8) {
            VStack(alignment: .leading, spacing: 1) {
              Thumbnail().variant(.sea)
              Text("**Harbour Lights**")
              Text("The Lanterns")
              Text("Folk · 2006")
            }
            .frame(width: 104)
            ListView(columns: ["#", "Title", "Length", "Rating"], selectedRows: [1]) {
              TableRow { Text("1"); Text("Northern Road"); Text("4:05"); Text("★★★★☆") }
              TableRow { Text("2"); Text("Harbour Lights"); Text("3:42"); Text("★★★★★") }
              TableRow { Text("3"); Text("Salt and Cedar"); Text("5:11"); Text("★★★☆☆") }
              TableRow { Text("4"); Text("Low Tide"); Text("3:58"); Text("★★★☆☆") }
            }
          }
          HStack(alignment: .top, spacing: 8) {
            VStack(alignment: .leading, spacing: 1) {
              Thumbnail().variant(.desert)
              Text("**Copper Sky**")
              Text("Mesa Quartet")
              Text("Jazz · 2005")
            }
            .frame(width: 104)
            ListView(columns: ["#", "Title", "Length", "Rating"]) {
              TableRow { Text("1"); Text("Red Rock Waltz"); Text("6:20"); Text("★★★★☆") }
              TableRow { Text("2"); Text("Dry Wash"); Text("4:47"); Text("★★★☆☆") }
              TableRow { Text("3"); Text("Long Shadows"); Text("5:33"); Text("★★★★☆") }
            }
          }
          Spacer()
        }
        .padding(8)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        Playlist("Unsaved List") {
          PlaylistItem("Northern Road", subtitle: "4:05")
          PlaylistItem("Harbour Lights", subtitle: "3:42").selected()
          PlaylistItem("Salt and Cedar", subtitle: "5:11")
          PlaylistItem("Low Tide", subtitle: "3:58")
        }
        .frame(width: 170)
        .frame(maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      SeekBar(value: 35, in: 0...100)
      TransportBar {
        Text("Harbour Lights  01:17")
        Spacer()
        TransportButton(systemImage: "shuffle")
        TransportButton(systemImage: "repeat")
        TransportButton(systemImage: "stop")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "pause").variant(.large)
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "mute")
        Slider(value: 70, in: 0...100).frame(width: 70)
        Spacer()
      }
    }
    .frame(width: 756, height: 680)
    .position(x: 492, y: 366)
    GadgetSidebar {
      ClockGadget("")
      SlideShowGadget {
        Thumbnail().variant(.hills)
      }
      FeedGadget("View headlines")
      Spacer()
    }
    .frame(width: 150, height: 738)
    .position(x: 949, y: 369)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartOrb()
    QuickLaunch {
      IconButton("show.desktop")
      IconButton("switch.windows")
    }
    TaskbarButton("Windows Media Player", systemImage: "media.player").selected()
    NotificationArea {
      TrayIcon("wifi")
      TrayIcon("volume")
      TrayIcon("security")
      Clock("8:41 PM")
    }
  }
}
```

## Windows Photo Gallery

The pictures grouped by the date they were taken, the navigation tree, the blue command bar and the controls along
the bottom with the round Play Slide Show button.

```mockitdown pack="vista" source="true" chrome="none" title="Windows Photo Gallery" height="768"
// Windows Photo Gallery (2007): the pictures of All Pictures and Videos grouped by the date they were taken, the
// navigation tree (All Pictures and Videos, Recently Imported, Tags, Date Taken, Ratings, Folders), the blue command
// bar File, Fix, Info, Print, E-mail, Burn, Make a Movie and Open, and the controls along the bottom with the round
// blue Play Slide Show between Previous and Next. The pictures are drawn by the pack, never photographs.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 42)
    Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery") {
      NavigationBar {
        BackButton()
        ForwardButton()
        Spacer()
        SearchBox()
      }
      CommandBar {
        CommandButton("File", dropdown: true)
        CommandButton("Fix", systemImage: "fix")
        CommandButton("Info", systemImage: "info")
        CommandButton("Print", systemImage: "printer", dropdown: true)
        CommandButton("E-mail", systemImage: "email")
        CommandButton("Burn", systemImage: "burn", dropdown: true)
        CommandButton("Make a Movie", systemImage: "make.movie")
        CommandButton("Open", systemImage: "open", dropdown: true)
      }
      HStack(spacing: 0) {
        TreeView {
          TreeViewItem("All Pictures and Videos", systemImage: "photo.gallery", expanded: true) {
            TreeViewItem("Pictures", systemImage: "photo").selected()
            TreeViewItem("Videos", systemImage: "video")
          }
          TreeViewItem("Recently Imported", systemImage: "folder")
          TreeViewItem("Tags", systemImage: "tag", expanded: true) {
            TreeViewItem("Create a New Tag", systemImage: "tag")
            TreeViewItem("Holiday", systemImage: "tag")
            TreeViewItem("Garden", systemImage: "tag")
          }
          TreeViewItem("Date Taken", systemImage: "date.taken")
          TreeViewItem("Ratings", systemImage: "rating")
          TreeViewItem("Folders", systemImage: "folder")
        }
        .frame(width: 180)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 6) {
          GroupHeader("2007 - 6 items")
          IconView {
            Thumbnail("Lighthouse").variant(.sea)
            Thumbnail("Dunes").variant(.desert)
            Thumbnail("First snow").variant(.winter)
            Thumbnail("Tulips").variant(.flower)
            Thumbnail("Ridge trail").variant(.hills)
            Thumbnail("Maple walk").variant(.autumn)
          }
          GroupHeader("2006 - 4 items")
          IconView {
            Thumbnail("Harbor at dawn").variant(.sea)
            Thumbnail("Orchard").variant(.hills)
            Thumbnail("Leaves").variant(.autumn)
            Thumbnail("Frozen pond").variant(.winter)
          }
          Spacer()
        }
        .padding(10)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      TransportBar {
        TransportButton(systemImage: "zoom")
        TransportButton(systemImage: "actual.size")
        Divider()
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "slide.show").variant(.large)
        TransportButton(systemImage: "next")
        Divider()
        TransportButton(systemImage: "rotate.left")
        TransportButton(systemImage: "rotate.right")
        Divider()
        TransportButton(systemImage: "delete.item")
      }
    }
    .frame(width: 756, height: 680)
    .position(x: 492, y: 366)
    GadgetSidebar {
      ClockGadget("")
      SlideShowGadget {
        Thumbnail().variant(.sea)
      }
      FeedGadget("View headlines")
      Spacer()
    }
    .frame(width: 150, height: 738)
    .position(x: 949, y: 369)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartOrb()
    QuickLaunch {
      IconButton("show.desktop")
      IconButton("switch.windows")
    }
    TaskbarButton("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery").selected()
    NotificationArea {
      TrayIcon("wifi")
      TrayIcon("volume")
      TrayIcon("security")
      Clock("11:20 AM")
    }
  }
}
```

## Windows Mail

Outlook Express's successor: the folders, the Inbox with the unread messages in bold, the preview pane and the light
toolbar with its search box.

```mockitdown pack="vista" source="true" chrome="none" title="Windows Mail" height="768"
// Windows Mail (2007), Outlook Express's successor in Windows Vista: the menus File, Edit, View, Tools, Message and
// Help, the light toolbar (Create Mail, Reply, Reply All, Forward, Send/Receive, Contacts, Windows Calendar) with the
// search box, the folders of Local Folders and Microsoft Communities, the Inbox with the unread messages in bold, the
// preview pane with its header band, and the status bar. Every person and message is invented.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 42)
    Window("Inbox - Windows Mail", systemImage: "windows.mail") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Tools")
        MenuBarItem("Message")
        MenuBarItem("Help")
      }
      ToolBar {
        ToolBarButton("Create Mail", systemImage: "create.mail", dropdown: true)
        Divider()
        ToolBarButton("Reply", systemImage: "reply")
        ToolBarButton("Reply All", systemImage: "reply.all")
        ToolBarButton("Forward", systemImage: "forward.mail")
        Divider()
        ToolBarButton("Send/Receive", systemImage: "send.receive", dropdown: true)
        ToolBarButton("Contacts", systemImage: "contacts")
        ToolBarButton("Windows Calendar", systemImage: "calendar")
        Spacer()
        SearchBox()
      }
      HStack(spacing: 0) {
        TreeView {
          TreeViewItem("Local Folders", systemImage: "local.folders", expanded: true) {
            TreeViewItem("**Inbox (2)**", systemImage: "inbox").selected()
            TreeViewItem("Outbox", systemImage: "outbox")
            TreeViewItem("Sent Items", systemImage: "sent.items")
            TreeViewItem("Deleted Items", systemImage: "deleted.items")
            TreeViewItem("Drafts", systemImage: "drafts")
            TreeViewItem("Junk E-mail", systemImage: "junk.mail")
          }
          TreeViewItem("Microsoft Communities", systemImage: "communities")
        }
        .frame(width: 190)
        .frame(maxHeight: .infinity)
        VStack(spacing: 0) {
          ListView(columns: ["From", "Subject", "Received"], sortColumn: 2, selectedRows: [0]) {
            TableRow { Text("**Dana Whitfield**"); Text("**Saturday's picnic**"); Text("**5/19/2007 9:41 AM**") }
            TableRow { Text("**Garden Club**"); Text("**June newsletter**"); Text("**5/19/2007 8:02 AM**") }
            TableRow { Text("Sam Okafor"); Text("Photos from the lake"); Text("5/18/2007 7:55 PM") }
            TableRow { Text("Harbor Library"); Text("Your books are due"); Text("5/17/2007 10:12 AM") }
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
          PreviewPane(spacing: 0) {
            PropertyRow("From:", "Dana Whitfield")
            PropertyRow("To:", "Nathan")
            PropertyRow("Subject:", "Saturday's picnic")
            Text("Hi Nathan, we are meeting at the park by the harbor at noon. Bring the blue blanket and the kite!")
            Spacer()
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("4 message(s), 2 unread")
        StatusBarPanel("Working Online").frame(width: 130)
      }
    }
    .frame(width: 756, height: 680)
    .position(x: 492, y: 366)
    GadgetSidebar {
      ClockGadget("")
      SlideShowGadget {
        Thumbnail().variant(.winter)
      }
      FeedGadget("View headlines")
      Spacer()
    }
    .frame(width: 150, height: 738)
    .position(x: 949, y: 369)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartOrb()
    QuickLaunch {
      IconButton("show.desktop")
      IconButton("switch.windows")
    }
    TaskbarButton("Inbox - Windows Mail", systemImage: "windows.mail").selected()
    NotificationArea {
      TrayIcon("wifi")
      TrayIcon("volume")
      TrayIcon("security")
      Clock("9:52 AM")
    }
  }
}
```

## Options dialog with every control

A property sheet in a dialog frame (`DialogBody(variant: "help")` keeps only **?** and **Close**).
**Browse…** is hovered (light blue), **OK** is the default button, **Apply** is disabled.

```mockitdown pack="vista" source="true" appearance="both" width="580" height="520" title="Backup Options"
DialogBody(variant: "help") {
  TabControl(selection: "General") {
    TabPage("General") {
      HStack(alignment: .top, spacing: 12) {
        VStack(alignment: .leading, spacing: 8) {
          GroupBox("Back up to") {
            DropDownList(items: ["Local Disk (D:)", "Removable Disk (E:)"], selection: "Local Disk (D:)")
            TextBox(text: "D:\\Backups\\Weekly").state(.focused)
            HStack { Spacer(); PushButton("Browse...").state(.hover) }
          }
          GroupBox("Schedule") {
            RadioButtonList(items: ["Every day", "Every week", "Only when I ask"], selection: "Every week")
            DateTimePicker("Starting:", selection: "2007-01-30")
            UpDown("Copies to keep:", value: 4)
          }
        }
        .frame(maxWidth: .infinity)
        VStack(alignment: .leading, spacing: 8) {
          GroupBox("Options") {
            CheckBox("Verify data after backup", checked: true)
            CheckBox("Include system files", checked: .mixed)
            CheckBox("Shut down when finished")
            CheckBox("Encrypt backup").disabled()
          }
          GroupBox("Compression") {
            TrackBar(value: 6, in: 0...10, ticks: 10, minLabel: "Fast", maxLabel: "Small")
          }
          GroupBox("Last backup") {
            ProgressBar(value: 0.62)
            ProgressBar(value: 0.4).variant(.paused)
            Text("1,204 of 1,942 files copied")
          }
        }
        .frame(maxWidth: .infinity)
      }
    }
    TabPage("Exclusions") { }
    TabPage("Advanced") { }
  }
  .frame(maxHeight: .infinity)
  HStack(spacing: 8) {
    Spacer()
    DefaultButton("OK")
    PushButton("Cancel")
    PushButton("Apply").disabled()
  }
}
```

## Explorer

The Documents folder in Details view: the glass navigation bar with the round Back/Forward buttons,
breadcrumb and search box, the command bar, the Favorite Links pane, the selected row in Explorer's
light-blue highlight, and the Details pane at the foot. The bars are an `ExplorerBars` component in
[`mockups/vista/shell.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/vista/shell.mockitdown) (a [component file](../components.md#importing-a-component-library)).

```mockitdown pack="vista" source="true" appearance="both" width="840" height="560" title="Documents"
import "vista/shell"

VStack(spacing: 0) {
  ExplorerBars(path: ["Alex", "Documents", "Projects"]) {
    CommandButton("Organize", dropdown: true)
    CommandButton("Views", systemImage: "views", dropdown: true)
    CommandButton("Share", systemImage: "person.2")
    CommandButton("Burn", systemImage: "burn")
  }
  HStack(spacing: 0) {
    NavigationPane("Favorite Links") {
      FavoriteLink("Documents", systemImage: "documents").selected()
      FavoriteLink("Pictures", systemImage: "pictures")
      FavoriteLink("Music", systemImage: "music")
      FavoriteLink("Recently Changed", systemImage: "clock")
      FavoriteLink("Searches", systemImage: "search")
      FavoriteLink("Public", systemImage: "person.2")
    } footer: {
      TreeView {
        TreeViewItem("Folders", expanded: true) {
          TreeViewItem("Desktop", systemImage: "folder", hasChildren: true)
          TreeViewItem("Alex", systemImage: "folder", expanded: true) {
            TreeViewItem("Documents", systemImage: "folder", selected: true)
            TreeViewItem("Downloads", systemImage: "folder")
          }
        }
      }
    }
    ListView(columns: ["Name", "Date modified", "Type", "Size"], sortColumn: 0, selectedRows: [2]) {
      TableRow { Label("Field notes", systemImage: "folder"); Text("1/12/2007 9:14 AM"); Text("File Folder"); Text("") }
      TableRow { Label("Harbor survey", systemImage: "folder"); Text("1/28/2007 4:02 PM"); Text("File Folder"); Text("") }
      TableRow { Label("Grant proposal.docx", systemImage: "doc"); Text("1/30/2007 11:47 AM"); Text("Document"); Text("86 KB") }
      TableRow { Label("Tide tables.xlsx", systemImage: "chart.bar"); Text("1/29/2007 8:20 PM"); Text("Spreadsheet"); Text("212 KB") }
      TableRow { Label("Reef photos.zip", systemImage: "archivebox"); Text("1/22/2007 6:31 PM"); Text("Compressed Folder"); Text("18.4 MB") }
      TableRow { Label("Readme.txt", systemImage: "doc"); Text("12/02/2006 10:05 AM"); Text("Text Document"); Text("2 KB") }
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  DetailsPane("Grant proposal.docx", subtitle: "Document", systemImage: "doc") {
    PropertyRow("Authors:", "Alex Morgan")
    PropertyRow("Date modified:", "1/30/2007 11:47 AM")
    PropertyRow("Tags:", "Add a tag")
    PropertyRow("Size:", "86.0 KB")
    PropertyRow("Title:", "Harbor restoration")
    PropertyRow("Rating:", "★★★★☆")
  }
}
```

## Control Panel

The category view of a settings window: green category titles with blue task links under each, and
the Control Panel Home / Classic View switch on the left.

```mockitdown pack="vista" width="840" height="540" title="Control Panel"
import "vista/shell"

VStack(spacing: 0) {
  ExplorerBars(path: ["Control Panel"], search: "Search") { }
  HStack(alignment: .top, spacing: 0) {
    NavigationPane {
      FavoriteLink("Control Panel Home").selected()
      FavoriteLink("Classic View")
    } footer: {
      SysLink("Recent tasks")
      SysLink("Change the screen saver")
      SysLink("Adjust screen resolution")
    }
    .frame(maxHeight: .infinity)
    Grid(columns: 2, spacing: 22) {
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("System and Maintenance", systemImage: "gear").state(.hover)
        SysLink("Get started").padding(.leading, 46)
        SysLink("Back up your computer").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("User Accounts", systemImage: "user.accounts")
        SysLink("Add or remove user accounts").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("Security", systemImage: "security")
        SysLink("Check for updates").padding(.leading, 46)
        SysLink("Allow a program through the firewall").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("Appearance and Personalization", systemImage: "photo")
        SysLink("Change desktop background").padding(.leading, 46)
        SysLink("Adjust screen resolution").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("Network and Internet", systemImage: "globe")
        SysLink("View network status and tasks").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("Clock, Language, and Region", systemImage: "clock")
        SysLink("Change display language").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("Hardware and Sound", systemImage: "printer")
        SysLink("Play CDs or other media automatically").padding(.leading, 46)
      }
      VStack(alignment: .leading, spacing: 3) {
        CategoryLink("Ease of Access", systemImage: "person.circle")
        SysLink("Optimize visual display").padding(.leading, 46)
      }
    }
    .padding(24)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.surface)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
}
```

## User Account Control

The consent prompt: the coloured banner with the shield (amber for an unidentified program), the
program's name and publisher, **Details**, and the Allow / Cancel command links. Every elevation in
Vista passed through this dialog.

```mockitdown pack="vista" appearance="both" width="480" height="380" title="User Account Control"
DialogBody {
  ConsentBanner("An unidentified program wants access to your computer", severity: .warning, systemImage: "shield")
  Text("Don't run the program unless you know where it's from or you've used it before.")
    .padding(.top, 14)
  HStack(spacing: 10) {
    Image(systemName: "app").font(.system(size: 30)).foregroundStyle(.accent)
    VStack(alignment: .leading, spacing: 1) {
      Text("tidesync-setup.exe")
      Text("Unidentified Publisher").foregroundStyle(.secondary)
    }
  }
  .padding(.leading, 10)
  CommandLink("Cancel", subtitle: "I don't know where this program is from or what it's for.")
  CommandLink("Allow", subtitle: "I trust this program. I know where it's from or I've used it before.").state(.hover)
  Spacer()
  DialogFooter {
    ExpandoButton("Details")
    Spacer()
    PushButton("Cancel")
  }
}
```

## Annotated Aero wizard

An Aero wizard page: the big blue main instruction (#1), the options (#2), the green progress bar
with its sheen (#3), and **Next** (#4) on the grey footer.

```mockitdown pack="vista" width="560" height="440" title="Set Up a Backup"
DialogBody {
  Wizard("Where do you want to save your backup?", subtitle: "Choose a drive with enough free space for the files you back up.") {
    RadioButtonList(items: ["On a hard disk, CD, or DVD:", "On a network:"], selection: "On a hard disk, CD, or DVD:")
      .callout(2, alignment: .trailing)
    DropDownList(items: ["Local Disk (D:)  48.2 GB free"], selection: "Local Disk (D:)  48.2 GB free")
      .padding(.leading, 18)
    ProgressBar("Space used on Local Disk (D:)", value: 0.58)
      .callout(3, alignment: .trailing)
    SysLink("Why don't I see my hard disk?")
  } actions: {
    DefaultButton("Next").callout(4, alignment: .topTrailing)
    PushButton("Cancel")
  }
  .callout(1, alignment: .topLeading, inset: true)
}
.padding(0)
```
