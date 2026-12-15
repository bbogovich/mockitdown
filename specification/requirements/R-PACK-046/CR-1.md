---
id: R-PACK-046.CR-1
target: R-PACK-046
kind: revision
version: 0.25.24
date: 2026-12-15
summary: "as built (#182): the AppBar's title centred on iOS, the tertiary and green text a step darker, the number stepper kept, the partial's reach; the tests named"
from: 2bd7a2e2b366
to: 828ac471b4cf
---

## Clauses

@ C2 edit
~ Its default device MUST be `phone` with chrome `android`; the device form `phone-ios` (393 × 852, chrome `ios`), which its `sizes` adds, MUST draw the same Material widgets in an iPhone's frame, as Flutter does: the widget, not the platform, decides the [-look.-]{+look; only the `AppBar`'s title is centred there beside fewer than two actions, and `centerTitle:` places it on either form.+}
@ C3 edit
~ The pack MUST be thin: it adds Flutter's widget names over the inherited roles and drawing, and its own rules only where Flutter's widget looks different from Compose's; its Material tokens MUST be the inherited ones but for the default seed colour scheme of [-Flutter.-]{+Flutter (`Colors.deepPurple`) and the tertiary and green text, a step darker in light for WCAG 2.2 AA; the Cupertino widgets read iOS's system colours from tokens of their own.+}
@ C4 edit
~ The Material widgets it names MUST be at least those whose name differs from the inherited element's: `AppBar`, `SliverAppBar`, `Drawer`, `NavigationDrawer`, `BottomNavigationBar`, `TabBar`, `TabBarView`, `ListView`, `GridView`, `ListTile`, `SwitchListTile`, `CheckboxListTile`, `RadioListTile`, `ExpansionTile`, `FilledButton`, `TextFormField`, `DropdownMenu`, `DropdownButton`, `SegmentedButton`, `ActionChip`, `ChoiceChip`, `CircleAvatar`, `SnackBar`, `MaterialBanner`, `SimpleDialog`, `BottomSheet`, `Stepper`, `DataTable`, `PopupMenuButton`, `SearchAnchor`, `Padding`, `Center`, `SizedBox`, `Expanded`, `Wrap`, `Stack` (layers its children, as Flutter's does) and [-`Container`.-]{+`Container`; a `Stepper` given a value and no steps stays the core's number stepper (R-EVAL-004.C13).+}
@ C5 edit
~ The Cupertino widgets MUST be at least `CupertinoPageScaffold`, `CupertinoNavigationBar`, `CupertinoSliverNavigationBar`, `CupertinoTabScaffold`, `CupertinoTabBar`, `CupertinoButton`, `CupertinoTextField`, `CupertinoSearchTextField`, `CupertinoSwitch`, `CupertinoSlider`, `CupertinoSlidingSegmentedControl`, `CupertinoListSection`, `CupertinoListTile`, `CupertinoAlertDialog`, `CupertinoActionSheet`, `CupertinoPicker`, `CupertinoDatePicker`, `CupertinoContextMenu` and `CupertinoActivityIndicator`, drawn as iOS draws them in either device form, their rules shared with `swiftui` through partials [-(R-PACK-018.C9).-]{+(R-PACK-018.C9), which in this pack draw only the elements named `Cupertino…`.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,5 +6,6 @@
 
-1. `FlutterPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+1. `FlutterPackTests` (`python/tests/test_flutter.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
    and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
-   WCAG 2.2 AA in light and dark where a clause asks it.
+   WCAG 2.2 AA in light and dark where a clause asks it; the colours Flutter's
+   Cupertino widgets set short of it are left out by name. A `Switch` beside a `CupertinoSwitch` keeps its own drawing (V1).
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
@@ -12,4 +13,4 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `flutter-cupertino` shows the parts its clause names, in the pack's tokens, requests nothing from
+3. Browser test (`flutter.spec.mjs`), light and dark: `flutter-cupertino` shows the parts its clause names, in the pack's tokens, requests nothing from
    the network and does not overflow; the conformance case `flutter-cupertino` exists and both variants match it.
-4. The roadmap page lists no shipped pack and keeps its three hidden links.
+4. `RoadmapPageTests`: the roadmap page says there is no candidate and how a site adds a pack of its own, lists no shipped pack and keeps its three hidden links.
```
