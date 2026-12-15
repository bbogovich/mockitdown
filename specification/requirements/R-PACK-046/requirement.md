---
id: R-PACK-046
title: Flutter pack
status: active
version: 0.25.24
rev: 1
page: PACK.5
slot: reqs
order: 20
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-003, R-PACK-018, R-DEV-001]
hash: 828ac471b4cf
refs: [R-EVAL-004, R-PACK-018]
---

C1: The pack `flutter` MUST extend `android` and imitate Flutter's Material 3 and Cupertino widgets, with `framework` naming "Flutter · Material 3 and Cupertino", and the import modules `Flutter`, `FlutterMaterial` and `FlutterCupertino`, listed in the Mobile group.
C2: Its default device MUST be `phone` with chrome `android`; the device form `phone-ios` (393 × 852, chrome `ios`), which its `sizes` adds, MUST draw the same Material widgets in an iPhone's frame, as Flutter does: the widget, not the platform, decides the look; only the `AppBar`'s title is centred there beside fewer than two actions, and `centerTitle:` places it on either form.
C3: The pack MUST be thin: it adds Flutter's widget names over the inherited roles and drawing, and its own rules only where Flutter's widget looks different from Compose's; its Material tokens MUST be the inherited ones but for the default seed colour scheme of Flutter (`Colors.deepPurple`) and the tertiary and green text, a step darker in light for WCAG 2.2 AA; the Cupertino widgets read iOS's system colours from tokens of their own.
C4: The Material widgets it names MUST be at least those whose name differs from the inherited element's: `AppBar`, `SliverAppBar`, `Drawer`, `NavigationDrawer`, `BottomNavigationBar`, `TabBar`, `TabBarView`, `ListView`, `GridView`, `ListTile`, `SwitchListTile`, `CheckboxListTile`, `RadioListTile`, `ExpansionTile`, `FilledButton`, `TextFormField`, `DropdownMenu`, `DropdownButton`, `SegmentedButton`, `ActionChip`, `ChoiceChip`, `CircleAvatar`, `SnackBar`, `MaterialBanner`, `SimpleDialog`, `BottomSheet`, `Stepper`, `DataTable`, `PopupMenuButton`, `SearchAnchor`, `Padding`, `Center`, `SizedBox`, `Expanded`, `Wrap`, `Stack` (layers its children, as Flutter's does) and `Container`; a `Stepper` given a value and no steps stays the core's number stepper (R-EVAL-004.C13).
C5: The Cupertino widgets MUST be at least `CupertinoPageScaffold`, `CupertinoNavigationBar`, `CupertinoSliverNavigationBar`, `CupertinoTabScaffold`, `CupertinoTabBar`, `CupertinoButton`, `CupertinoTextField`, `CupertinoSearchTextField`, `CupertinoSwitch`, `CupertinoSlider`, `CupertinoSlidingSegmentedControl`, `CupertinoListSection`, `CupertinoListTile`, `CupertinoAlertDialog`, `CupertinoActionSheet`, `CupertinoPicker`, `CupertinoDatePicker`, `CupertinoContextMenu` and `CupertinoActivityIndicator`, drawn as iOS draws them in either device form, their rules shared with `swiftui` through partials (R-PACK-018.C9), which in this pack draw only the elements named `Cupertino…`.
C6: The gallery MUST show the pack's own examples before the shared ones, each a pattern with `"packs": ["flutter"]`: `flutter-counter` (the counter application every new Flutter project starts as, with its own invented text), `flutter-material` (a podcast app at `phone`) and `flutter-cupertino` (a reminders app of Cupertino widgets at `phone-ios`); the example-site page MUST show the last two.
C7: The pack MUST declare a `trademarks` notice naming Flutter with the marks it inherits from `android`, every new element whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `flutter-cupertino`.
C8: When it ships, the example site's roadmap page MUST list no pack that has shipped; while there is no further candidate it MUST say so and how a site adds a pack of its own, and MUST keep its links to the hidden packs.
V1: `CupertinoSwitch` and `Switch` beside each other show iOS's and Material 3's switch at both device forms.
