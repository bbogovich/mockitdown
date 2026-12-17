# Apple Newton (Newton OS 2.1)

The **newton** pack imitates **Newton OS 2.1** (1997) on Apple's **MessagePad 2000 and 2100**. The screen is
320 × 480 points, upright, in greyscale: ink (`#1A1A1A`) on the grey-green LCD (`#C8CCBE`) with four greys
between them. The **dark** appearance is the backlit screen: light ink on dark blue-green (`#1F3A33`). The
MessagePad's case is drawn round the screen; pictures are dithered to ink on the screen, and icons are the
pack's own, drawn in ink. Text is set in the Newton's system font (Espy Sans, with sans-serif fallbacks); words
left as handwriting are drawn as **ink** in a pen-like hand.

The **button bar** runs along the bottom of the screen: Names, Dates, Extras, Undo, Find and Assist, each an
icon above its name, then the keyboard button and the time. One application fills the screen above it and ends
in its **status bar**: the clock at the left, the application's buttons and pickers, then the action
(envelope) and filing (folder) buttons and the **close box**, an X in a circle. A **folder tab** at the top
right names the folder shown. **Slips** float over the application in a thick black border with rounded
corners, their close box at the bottom right; **pickers** are a label after a diamond, opening a framed list
with a check mark on the choice; buttons are rounded rectangles with a one-point border.

How the Newton read handwriting, and kept as ink what it could not read, is told on the History page
[Handhelds](../history/handhelds.md#the-apple-newton).

[Select it](../tour.md#choosing-a-pack) with `import Newton` (also `NewtonOS`, `NewtonScript`) or `pack="newton"`. The default device is the
whole 320 × 480 screen with no chrome (the `tablet`, `desktop` and `wide` forms turn it on its side, 480 × 320),
for a `MessagePad` holding the open application and the `ButtonBar` of `ButtonBarItem`s, the `KeyboardButton`
and the `ButtonBarClock`; slips and the `Keyboard` float over it with `.position(x:y:)`. The applications are
built from the `Notepad` (a `FolderTab`, `Note`s under their `NoteRule`, `Text` and `Ink`), the `ExtrasDrawer`
of `AppIcon`s, `DateHeader` for Dates and a `StatusBar` with its `CloseBox`. The controls are `Slip`,
`Picker`, `TextButton`, `CheckBox`, `RadioButton` and `InputLine`; `NewtonInfo` is the About slip with the
Newton logo. Shared examples are drawn with the pack's own icons and controls; those a 1997 handheld could not
show (dashboards, tables of data, kanban boards, chat, web shops, admin consoles) are not offered for it.

## The home screen

The Extras drawer open: the folder tab "Unfiled Icons" at the top right, the applications in rows of four, the
drawer's status bar, and the button bar along the bottom. This is the gallery's `newton-desktop` example.

```mockitdown source="true" device="phone" chrome="none" title="The Extras drawer" appearance="both" height="480"
// The Newton OS 2.1 home screen on the MessagePad 2100's 320 x 480 screen: the Extras drawer open, the folder
// tab "Unfiled Icons" at the top right, the applications in rows of four with their names, the drawer's status
// bar with the clock, Edit, Info and the close box, and the button bar along the bottom: Names, Dates, Extras,
// Undo, Find and Assist, the keyboard and the time.
import Newton

MessagePad {
  ExtrasDrawer {
    FolderTab("Unfiled Icons")
    AppIcon("Calculator", icon: "calculator")
    AppIcon("Calls", icon: "calls")
    AppIcon("Clock", icon: "clock")
    AppIcon("Connection", icon: "connection")
    AppIcon("Dates", icon: "dates")
    AppIcon("Dock", icon: "dock")
    AppIcon("Extensions", icon: "extensions")
    AppIcon("Formulas", icon: "formulas")
    AppIcon("Help", icon: "help")
    AppIcon("In Box", icon: "inbox")
    AppIcon("Names", icon: "names")
    AppIcon("Newton Works", icon: "works")
    AppIcon("Notepad", icon: "note")
    AppIcon("Out Box", icon: "outbox")
    AppIcon("Prefs", icon: "prefs")
    AppIcon("Setup", icon: "setup")
    AppIcon("Styles", icon: "styles")
    AppIcon("Time Zones", icon: "time-zones")
    StatusBar {
      Icon("clock")
      TextButton("Edit")
      Spacer()
      Icon("info")
      CloseBox()
    }
  }
  ButtonBar {
    ButtonBarItem("Names", icon: "names")
    ButtonBarItem("Dates", icon: "dates")
    ButtonBarItem("Extras", icon: "extras")
    ButtonBarItem("Undo", icon: "undo")
    ButtonBarItem("Find", icon: "find")
    ButtonBarItem("Assist", icon: "assist")
    KeyboardButton()
    ButtonBarClock("10:42")
  }
}
```

## The Notepad running

The Notepad full screen above the button bar: notes under the bars carrying their dates, typed text and ink,
and the keyboard slip open. This is the gallery's `newton-running` example.

```mockitdown source="true" device="phone" chrome="none" title="The Notepad with the keyboard" appearance="both" height="480"
// The Notepad running on Newton OS 2.1, full screen above the button bar: the folder tab "Unfiled Notes" at the
// top right, three notes on the lined page, each under the bar carrying its date, one note's words recognised
// as typed text and the rest left as ink, the keyboard slip open over the page, and the Notepad's status bar
// with the clock, New, the Show picker, the action and filing buttons and the close box.
import Newton

MessagePad {
  Notepad {
    FolderTab("Unfiled Notes")
    Note {
      NoteRule("11/23")
      Text("Call Ana about the Dock and the modem card")
      Ink("milk, bread, AA batteries")
    }
    Note {
      NoteRule("11/24")
      Ink("Lunch 12:30 with the Newton group")
      Ink("bring the keyboard!")
    }
    Note {
      NoteRule("11/26")
      Text("Newton Works: finish the talk")
    }
    StatusBar {
      Icon("clock")
      TextButton("New")
      Picker("Show", selection: "Note") { Text("Note"); Text("Checklist"); Text("Outline") }
      Spacer()
      Icon("action")
      Icon("filing")
      CloseBox()
    }
  }
  Keyboard().position(x: 160, y: 338)
  ButtonBar {
    ButtonBarItem("Names", icon: "names")
    ButtonBarItem("Dates", icon: "dates")
    ButtonBarItem("Extras", icon: "extras")
    ButtonBarItem("Undo", icon: "undo")
    ButtonBarItem("Find", icon: "find")
    ButtonBarItem("Assist", icon: "assist")
    KeyboardButton()
    ButtonBarClock("10:42")
  }
}
```

## Dates and a slip

Dates' day with the meeting slip open over it: input lines, the Repeat picker, radio buttons and the alarm.

```mockitdown source="true" device="phone" chrome="none" title="Dates with the meeting slip" height="480"
// Dates running on Newton OS 2.1: the day's header with the arrows to the previous and next day, the day's
// hours with two meetings, the slip of the meeting open over the day with its input lines, the Repeat
// picker, how often, and the alarm, and Dates' status bar above the button bar.
import Newton

MessagePad {
  VStack(alignment: .leading, spacing: 0) {
    DateHeader("Tuesday, November 23, 1999")
    VStack(alignment: .leading, spacing: 6) {
      HStack(spacing: 8) { Text("8 am").frame(width: 40, alignment: .trailing); Text("") }
      Divider()
      HStack(spacing: 8) { Text("9 am").frame(width: 40, alignment: .trailing); Text("Staff meeting").bold() }
      Divider()
      HStack(spacing: 8) { Text("10 am").frame(width: 40, alignment: .trailing); Text("") }
      Divider()
      HStack(spacing: 8) { Text("11 am").frame(width: 40, alignment: .trailing); Text("") }
      Divider()
      HStack(spacing: 8) { Text("12 pm").frame(width: 40, alignment: .trailing); Text("Lunch with Ana").bold() }
      Divider()
      HStack(spacing: 8) { Text("1 pm").frame(width: 40, alignment: .trailing); Text("") }
    }
    .padding(8)
    .frame(maxWidth: .infinity, alignment: .leading)
    StatusBar {
      Icon("clock")
      Picker("Show", selection: "Day") { Text("Day"); Text("Week"); Text("Month") }
      TextButton("New")
      Spacer()
      Icon("action")
      Icon("filing")
      CloseBox()
    }
  }
  Slip("Meeting") {
    InputLine("Title:", text: "Lunch with Ana")
    InputLine("Time:", text: "12:30 pm to 1:30 pm")
    InputLine("Where:", text: "Cafe Venetia")
    Picker("Repeat", selection: "Weekly") { Text("Never"); Text("Daily"); Text("Weekly"); Text("Monthly") }
    HStack(spacing: 12) {
      RadioButton("Tuesdays", isOn: true)
      RadioButton("Every 2 weeks")
    }
    CheckBox("Alarm", isOn: true)
  }
  .frame(width: 270)
  .position(x: 160, y: 300)
  ButtonBar {
    ButtonBarItem("Names", icon: "names")
    ButtonBarItem("Dates", icon: "dates")
    ButtonBarItem("Extras", icon: "extras")
    ButtonBarItem("Undo", icon: "undo")
    ButtonBarItem("Find", icon: "find")
    ButtonBarItem("Assist", icon: "assist")
    KeyboardButton()
    ButtonBarClock("10:42")
  }
}
```

## Slips and controls

```mockitdown source="true" device="fit" title="The About slip, a picker and the controls"
import Newton

HStack(alignment: .top, spacing: 16) {
  NewtonInfo()
  VStack(alignment: .leading, spacing: 8) {
    Picker("Show", selection: "All Notes", open: true) { Text("All Notes"); Text("Business"); Text("Personal") }
    TextButton("New")
    CheckBox("Alarm", isOn: true)
    RadioButton("Weekly", isOn: true)
    InputLine("Name:", text: "Ana Lima").frame(width: 200)
  }
}
```
