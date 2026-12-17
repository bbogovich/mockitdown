# Windows XP (Luna)

The **winxp** pack imitates **Windows XP** (2001) in its default **Luna Blue** visual style: the
saturated blue title bar with rounded top corners and the white Trebuchet MS caption, the glossy blue
Minimize/Maximize and red-orange Close buttons, beige `#ece9d8` dialog surfaces, rounded push buttons
with the orange hover and blue default-button glows, green check marks and green progress blocks,
the orange line on the selected tab, the green **start** button on the blue taskbar, Explorer's blue
task pane, and the Welcome screen. Text is Tahoma 8 pt (11 px). The start button, the All Programs menu,
Explorer's menu bar and Windows Media Player carry the Windows flag, drawn in the pack's own stylesheet (see
the trademarks notice on the [reference page](../reference/winxp.md)); every person, song, message and
document is invented, and the wallpaper is a drawn hill under a blue sky in the manner of *Bliss*, never the
photograph.

How Windows XP brought themes and smooth letters to home computers is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#windows-xp).

The screen is the 800 × 600 display of the Windows XP screenshots, in 32-bit colour, so pictures are shown as
they are. The pack draws its own icons in colour: the Windows flag, My Computer, My Documents, My Pictures, My
Music, My Network Places, the Recycle Bin, Internet Explorer, Outlook Express, Windows Media Player, Paint,
Notepad, the Calculator, the Command Prompt, Control Panel, the Start menu's places, Explorer's and Outlook
Express's toolbar buttons and folders, drives, the player's transport and Paint's sixteen tools; other icons are
written as their words. Shared examples are drawn with the controls XP had: a segmented control as option
buttons, a switch as a check box, a search field as a plain edit control and a toast as a notification balloon
in the middle of the screen.

[Select it](../tour.md#choosing-a-pack) with `import WindowsXP` (also `WinXP`, `Luna`) or `pack="winxp"` on the fence. A desktop
fence gets the Luna window frame automatically; use `chrome="none"` for full-screen scenes. Element
names follow Win32 and the XP shell: `Window`, `DialogBody`, `MessageBox`, `Wizard`, `TabControl`,
`TabPage`, `GroupBox`, `PushButton`, `DefaultButton`, `CheckBox`, `OptionButton`, `RadioButtonList`,
`TextBox`, `ComboBox`, `UpDown`, `TrackBar`, `ProgressBar`, `DateTimePicker`, `MonthCalendar`,
`ListView`, `TreeView`, `StatusBar`, `MenuBar`, `ToolBar`, `AddressBar`, `TaskPane`,
`TaskPaneSection`, `TaskLink`, `Desktop`, `DesktopIcon`, `Taskbar`, `StartButton`, `StartMenu`,
`NotificationArea`, `Balloon`, `WelcomeScreen` and `UserTile` — `mockitdown elements winxp` lists
them all. The dark appearance is a "Luna Noir" variant: black glossy title bars, charcoal surfaces
and orange highlights.

## The Windows XP desktop

The desktop as it looks a minute after logging on: the Recycle Bin at the bottom right of the hill, My Computer
open on its drives with the task pane, and the **start** menu open with the user's picture, the pinned and
frequently used programs, the places on the right and **All Programs** beside it, Windows Catalog and Windows
Update first under the Windows flag.

```mockitdown pack="winxp" source="true" chrome="none" title="Windows XP desktop" appearance="both" height="600"
// Windows XP (2001) in the Luna Blue visual style on an 800 x 600 screen in 32-bit colour: the rolling green hill
// under a blue sky, the Recycle Bin at the bottom right, My Computer open on its drives with Explorer's task pane,
// and the two-column Start menu open over the taskbar with All Programs beside it, Windows Catalog and Windows
// Update first under the Windows flag. The Start menu has the focus, so My Computer's title bar is pale and its
// taskbar button is not pressed.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 758, y: 534)
    Window("My Computer", systemImage: "my.computer") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Favorites")
        MenuBarItem("Tools")
        MenuBarItem("Help")
        Spacer()
        Throbber()
      }
      ToolBar {
        BackButton()
        ForwardButton()
        UpButton()
        Divider()
        ToolBarButton("Search", systemImage: "search")
        ToolBarButton("Folders", systemImage: "folders")
        Divider()
        ToolBarButton(systemImage: "views")
      }
      HStack(spacing: 4) {
        AddressBar("My Computer", systemImage: "my.computer")
        GoButton()
      }
      HStack(spacing: 0) {
        TaskPane {
          TaskPaneSection("System Tasks") {
            TaskLink("View system information", systemImage: "system.info")
            TaskLink("Add or remove programs", systemImage: "add.remove")
            TaskLink("Change a setting", systemImage: "change.setting")
          }
          TaskPaneSection("Other Places") {
            TaskLink("My Network Places", systemImage: "network")
            TaskLink("My Documents", systemImage: "my.documents")
            TaskLink("Shared Documents", systemImage: "shared.documents")
            TaskLink("Control Panel", systemImage: "control.panel")
          }
          TaskPaneSection("Details") {
            Text("**My Computer**")
            Text("System Folder")
          }
        }
        .frame(width: 168)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 4) {
          GroupHeader("Files Stored on This Computer")
          IconView {
            FileIcon("Shared Documents", systemImage: "shared.documents").variant(.tiles)
            FileIcon("Nathan's Documents", systemImage: "folder").variant(.tiles)
          }
          GroupHeader("Hard Disk Drives")
          IconView {
            FileIcon("Local Disk (C:)", systemImage: "drive").variant(.tiles)
          }
          GroupHeader("Devices with Removable Storage")
          IconView {
            FileIcon("3½ Floppy (A:)", systemImage: "floppy").variant(.tiles)
            FileIcon("CD Drive (D:)", systemImage: "cdrom").variant(.tiles)
          }
          Spacer()
        }
        .padding(8)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .variant(.inactive)
    .frame(width: 414, height: 496)
    .position(x: 590, y: 254)
    StartMenu("Nathan", systemImage: "user.picture") {
      StartMenuPrograms {
        StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")
        StartMenuItem("E-mail", subtitle: "Outlook Express", systemImage: "email")
        Divider()
        StartMenuItem("Windows Media Player", systemImage: "media.player")
        StartMenuItem("Paint", systemImage: "paint")
        StartMenuItem("Notepad", systemImage: "notepad")
        StartMenuItem("Calculator", systemImage: "calculator")
        StartMenuItem("Command Prompt", systemImage: "command.prompt")
        Spacer()
        AllProgramsButton().selected()
      }
      StartMenuPlaces {
        StartMenuItem("My Documents", systemImage: "my.documents")
        StartMenuItem("My Recent Documents", systemImage: "recent.documents", submenu: true)
        StartMenuItem("My Pictures", systemImage: "my.pictures")
        StartMenuItem("My Music", systemImage: "my.music")
        StartMenuItem("My Computer", systemImage: "my.computer")
        Divider()
        StartMenuItem("Control Panel", systemImage: "control.panel")
        StartMenuItem("Printers and Faxes", systemImage: "printers.faxes")
        Divider()
        StartMenuItem("Help and Support", systemImage: "help")
        StartMenuItem("Search", systemImage: "search")
        StartMenuItem("Run...", systemImage: "run")
      }
    } actions: {
      LogOffButton()
      TurnOffButton()
    }
    .frame(width: 380, height: 476)
    .position(x: 190, y: 332)
    CascadeMenu {
      MenuItem("Windows Catalog", systemImage: "windows.catalog")
      MenuItem("Windows Update", systemImage: "windows.update")
      Divider()
      MenuItem("Accessories", systemImage: "programs") { MenuItem("Calculator", systemImage: "calculator") }
      MenuItem("Games", systemImage: "programs") { MenuItem("Solitaire") }
      MenuItem("Startup", systemImage: "programs") { MenuItem("(Empty)") }
      MenuItem("Internet Explorer", systemImage: "internet")
      MenuItem("Outlook Express", systemImage: "outlook.express")
      MenuItem("Remote Assistance", systemImage: "help")
      MenuItem("Windows Media Player", systemImage: "media.player")
      MenuItem("Windows Messenger", systemImage: "messenger")
    }
    .frame(width: 214)
    .position(x: 297, y: 400)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton().selected()
    TaskbarButton("My Computer", systemImage: "my.computer")
    NotificationArea {
      TrayIcon("volume")
      TrayIcon("security")
      Clock("10:35 AM")
    }
  }
}
```

## Applications running

Outlook Express reading the Inbox in front of Windows Media Player and My Computer, a taskbar button for each
window, the active one pressed.

```mockitdown pack="winxp" source="true" chrome="none" title="Outlook Express, Windows Media Player and My Computer" appearance="both" height="600"
// Windows XP with applications running: My Computer and Windows Media Player behind Outlook Express, which is
// reading the Inbox. Only the front window is active: its title bar the saturated Luna blue, the others pale; the
// taskbar holds a button for each window, Outlook Express's pressed.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 758, y: 534)
    Window("My Computer", systemImage: "my.computer") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Favorites")
        MenuBarItem("Tools")
        MenuBarItem("Help")
        Spacer()
        Throbber()
      }
      ToolBar {
        BackButton()
        ForwardButton()
        UpButton()
        Divider()
        ToolBarButton("Search", systemImage: "search")
        ToolBarButton("Folders", systemImage: "folders")
      }
      HStack(spacing: 0) {
        TaskPane {
          TaskPaneSection("System Tasks") {
            TaskLink("View system information", systemImage: "system.info")
            TaskLink("Add or remove programs", systemImage: "add.remove")
          }
        }
        .frame(width: 150)
        .frame(maxHeight: .infinity)
        VStack(alignment: .leading, spacing: 4) {
          GroupHeader("Hard Disk Drives")
          IconView {
            FileIcon("Local Disk (C:)", systemImage: "drive").variant(.tiles)
          }
          Spacer()
        }
        .padding(8)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .variant(.inactive)
    .frame(width: 400, height: 300)
    .position(x: 206, y: 156)
    MediaPlayer("Windows Media Player") {
      HStack(spacing: 0) {
        PlayerTaskList {
          PlayerTask("Now Playing").selected()
          PlayerTask("Media Guide")
          PlayerTask("Copy from CD")
          PlayerTask("Media Library")
          PlayerTask("Radio Tuner")
          Spacer()
          WindowsLogo()
        }
        .frame(width: 84)
        VStack(spacing: 0) {
          NowPlaying(spacing: 2) {
            Text("The Lanterns")
            Text("Harbour Lights").font(.title2)
            Spacer()
          }
          PlayerStatus(spacing: 0) {
            Text("Playing")
            Spacer()
            Text("01:24")
          }
        }
      }
      TransportBar {
        TransportButton(systemImage: "pause").variant(.large)
        TransportButton(systemImage: "stop")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "speaker")
        Slider(value: 70, in: 0...100).frame(width: 60)
      }
    }
    .variant(.inactive)
    .frame(width: 370, height: 300)
    .position(x: 608, y: 180)
    Window("Inbox - Outlook Express", systemImage: "outlook.express") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Tools")
        MenuBarItem("Message")
        MenuBarItem("Help")
        Spacer()
        Throbber()
      }
      ToolBar {
        ToolBarButton("Create Mail", systemImage: "create.mail")
        Divider()
        ToolBarButton("Reply", systemImage: "reply")
        ToolBarButton("Reply All", systemImage: "reply.all")
        ToolBarButton("Forward", systemImage: "forward.mail")
        Divider()
        ToolBarButton("Delete", systemImage: "delete.item")
        ToolBarButton("Send/Recv", systemImage: "send.receive")
      }
      .variant(.large)
      FolderBar("Inbox")
      HStack(spacing: 2) {
        TreeView {
          TreeViewItem("Local Folders", systemImage: "local.folders", expanded: true) {
            TreeViewItem("**Inbox (2)**", systemImage: "inbox").selected()
            TreeViewItem("Outbox", systemImage: "outbox")
            TreeViewItem("Sent Items", systemImage: "sent.items")
            TreeViewItem("Deleted Items", systemImage: "deleted.items")
            TreeViewItem("Drafts", systemImage: "drafts")
          }
        }
        .frame(width: 140)
        .frame(maxHeight: .infinity)
        VStack(spacing: 2) {
          ListView(columns: ["From", "Subject", "Received"], sortColumn: 2, selectedRows: [0]) {
            TableRow { Text("**Dana Whitfield**"); Text("**Saturday's picnic**"); Text("**5/18/2002 9:41 AM**") }
            TableRow { Text("**Garden Club**"); Text("**June newsletter**"); Text("**5/18/2002 8:02 AM**") }
            TableRow { Text("Sam Okafor"); Text("Photos from the lake"); Text("5/17/2002 7:55 PM") }
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
          PreviewPane(spacing: 0) {
            PropertyRow("From:", "Dana Whitfield")
            PropertyRow("Subject:", "Saturday's picnic")
            Text("Hi Nathan, we are meeting at the park at noon. Bring the blue blanket!")
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("3 message(s), 2 unread")
        StatusBarPanel("Working Online").frame(width: 120)
      }
    }
    .frame(width: 560, height: 380)
    .position(x: 330, y: 352)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton()
    TaskbarButton("My Computer", systemImage: "my.computer")
    TaskbarButton("Windows Media Player", systemImage: "media.player")
    TaskbarButton("Inbox - Outlook Express", systemImage: "outlook.express").selected()
    NotificationArea {
      TrayIcon("volume")
      TrayIcon("security")
      Clock("10:58 AM")
    }
  }
}
```

## Windows Media Player

Windows Media Player 8 in its default skin: the task list with the Windows flag at its foot, Now Playing with the
playlist, the green status line and the round transport buttons.

```mockitdown pack="winxp" source="true" chrome="none" title="Windows Media Player" height="600"
// Windows XP: Windows Media Player 8 in its default skin, stopped and Ready: the task list down its left side with
// Now Playing chosen and the Windows flag at its foot, the black Now Playing pane with the artist and the title, the
// playlist beside it with the current song in red, the green status line, and the round transport buttons with the
// seek and volume sliders along the bottom.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 758, y: 534)
    MediaPlayer("Windows Media Player") {
      HStack(spacing: 0) {
        PlayerTaskList {
          PlayerTask("Now Playing").selected()
          PlayerTask("Media Guide")
          PlayerTask("Copy from CD")
          PlayerTask("Media Library")
          PlayerTask("Radio Tuner")
          PlayerTask("Copy to CD or Device")
          PlayerTask("Skin Chooser")
          Spacer()
          WindowsLogo()
        }
        .frame(width: 92)
        VStack(spacing: 0) {
          HStack(spacing: 0) {
            NowPlaying(spacing: 2) {
              Text("The Lanterns")
              Text("Harbour Lights (radio edit)").font(.title2)
              Spacer()
            }
            Playlist("Sample Playlist") {
              PlaylistItem("Harbour Lights (radio edit)").selected()
              PlaylistItem("Northern Road")
              PlaylistItem("Paper Boats")
              PlaylistItem("Last Ferry Home")
            }
            .frame(width: 196)
          }
          PlayerStatus(spacing: 0) {
            Text("Ready")
            Spacer()
            Text("00:00")
          }
        }
      }
      TransportBar {
        TransportButton(systemImage: "play").variant(.large)
        TransportButton(systemImage: "stop")
        TransportButton(systemImage: "previous")
        TransportButton(systemImage: "next")
        TransportButton(systemImage: "speaker")
        Slider(value: 70, in: 0...100).frame(width: 60)
        Slider(value: 0, in: 0...100).frame(width: 150)
      }
    }
    .frame(width: 660, height: 460)
    .position(x: 392, y: 280)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton()
    TaskbarButton("Windows Media Player", systemImage: "media.player").selected()
    NotificationArea {
      TrayIcon("volume")
      TrayIcon("security")
      Clock("11:01 AM")
    }
  }
}
```

## Outlook Express

Outlook Express 6 with its large toolbar buttons, the folder bar, the Folders tree over the Contacts, the message
list and the preview pane.

```mockitdown pack="winxp" source="true" chrome="none" title="Outlook Express" height="600"
// Windows XP: Outlook Express 6 reading the Inbox: the menus and the large toolbar buttons with their labels, the
// Windows flag at the end of the menu bar, the blue folder bar, the Folders tree over the Contacts list, the message
// list with the unread messages in bold, the preview pane with the message's header, and the status bar.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 758, y: 534)
    Window("Inbox - Outlook Express", systemImage: "outlook.express") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Tools")
        MenuBarItem("Message")
        MenuBarItem("Help")
        Spacer()
        Throbber()
      }
      ToolBar {
        ToolBarButton("Create Mail", systemImage: "create.mail")
        Divider()
        ToolBarButton("Reply", systemImage: "reply")
        ToolBarButton("Reply All", systemImage: "reply.all")
        ToolBarButton("Forward", systemImage: "forward.mail")
        Divider()
        ToolBarButton("Print", systemImage: "printer")
        ToolBarButton("Delete", systemImage: "delete.item")
        Divider()
        ToolBarButton("Send/Recv", systemImage: "send.receive")
        Divider()
        ToolBarButton("Addresses", systemImage: "addresses")
        ToolBarButton("Find", systemImage: "search")
      }
      .variant(.large)
      FolderBar("Inbox")
      HStack(spacing: 2) {
        VStack(spacing: 0) {
          PaneHeader("Folders")
          TreeView {
            TreeViewItem("Outlook Express", systemImage: "outlook.express", expanded: true) {
              TreeViewItem("Local Folders", systemImage: "local.folders", expanded: true) {
                TreeViewItem("**Inbox (2)**", systemImage: "inbox").selected()
                TreeViewItem("Outbox", systemImage: "outbox")
                TreeViewItem("Sent Items", systemImage: "sent.items")
                TreeViewItem("Deleted Items", systemImage: "deleted.items")
                TreeViewItem("Drafts", systemImage: "drafts")
              }
            }
          }
          .frame(maxHeight: .infinity)
          PaneHeader("Contacts")
          TreeView {
            TreeViewItem("Dana Whitfield", systemImage: "contacts")
            TreeViewItem("Garden Club", systemImage: "contacts")
            TreeViewItem("Sam Okafor", systemImage: "contacts")
          }
          .frame(height: 96)
        }
        .frame(width: 180)
        .frame(maxHeight: .infinity)
        VStack(spacing: 2) {
          ListView(columns: ["From", "Subject", "Received"], sortColumn: 2, selectedRows: [0]) {
            TableRow { Text("**Dana Whitfield**"); Text("**Saturday's picnic**"); Text("**5/18/2002 9:41 AM**") }
            TableRow { Text("**Garden Club**"); Text("**June newsletter**"); Text("**5/18/2002 8:02 AM**") }
            TableRow { Text("Sam Okafor"); Text("Photos from the lake"); Text("5/17/2002 7:55 PM") }
            TableRow { Text("Dana Whitfield"); Text("Re: Recipe"); Text("5/16/2002 6:12 PM") }
            TableRow { Text("Microsoft Outlook Express Team"); Text("Welcome to Outlook Express 6"); Text("5/14/2002 4:30 PM") }
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
          PreviewPane(spacing: 0) {
            PropertyRow("From:", "Dana Whitfield")
            PropertyRow("To:", "Nathan")
            PropertyRow("Subject:", "Saturday's picnic")
            Text("Hi Nathan, we are meeting at the park at noon on Saturday. Could you bring the blue blanket and some lemonade? See you there, Dana")
          }
          .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      StatusBar {
        StatusBarPanel("5 message(s), 2 unread")
        StatusBarPanel("Working Online").frame(width: 120)
      }
    }
    .frame(width: 720, height: 500)
    .position(x: 380, y: 270)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton()
    TaskbarButton("Inbox - Outlook Express", systemImage: "outlook.express").selected()
    NotificationArea {
      TrayIcon("volume")
      TrayIcon("security")
      Clock("9:44 AM")
    }
  }
}
```

## Paint

Paint with its tool box, the grey workspace round the picture and the colour box.

```mockitdown pack="winxp" source="true" chrome="none" title="Paint" height="600"
// Windows XP: Paint with a picture of a sailing boat under way, the brush chosen in the tool box at the left, the
// colour box along the bottom and the status bar; the picture sits at the top left of the grey workspace.
VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 758, y: 534)
    Window("untitled - Paint", systemImage: "paint") {
      MenuBar {
        MenuBarItem("File")
        MenuBarItem("Edit")
        MenuBarItem("View")
        MenuBarItem("Image")
        MenuBarItem("Colors")
        MenuBarItem("Help")
      }
      HStack(alignment: .top, spacing: 0) {
        PaintToolBox {
          PaintTool(systemImage: "freeSelect")
          PaintTool(systemImage: "select")
          PaintTool(systemImage: "eraser")
          PaintTool(systemImage: "fill")
          PaintTool(systemImage: "pick")
          PaintTool(systemImage: "magnifier")
          PaintTool(systemImage: "pencil")
          PaintTool(systemImage: "brush").selected()
          PaintTool(systemImage: "airbrush")
          PaintTool(systemImage: "text")
          PaintTool(systemImage: "line")
          PaintTool(systemImage: "curve")
          PaintTool(systemImage: "rectangle")
          PaintTool(systemImage: "polygon")
          PaintTool(systemImage: "ellipse")
          PaintTool(systemImage: "roundRect")
        }
        Workspace {
          Canvas {
            Rectangle().fill("#8ec8f6").frame(width: 400, height: 180).position(x: 200, y: 90)
            Circle().fill("#ffe23a").frame(width: 46, height: 46).position(x: 330, y: 52)
            Rectangle().fill("#1e5fae").frame(width: 400, height: 110).position(x: 200, y: 235)
            Rectangle().fill("#ffffff").frame(width: 6, height: 110).position(x: 170, y: 120)
            Rectangle().fill("#f4f0e0").frame(width: 56, height: 80).position(x: 142, y: 128)
            Rectangle().fill("#e8432c").frame(width: 70, height: 70).position(x: 205, y: 135)
            Rectangle().fill("#8a4a1e").frame(width: 150, height: 24).position(x: 170, y: 184)
            Rectangle().fill("#ffffff").frame(width: 300, height: 4).position(x: 220, y: 214)
            Rectangle().fill("#3c8a2e").frame(width: 90, height: 30).position(x: 45, y: 166)
          }
          .frame(width: 400, height: 290)
          .padding(4)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
      ColorBox(colors: ["#000000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080",
                        "#808040", "#004040", "#0080ff", "#004080", "#8000ff", "#804000",
                        "#ffffff", "#c0c0c0", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff",
                        "#ffff80", "#00ff80", "#80ffff", "#8080ff", "#ff0080", "#ff8040"],
               selection: "#000000")
      StatusBar {
        StatusBarPanel("For Help, click Help Topics on the Help Menu.")
        StatusBarPanel("").frame(width: 90)
        StatusBarPanel("").frame(width: 90)
      }
    }
    .frame(width: 620, height: 480)
    .position(x: 390, y: 270)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    StartButton()
    TaskbarButton("untitled - Paint", systemImage: "paint").selected()
    NotificationArea {
      TrayIcon("volume")
      TrayIcon("security")
      Clock("2:15 PM")
    }
  }
}
```

## Welcome screen

The log-on screen: dark blue bands with the light rules, the Windows flag on the left, user tiles on
the right and **Turn off computer** at the bottom.

```mockitdown pack="winxp" chrome="none" width="800" height="600" title="Welcome"
WelcomeScreen {
  WelcomeBand { Spacer() }
  HStack(spacing: 0) {
    VStack(alignment: .trailing, spacing: 16) {
      BrandGlyph()
      Text("Windows XP").font(.largeTitle).bold()
      Text("To begin, click your user name").font(.title3)
    }
    .frame(maxWidth: .infinity, alignment: .trailing)
    .padding(.trailing, 30)
    Divider().frame(height: 320)
    VStack(alignment: .leading, spacing: 12) {
      UserTile("Alex Morgan", image: "assets/images/avatar-1.svg")
      UserTile("Sam Rivera", subtitle: "Type your password", image: "assets/images/avatar-2.svg").selected()
      HStack(spacing: 4) {
        PasswordBox(text: "secret").frame(width: 150)
        GoButton(label: "")
      }
      .padding(.leading, 76)
      UserTile("Guest", image: "assets/images/avatar-5.svg")
    }
    .frame(maxWidth: .infinity, alignment: .leading)
    .padding(.leading, 30)
  }
  .frame(maxHeight: .infinity)
  WelcomeBand {
    TurnOffButton(label: "Turn off computer")
    Spacer()
    Text("After you log on, you can add or change accounts.\nJust go to Control Panel and click User Accounts.")
      .multilineTextAlignment(.trailing)
  }
}
```

## Options dialog with every control

A property sheet: `DialogBody(variant: "help")` turns the frame into a dialog with only **?** and
**Close**. `TabControl` draws the orange line on the selected tab, `GroupBox` the blue caption on the
etched frame. **OK** is the default button (blue glow), **Browse…** is hovered (orange glow) and
**Apply** is disabled.

```mockitdown pack="winxp" source="true" appearance="both" width="560" height="500" title="Backup Options"
DialogBody(variant: "help") {
  TabControl(selection: "General") {
    TabPage("General") {
      HStack(alignment: .top, spacing: 10) {
        VStack(alignment: .leading, spacing: 8) {
          GroupBox("Back up to") {
            ComboBox(items: ["Local Disk (D:)", "Removable Disk (E:)"], selection: "Local Disk (D:)")
            TextBox(text: "D:\\Backups\\Weekly").state(.focused)
            HStack { Spacer(); PushButton("Browse...").state(.hover) }
          }
          GroupBox("Schedule") {
            RadioButtonList(items: ["Every day", "Every week", "Only when I ask"], selection: "Every week")
            DateTimePicker("Starting:", selection: "2002-03-08")
            UpDown("Copies to keep:", value: 4)
          }
        }
        .frame(maxWidth: .infinity)
        VStack(alignment: .leading, spacing: 8) {
          GroupBox("Options") {
            CheckBox("Verify data after backup", checked: true)
            CheckBox("Include system files", checked: .mixed)
            CheckBox("Shut down when finished")
            CheckBox("Encrypt backup (needs NTFS)").disabled()
          }
          GroupBox("Compression") {
            TrackBar(value: 6, in: 0...10, ticks: 10, minLabel: "Fast", maxLabel: "Small")
          }
          GroupBox("Last backup") {
            ProgressBar(value: 0.62)
            Text("1,204 of 1,942 files copied")
          }
        }
        .frame(maxWidth: .infinity)
      }
    }
    TabPage("Exclusions") { }
    TabPage("Advanced") { }
    TabPage("Log") { }
  }
  .frame(maxHeight: .infinity)
  HStack(spacing: 6) {
    Spacer()
    DefaultButton("OK")
    PushButton("Cancel")
    PushButton("Apply").disabled()
  }
}
```

## Explorer

`My Documents` in Details view: the menu bar, the Standard Buttons toolbar with the green Back
arrow, the address bar with **Go**, the blue task pane with its collapsible boxes, and a `ListView`
with the selected row in the Luna highlight. The bars come from a custom `ExplorerBars` component in
[`mockups/winxp/shell.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/winxp/shell.mockitdown) (a [component file](../components.md#importing-a-component-library)).

```mockitdown pack="winxp" source="true" appearance="both" width="820" height="560" title="My Documents"
import "winxp/shell"

VStack(spacing: 0) {
  ExplorerBars(path: "C:\\Documents and Settings\\Alex\\My Documents")
  HStack(spacing: 0) {
    TaskPane {
      TaskPaneSection("File and Folder Tasks") {
        TaskLink("Rename this file", systemImage: "pencil")
        TaskLink("Move this file", systemImage: "folder")
        TaskLink("Copy this file", systemImage: "doc.on.doc")
        TaskLink("E-mail this file", systemImage: "envelope")
        TaskLink("Delete this file", systemImage: "xmark")
      }
      TaskPaneSection("Other Places") {
        TaskLink("Desktop", systemImage: "square.grid.2x2")
        TaskLink("Shared Documents", systemImage: "folder")
        TaskLink("My Computer", systemImage: "computer")
      }
      TaskPaneSection("Details") {
        Text("**Budget 2002.xls**")
        Text("Spreadsheet")
        Text("Date Modified: Friday, March 08, 2002, 4:21 PM")
        Text("Size: 48.5 KB")
      }
    }
    .frame(width: 210)
    .frame(maxHeight: .infinity)
    ListView(columns: ["Name", "Size", "Type", "Date Modified"], sortColumn: 0, selectedRows: [3]) {
      TableRow { Label("My Music", systemImage: "folder"); Text(""); Text("File Folder"); Text("2/14/2002 9:12 AM") }
      TableRow { Label("My Pictures", systemImage: "folder"); Text(""); Text("File Folder"); Text("3/02/2002 6:40 PM") }
      TableRow { Label("Recipes", systemImage: "folder"); Text(""); Text("File Folder"); Text("1/27/2002 8:03 PM") }
      TableRow { Label("Budget 2002.xls", systemImage: "chart.bar"); Text("49 KB"); Text("Spreadsheet"); Text("3/08/2002 4:21 PM") }
      TableRow { Label("Garden plan.doc", systemImage: "doc"); Text("112 KB"); Text("Document"); Text("2/20/2002 7:55 PM") }
      TableRow { Label("Holiday letter.doc", systemImage: "doc"); Text("36 KB"); Text("Document"); Text("12/11/2001 10:31 AM") }
      TableRow { Label("Mixtape.m3u", systemImage: "music.note"); Text("2 KB"); Text("Playlist"); Text("1/03/2002 11:47 PM") }
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  StatusBar {
    StatusBarPanel("Type: Spreadsheet  Date Modified: 3/08/2002 4:21 PM  Size: 48.5 KB")
    StatusBarPanel("48.5 KB").frame(width: 80)
    StatusBarPanel("My Computer").frame(width: 120)
  }
}
```

## Control Panel with an error

Category view of a settings window, with a modal `MessageBox` reporting a failure: the red error
icon, the message and a centred **OK** default button.

```mockitdown pack="winxp" width="820" height="560" title="Control Panel"
import "winxp/shell"

VStack(spacing: 0) {
  ExplorerBars(path: "Control Panel")
  HStack(spacing: 0) {
    TaskPane {
      TaskPaneSection("Control Panel", systemImage: "control.panel", variant: "special") {
        TaskLink("Switch to Classic View", systemImage: "arrow.right")
      }
      TaskPaneSection("See Also") {
        TaskLink("Software Update", systemImage: "globe")
        TaskLink("Help and Support", systemImage: "questionmark.circle")
        TaskLink("Other Control Panel Options", systemImage: "gear")
      }
    }
    .frame(width: 210)
    .frame(maxHeight: .infinity)
    VStack(alignment: .leading, spacing: 18) {
      Text("Pick a category").font(.title).foregroundStyle(.taskpaneTitle)
      Grid(columns: 2, spacing: 18) {
        CategoryLink("Appearance and Themes", systemImage: "photo")
        CategoryLink("Printers and Other Hardware", systemImage: "printer")
        CategoryLink("Network and Internet Connections", systemImage: "globe")
        CategoryLink("User Accounts", systemImage: "user.accounts")
        CategoryLink("Add or Remove Programs", systemImage: "archivebox").state(.hover)
        CategoryLink("Date, Time, Language, and Regional Options", systemImage: "clock")
        CategoryLink("Sounds, Speech, and Audio Devices", systemImage: "speaker")
        CategoryLink("Accessibility Options", systemImage: "person.circle")
        CategoryLink("Performance and Maintenance", systemImage: "gauge")
        CategoryLink("Security Center", systemImage: "shield")
      }
    }
    .padding(24)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.surface)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
}

MessageBox("Add or Remove Programs",
           message: "Contoso Updater could not be removed because the file CUPDATE.DLL is in use.\n\nClose all programs and then try again.",
           systemImage: "xmark", severity: .error, buttons: ["OK"])
```

## Annotated wizard

A wizard page inside a dialog frame: the white header band with title, subtitle and picture, the
body on the beige surface, and the etched line above **< Back**, **Next >** and **Cancel**. Choose
the folders to keep in sync (#1) and how conflicts are resolved (#2); the progress bar (#3) shows the
space the copy needs, and **Next >** (#4) is the default button.

```mockitdown pack="winxp" width="560" height="440" title="Sync Setup Wizard"
DialogBody {
  Wizard("Choose what to synchronize", subtitle: "You can change these settings later in Sync Options.", systemImage: "arrow.clockwise") {
    Text("Which folders do you want to keep in sync with the office server?")
    VStack(alignment: .leading, spacing: 5) {
      CheckBox("My Documents", checked: true)
      CheckBox("Desktop", checked: true)
      CheckBox("Favorites")
    }
    .callout(1, alignment: .trailing)
    RadioButtonList("When a file changed in both places:", items: ["Keep the newer copy", "Ask me every time"], selection: "Ask me every time")
      .callout(2, alignment: .trailing)
    ProgressBar("Space needed on the server: 312 MB of 500 MB", value: 0.62)
      .callout(3, alignment: .trailing)
  } actions: {
    PushButton("< Back")
    DefaultButton("Next >").callout(4, alignment: .topTrailing)
    PushButton("Cancel")
  }
}
.padding(0)
```
