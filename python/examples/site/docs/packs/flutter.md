# Flutter (Material 3 and Cupertino)

The **flutter** pack imitates apps built with **Flutter 3.50**, with both of its widget libraries: the **Material 3**
widgets and the **Cupertino** ones. It extends the [android pack](android.md), which draws the same Material 3, so it
adds Flutter's own names and what Flutter draws differently: the 56-point `AppBar`, text fields with an underline and no
fill, the round slider thumb, the `SnackBar` across the foot of the screen. Colours are those of a new Flutter project,
the scheme Material computes from the seed `Colors.deepPurple`, in light and dark.

The default form `phone` (412 × 915) is an Android phone. `phone-ios` (393 × 852, a form this pack adds) is an iPhone
with the same Material widgets in it, as Flutter draws them there: only the `AppBar`'s title moves to the middle when
fewer than two actions stand beside it. The `Cupertino…` widgets look like iOS in either form, so a `Switch` and a
`CupertinoSwitch` side by side show both kits. [Select it](../tour.md#choosing-a-pack) with

```swift
import Flutter      // or: import FlutterMaterial, import FlutterCupertino
```

How Flutter came to draw every control itself, on Android and on the iPhone, is told on the History page
[Touch](../history/touch.md#flutter).

Elements carry Flutter's widget names and take its arguments, without `const`, `children:` and callbacks: children go
between braces, an enum value loses its type (`MainAxisAlignment.center` is `.center`), and a named constructor is a
variant (`FilledButton.tonal` is `FilledButton("Play", variant: .tonal)`). `Icons.` and `CupertinoIcons.` names work
wherever an icon is accepted.

- **Material**: `Scaffold`, `AppBar`, `SliverAppBar`, `BottomAppBar`, `NavigationBar` with `NavigationDestination`,
  `BottomNavigationBar` with `BottomNavigationBarItem`, `NavigationRail`, `Drawer`, `NavigationDrawer`, `TabBar`,
  `TabBarView`; `ListView`, `GridView`, `ListTile`, `SwitchListTile`, `CheckboxListTile`, `RadioListTile`,
  `ExpansionTile`, `Card`, `DataTable`, `Stepper` with `Step`; `FilledButton`, `ElevatedButton`, `OutlinedButton`,
  `TextButton`, `IconButton`, `FloatingActionButton`, `SegmentedButton`, the chips; `TextField`, `TextFormField`,
  `DropdownMenu`, `DropdownButton`, `SearchAnchor`, `Switch`, `Checkbox`, `Radio`, `Slider`; `SnackBar`,
  `MaterialBanner`, `AlertDialog`, `SimpleDialog`, `BottomSheet`, `PopupMenuButton`, the progress indicators.
- **Layout**: `Row`, `Column`, `Stack` (its children over one another), `Container` (its `color:` a role of the scheme,
  such as `.primaryContainer`), `Padding`, `Center`, `SizedBox`, `Expanded`, `Wrap`.
- **Cupertino**: `CupertinoPageScaffold`, `CupertinoTabScaffold`, `CupertinoNavigationBar`,
  `CupertinoSliverNavigationBar`, `CupertinoTabBar`, `CupertinoListSection`, `CupertinoListTile`, `CupertinoButton`,
  `CupertinoTextField`, `CupertinoSearchTextField`, `CupertinoSwitch`, `CupertinoSlider`,
  `CupertinoSlidingSegmentedControl`, `CupertinoAlertDialog`, `CupertinoActionSheet`, `CupertinoPicker`,
  `CupertinoDatePicker`, `CupertinoContextMenu`, `CupertinoActivityIndicator`.

In this pack `Row` is Flutter's layout row, not the core's list row: use `ListTile`. `Stepper` is a list of steps; given
a label and a value, as in `Stepper("Guests", value: 2)`, it is the core's number stepper.

## Material 3

A podcast app's library on an Android phone: a medium app bar, filter chips, the episode to resume on a filled card, the
episodes as list tiles and the navigation bar.

```mockitdown source="true" appearance="both" device="phone" title="Earshot"
// A podcast app built with Flutter's Material 3 widgets: the library's episodes under a medium app bar, with filter
// chips, the show to continue on a card and the NavigationBar. The shows are invented.
import Flutter
@Screen(title: "Earshot")

Scaffold {
  SliverAppBar("Your library", variant: .medium, leading: { IconButton(Icons.menu) }, actions: { IconButton(Icons.search); IconButton(Icons.more_vert) })
  ListView {
    Wrap {
      ChoiceChip("All").selected()
      ChoiceChip("Unplayed")
      ChoiceChip("Downloaded")
    }
    .padding(.horizontal, 16)
    .padding(.bottom, 12)
    Padding {
      Card("Salt Roads", subtitle: "Episode 12 · 23 min left", variant: .filled) {
        Text("How a harbour town kept its salt works going for four centuries.")
        LinearProgressIndicator(progress: 0.44)
        Row(mainAxisAlignment: .end, spacing: 8) {
          TextButton("Notes")
          FilledButton("Resume", icon: Icons.play_arrow)
        }
      }
    }
    .padding(.horizontal, 16)
    ListTile("The long night shift", subtitle: "Night Garden · 48 min", leading: { CircleAvatar("Night Garden") }, trailing: { IconButton(Icons.download) })
    ListTile("What the tide brought in", subtitle: "Low Tide · 31 min", leading: { CircleAvatar("Low Tide") }, trailing: { IconButton(Icons.download) })
    ListTile("A field guide to fog", subtitle: "Weather Eye · 27 min", leading: { CircleAvatar("Weather Eye") }, trailing: { IconButton(Icons.check_circle) })
    ListTile("Letters from the lighthouse", subtitle: "Low Tide · 35 min", leading: { CircleAvatar("Low Tide") }, trailing: { IconButton(Icons.download) })
  }
  NavigationBar(selectedIndex: 2) {
    NavigationDestination("Home", icon: Icons.home)
    NavigationDestination("Search", icon: Icons.search)
    NavigationDestination("Library", icon: Icons.bookmark)
    NavigationDestination("Profile", icon: Icons.person)
  }
}
```

## Cupertino

A reminders app on an iPhone: the large title over a search field, inset grouped sections, switches and the tab bar.

```mockitdown source="true" appearance="both" device="phone-ios" title="Nudge"
// A reminders app built with Flutter's Cupertino widgets on an iPhone: a large title over a search field, the lists and
// the settings as inset grouped sections, and the tab bar. The content is invented.
import Flutter
@Screen(title: "Nudge")

CupertinoTabScaffold {
  CupertinoPageScaffold {
    CupertinoSliverNavigationBar("Reminders", trailing: { CupertinoButton("Edit") })
    ListView {
      CupertinoSearchTextField().padding(.horizontal, 20)
      CupertinoListSection("My lists", variant: .insetGrouped) {
        CupertinoListTile("Today", icon: CupertinoIcons.calendar, iconColor: .blue, additionalInfo: "3", chevron: true)
        CupertinoListTile("Garden", icon: CupertinoIcons.sun, iconColor: .green, additionalInfo: "4", chevron: true)
        CupertinoListTile("Errands", icon: CupertinoIcons.cart, iconColor: .orange, additionalInfo: "2", chevron: true)
        CupertinoListTile("Reading", icon: CupertinoIcons.book, iconColor: .purple, additionalInfo: "7", chevron: true)
      }
      CupertinoListSection("Today", footer: "Repeats every day at the same time.", variant: .insetGrouped) {
        CupertinoListTile("Water the tomatoes", subtitle: "Garden · 7:30", trailing: { CupertinoSwitch(value: true) })
        CupertinoListTile("Collect the parcel", subtitle: "Errands · 17:00", trailing: { CupertinoSwitch(value: false) })
      }
    }
  }
  CupertinoTabBar(currentIndex: 0) {
    BottomNavigationBarItem("Lists", icon: CupertinoIcons.list_bullet)
    BottomNavigationBarItem("Calendar", icon: CupertinoIcons.calendar)
    BottomNavigationBarItem("Settings", icon: CupertinoIcons.settings)
  }
}
```
