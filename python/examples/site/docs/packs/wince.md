# Windows CE (Pocket PC 2002)

The **wince** pack imitates **Pocket PC 2002** on **Windows CE 3.0** (Microsoft, 2001). The 240 × 320 colour
screen is drawn at two points a pixel, 480 × 640 points, so every one-pixel rule is two points wide, in the
Pocket PC 2002 default theme: the **navigation bar** across the top is a dark blue gradient (`#0A246A` to
`#3A6EA5`) with the Windows flag and the title in white bold at its left and the connectivity and speaker
icons, the time and the round **ok** button at its right; the **command bar** along the bottom is light grey
(`#D6D3CE`) with New, the program's menus and buttons, and the input-panel button at its right. Content is
white, the selection the dark blue with white text, and text is set in Tahoma. Pocket PC 2002 had no dark
theme, so the dark appearance repeats the light one. The device's case is drawn round the screen; icons are
the pack's own, and photographs are shown as the 16-bit screen showed them.

The **Start menu** drops from the flag as a white framed list: the recently used programs' icons in a row at
the top, the programs with their icons, and Programs, Settings, Find and Help below a separator. The **Today
screen** shows the date and the owner's details, then the next appointment, the unread messages and the active
tasks, each with its icon. **Buttons** are words on grey in a one-pixel black frame, **edit boxes** white in a
black frame, **combo boxes** and **date pickers** have the arrow button at their right, and **tabbed forms**
show their tabs at the bottom, above the command bar. **Message boxes** have their title in a blue bar;
**notifications** are white bubbles pointing up at the navigation bar.

How Windows CE went from the handheld PC to the Pocket PC is told on the History page
[Handhelds](../history/handhelds.md#windows-ce-and-pocket-pc).

[Select it](../tour.md#choosing-a-pack) with `import PocketPC` (also `WindowsCE`, `WinCE`, `WindowsMobile`) or `pack="wince"`. Every
device is the whole 480 × 640 screen with no chrome, for a `PocketPC` holding the `NavigationBar`, the open
program or the `TodayScreen` (of `TodayItem`s), an `InputPanel` when it is up and the `CommandBar` (`NewMenu`,
`CommandBarMenu`, `CommandBarButton`, `InputPanelButton`); an unpositioned `StartMenu` (with its
`RecentPrograms`) drops below the navigation bar. Programs are built from `Edit`, `ComboBox`,
`DateTimePicker`, `Button`, `CheckBox`, `RadioButton`, `ListView`, `TreeView`, `TabControl`, `ScrollBar` and
Calendar's `DayStrip`; `MessageBox`, `Notification` and `OkButton` complete it. Shared examples are drawn with
the pack's own icons and controls; those a 2001 handheld could not show (dashboards, tables of data, kanban
boards, chat, web shops, admin consoles, the desktop calendar, mail client and list-and-detail layouts) are not
offered for it.

## The Today screen and the Start menu

The Today screen with the Start menu dropped from the Windows flag, and the command bar with New and the
input-panel button. This is the gallery's `wince-desktop` example.

```mockitdown source="true" device="phone" chrome="none" title="The Today screen and the Start menu" appearance="both" height="640"
// Pocket PC 2002 on the 240 x 320 colour screen, drawn at two points a pixel: the Today screen with the
// date and the owner's details, the next appointment, the unread messages and the active tasks, and the
// Start menu dropped from the Windows flag: the recently used programs' icons, the programs with their
// icons, and Programs, Settings, Find and Help below the separator; the command bar along the bottom with New
// and the input-panel button.
import PocketPC

PocketPC {
  NavigationBar("Start") {
    Icon("connectivity")
    Icon("speaker")
    Text("4:52")
  }
  TodayScreen {
    TodayItem("Tuesday, November 26, 2002", icon: "windows-logo", kind: "date")
    TodayItem("Ana Lima", subtitle: "Contoso Ltd. · 555-0100", icon: "contacts")
    TodayItem("Staff meeting", subtitle: "10:00 AM - 11:00 AM (Room 4)", icon: "calendar")
    TodayItem("2 Unread", subtitle: "Inbox", icon: "inbox")
    TodayItem("3 Active tasks", icon: "tasks")
  }
  StartMenu {
    RecentPrograms {
      MenuItem(icon: "word")
      MenuItem(icon: "excel")
      MenuItem(icon: "msn")
      MenuItem(icon: "media")
      MenuItem(icon: "solitaire")
      MenuItem(icon: "calculator")
    }
    MenuItem("Today", icon: "windows-logo")
    MenuItem("ActiveSync", icon: "activesync")
    MenuItem("Calendar", icon: "calendar")
    MenuItem("Contacts", icon: "contacts")
    MenuItem("Inbox", icon: "inbox")
    MenuItem("Internet Explorer", icon: "ie")
    MenuItem("Notes", icon: "notes")
    MenuItem("Tasks", icon: "tasks")
    MenuItem("Windows Media", icon: "media")
    Divider()
    MenuItem("Programs", icon: "programs")
    MenuItem("Settings", icon: "settings")
    MenuItem("Find", icon: "find")
    MenuItem("Help", icon: "help")
  }
  CommandBar {
    NewMenu()
    Spacer()
    InputPanelButton()
  }
}
```

## Pocket Word running

Pocket Word full screen under the navigation bar, a letter in typing view, the input panel's keyboard up above
the command bar. This is the gallery's `wince-running` example.

```mockitdown source="true" device="phone" chrome="none" title="Pocket Word with the input panel" appearance="both" height="640"
// Pocket Word running on Pocket PC 2002, full screen under the navigation bar: a letter open in typing view
// on white from edge to edge, the input panel's keyboard up above the command bar, and the command bar with
// New, the Edit, Format and Tools menus, the bold, italic and undo buttons, and the input-panel
// button sunken at its right.
import PocketPC

PocketPC {
  NavigationBar("Pocket Word") {
    Icon("connectivity")
    Icon("speaker")
    Text("4:52")
    OkButton()
  }
  Edit(text: "Dear Ana,\n\nThank you for sending the slides for Tuesday's meeting. I have added the sales figures for October and a page on the new cradle.\n\nSee you at ten,\nTom", kind: "multiline", rows: 8).variant("document")
  InputPanel()
  CommandBar {
    NewMenu()
    CommandBarMenu("Edit")
    CommandBarMenu("Format")
    CommandBarMenu("Tools")
    CommandBarButton(icon: "bold")
    CommandBarButton(icon: "italic")
    CommandBarButton(icon: "undo")
    InputPanelButton().selected()
  }
}
```

## Calendar

Calendar's day view, the week's days under the navigation bar, the hours with their appointments, and a
reminder below the bar.

```mockitdown source="true" device="phone" chrome="none" title="Calendar's day view with a reminder" height="640"
// Calendar (Pocket Outlook) running on Pocket PC 2002: the day view of Tuesday, November 26, 2002, the date
// and the week's day letters under the navigation bar with Tuesday selected, the day's hours from 8a with its
// appointments, the reminder for the staff meeting below the navigation bar, and the command bar with New,
// Tools, the Agenda, Day, Week and Month view buttons (Day pressed) and the input-panel button.
import PocketPC

PocketPC {
  NavigationBar("Calendar") {
    Icon("connectivity")
    Icon("speaker")
    Text("9:55")
  }
  DayStrip {
    Text("11/26/02")
    Spacer()
    Text("S")
    Text("M")
    Text("T").selected()
    Text("W")
    Text("T")
    Text("F")
    Text("S")
  }
  Table(rows: [["8a", ""], ["9a", "Call the bank"], ["10a", "Staff meeting (Room 4)"], ["11a", ""], ["12p", "Lunch with Ana"], ["1p", ""], ["2p", "Dentist"], ["3p", ""], ["4p", ""], ["5p", ""], ["6p", ""]])
  Notification("Reminder", message: "Staff meeting at 10:00 AM in Room 4", buttons: ["Snooze", "Dismiss"])
  CommandBar {
    NewMenu()
    CommandBarMenu("Tools")
    CommandBarButton(icon: "agenda")
    CommandBarButton(icon: "day").selected()
    CommandBarButton(icon: "week")
    CommandBarButton(icon: "month")
    InputPanelButton()
  }
}
```

## Message boxes and controls

```mockitdown source="true" device="fit" title="A message box, a notification and the controls"
import PocketPC

HStack(alignment: .top, spacing: 16) {
  VStack(alignment: .leading, spacing: 8) {
    MessageBox("Pocket Word", message: "Save changes to Document1?", icon: "alert-question", buttons: ["Yes", "No", "Cancel"], inline: true).frame(width: 440)
    Notification("Reminder", message: "Staff meeting at 10:00 AM in Room 4", buttons: ["Snooze", "Dismiss"], inline: true).frame(width: 440)
  }
  VStack(alignment: .leading, spacing: 8) {
    Edit("Name", text: "Ana Lima").frame(width: 300)
    ComboBox("Category", selection: "Business", options: ["Business", "Personal", "Unfiled"]).frame(width: 300)
    DateTimePicker("Starts", selection: "2002-11-26").frame(width: 300)
    CheckBox("Lock buttons", isOn: true)
    RadioButton("Large", checked: true)
    Button("OK")
  }
}
```
