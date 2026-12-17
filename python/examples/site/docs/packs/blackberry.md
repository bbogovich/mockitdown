# BlackBerry (BlackBerry OS 5)

The **blackberry** pack imitates **BlackBerry OS 5.0** on the **BlackBerry Bold 9700** (Research In Motion,
2009) in its default **Precision** theme. The Bold's landscape screen is 480 × 360 pixels, drawn one point a
pixel. The **status banner** runs across the top on a dark gradient (`#1B1B1B` to `#3A3A3A`): the time, the date
and the carrier at its left, the new-message, signal and battery indicators at its right. The **Home screen**
shows the dark wallpaper with a **dock** of application icons along the bottom, or the full **grid** of the
applications opened with the menu key; the focused icon is framed by the blue **highlight** (`#2F7BC9` to
`#1A4F8B`) and its name shows above. The BlackBerry had a trackball and keys, no touch screen, so focus is shown
by the highlight alone. Text is set in BBAlpha Sans. The Precision theme had no dark variant, so the dark
appearance repeats the light one. The device's case is drawn round the screen; icons are the pack's own, the
BlackBerry logo among them, and photographs are shown as the colour screen showed them.

Applications put a light grey **title bar** under the banner, with their icon and title. **Lists** are white
with thin rules, one row per item (its icon, the title in bold over the subtitle, the time at the right) under
grey **date separators**, the focused row in the highlight. The **BlackBerry menu** opens as a white list at the
right of the screen, the full height of it, each item with its icon. **Dialogs** are rounded grey boxes in the
middle of the screen with their icon, the message and a vertical stack of buttons, the first focused. **Choice
fields** show their value with a small down arrow, **check boxes** are small square boxes with a tick, and
**edit fields** sit on a thin underline.

How the BlackBerry grew from a two-way pager with a trackwheel into a phone with push e-mail is told on the
History page [Handhelds](../history/handhelds.md#blackberry).

[Select it](../tour.md#choosing-a-pack) with `import BlackBerry` (also `BlackBerryOS`, `RIM`) or `pack="blackberry"`. Every device is the
whole 480 × 360 screen with no chrome, for a `HomeScreen` (the `Banner`, an `IconGrid` or a `Dock` of
`AppIcon`s) or a `MainScreen` (the `Banner`, a `TitleBar` and the application's fields); an unpositioned
`MenuPopup` of `MenuItem`s opens at the right of a `MainScreen` and a `Dialog` sits in its middle. Applications
are built from `ListField` and `ListRow`, `LabelField`, `EditField`, `ObjectChoiceField`, `CheckboxField`,
`RadioButtonField`, `ButtonField`, `SeparatorField`, `GaugeField` and `ActivityIndicator`; the banner holds
`Indicator`s. Shared examples are drawn with the pack's own icons and controls; those a 2009 handheld could not
show (dashboards, tables of data, kanban boards, chat, web shops, admin consoles, the desktop calendar, mail
client and list-and-detail layouts) are not offered for it.

## The Home screen

The Home screen with the status banner and the full grid of the applications, BlackBerry Messenger focused.
This is the gallery's `blackberry-desktop` example.

```mockitdown source="true" device="phone" chrome="none" title="The Home screen and the application grid" appearance="both" height="360"
// BlackBerry OS 5.0 on the BlackBerry Bold 9700's 480 x 360 screen, in the Precision theme: the Home screen
// with the status banner across the top (the time in large type, the date and the carrier at the left, the new
// messages, the 3G signal and the battery at the right) and the full grid of the applications opened over the
// dark wallpaper with the menu key, BlackBerry Messenger focused in the blue highlight with its name above.
import BlackBerry

HomeScreen {
  Banner(kind: "home") {
    Text("10:42")
    VStack(alignment: .leading, spacing: 0) {
      Text("Tue, Nov 24")
      Text("Contoso")
    }
    Spacer()
    Indicator("2", icon: "msg-unread")
    Indicator("1", icon: "bbm")
    Indicator("3G", icon: "signal", kind: "signal")
    Indicator(icon: "battery")
  }
  IconGrid {
    AppIcon("Messages", icon: "messages")
    AppIcon("Text Messages", icon: "text-messages")
    AppIcon("BlackBerry Messenger", icon: "bbm").selected()
    AppIcon("Browser", icon: "browser")
    AppIcon("Contacts", icon: "contacts")
    AppIcon("Calendar", icon: "calendar")
    AppIcon("Call Log", icon: "phone")
    AppIcon("Media", icon: "media")
    AppIcon("Camera", icon: "camera")
    AppIcon("Pictures", icon: "pictures")
    AppIcon("Maps", icon: "maps")
    AppIcon("App World", icon: "app-world")
    AppIcon("Tasks", icon: "tasks")
    AppIcon("MemoPad", icon: "memopad")
    AppIcon("Calculator", icon: "calculator")
    AppIcon("Clock", icon: "clock")
    AppIcon("BrickBreaker", icon: "brickbreaker")
    AppIcon("Options", icon: "options")
  }
}
```

## Messages running

Messages full screen under the banner, the newest message focused and the BlackBerry menu open at the right
with Reply focused. This is the gallery's `blackberry-running` example.

```mockitdown source="true" device="phone" chrome="none" title="Messages with the BlackBerry menu" appearance="both" height="360"
// Messages running on BlackBerry OS 5.0, full screen under the status banner: the title bar, the messages of
// the last two days under their grey date separators, the newest unread one focused in the blue highlight, and
// the BlackBerry key's menu open at the right of the screen, the full height of it, with Reply focused.
import BlackBerry

MainScreen {
  Banner {
    Text("10:42a")
    Spacer()
    Indicator("2", icon: "msg-unread")
    Indicator("3G", icon: "signal", kind: "signal")
    Indicator(icon: "battery")
  }
  TitleBar("Messages", logo: "messages") {
    Text("2 new")
  }
  ListField {
    ListRow("Tue, Nov 24, 2009", kind: "date")
    ListRow("Ana Lima", subtitle: "Slides for Tuesday's meeting", detail: "10:31a", icon: "msg-unread").selected()
    ListRow("Ben Okafor", subtitle: "Re: Lunch on Friday?", detail: "9:58a", icon: "msg-unread")
    ListRow("Chen Wu", subtitle: "Can you call me back?", detail: "9:12a", icon: "text-messages")
    ListRow("Mon, Nov 23, 2009", kind: "date")
    ListRow("Contoso IT", subtitle: "Your new BlackBerry Bold is ready", detail: "4:45p", icon: "msg-read")
    ListRow("Ana Lima", subtitle: "Re: Quarterly figures", detail: "2:10p", icon: "msg-sent")
  }
  MenuPopup {
    MenuItem("Help", icon: "help")
    MenuItem("Open", icon: "open")
    MenuItem("Mark Unopened", icon: "msg-unread")
    MenuItem("Reply", icon: "reply").selected()
    MenuItem("Forward", icon: "forward")
    MenuItem("Reply to All", icon: "reply-all")
    MenuItem("Delete", icon: "delete")
    Divider()
    MenuItem("Compose Email", icon: "compose")
    MenuItem("Search", icon: "search")
    MenuItem("Options", icon: "options")
    MenuItem("Switch Application")
  }
}
```

## BlackBerry Messenger

A chat in BlackBerry Messenger: the contact's picture, name and status in the title bar, the conversation and
the message being typed.

```mockitdown source="true" device="phone" chrome="none" title="A BlackBerry Messenger chat" appearance="both" height="360"
// BlackBerry Messenger 5 running on BlackBerry OS 5.0: a chat with a contact under the status banner, her
// display picture, name and status message in the title bar, the conversation with each sender's name in bold
// and the message being typed in the edit field at the bottom.
import BlackBerry

MainScreen {
  Banner {
    Text("10:44a")
    Spacer()
    Indicator("1", icon: "bbm")
    Indicator("3G", icon: "signal", kind: "signal")
    Indicator(icon: "battery")
  }
  TitleBar("Ana Lima", subtitle: "Available - At the office until 6", logo: "person") {
    Indicator(icon: "available")
  }
  VStack(alignment: .leading, spacing: 4) {
    LabelField("**Ana Lima:** Morning! Did you get the slides for Tuesday?")
    LabelField("**Me:** Yes, thanks. I added the October figures.", kind: "me")
    LabelField("**Ana Lima:** Great. Are you at the office?")
    LabelField("**Me:** On my way, there in ten minutes", kind: "me")
    LabelField("**Ana Lima:** Ping me when you are in")
    Spacer()
  }
  SeparatorField()
  EditField(text: "Just parked, coming up")
}
```

## Calendar

Calendar's day view with a meeting reminder in the middle of the screen.

```mockitdown source="true" device="phone" chrome="none" title="Calendar's day with a reminder" appearance="both" height="360"
// Calendar running on BlackBerry OS 5.0: the day view of Tuesday, November 24, 2009 under the status banner,
// the hours from 8a in a grey column beside the day's appointments, and the reminder for the staff meeting in
// the middle of the screen with its icon, the message and the Open, Snooze and Dismiss buttons stacked.
import BlackBerry

MainScreen {
  Banner {
    Text("9:45a")
    Spacer()
    Indicator(icon: "alarm")
    Indicator("3G", icon: "signal", kind: "signal")
    Indicator(icon: "battery")
  }
  TitleBar("Tue, Nov 24, 2009", logo: "calendar") {
    Text("Day")
  }
  Table(rows: [["8a", ""], ["9a", "Call the bank"], ["10a", "Staff meeting (Room 4)"], ["11a", ""], ["12p", "Lunch with Ana"], ["1p", ""], ["2p", "Dentist"], ["3p", ""], ["4p", ""], ["5p", ""]])
  Dialog("Staff meeting at 10:00a in Room 4", icon: "alarm", buttons: ["Open", "Snooze", "Dismiss"])
}
```

## The dock, dialogs and fields

```mockitdown source="true" device="fit" title="The dock, a dialog and the fields"
import BlackBerry

HStack(alignment: .top, spacing: 16) {
  VStack(alignment: .leading, spacing: 8) {
    HomeScreen {
      Banner(kind: "home") {
        Text("10:42")
        Text("Tue, Nov 24")
        Spacer()
        Indicator(icon: "battery")
      }
      Dock {
        AppIcon("Messages", icon: "messages").selected()
        AppIcon("Browser", icon: "browser")
        AppIcon("Calendar", icon: "calendar")
        AppIcon("Contacts", icon: "contacts")
        AppIcon("Media", icon: "media")
      }
    }
    .frame(width: 360, height: 200)
    Dialog("Save changes to this message?", icon: "alert-question", buttons: ["Save", "Discard", "Cancel"], inline: true).frame(width: 360)
  }
  VStack(alignment: .leading, spacing: 8) {
    EditField("To:", text: "Ana Lima").frame(width: 300)
    EditField("Subject:", text: "Slides for Tuesday").frame(width: 300)
    ObjectChoiceField("Send Using:", selection: "Email", options: ["Email", "PIN", "SMS"]).frame(width: 300)
    CheckboxField("Show Tasks", isOn: true)
    RadioButtonField("Ring", checked: true)
    GaugeField("Downloading", value: 0.6).frame(width: 300)
    HStack(spacing: 8) {
      ButtonField("Send").selected()
      ButtonField("Cancel")
      ActivityIndicator()
    }
  }
}
```
