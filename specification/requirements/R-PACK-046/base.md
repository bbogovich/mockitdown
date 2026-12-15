---
id: R-PACK-046
title: Flutter pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 20
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-003, R-PACK-018, R-DEV-001]
hash: 2bd7a2e2b366
---

C1: The pack `flutter` MUST extend `android` and imitate Flutter's Material 3 and Cupertino widgets, with `framework` naming "Flutter · Material 3 and Cupertino", and the import modules `Flutter`, `FlutterMaterial` and `FlutterCupertino`, listed in the Mobile group.
C2: Its default device MUST be `phone` with chrome `android`; the device form `phone-ios` (393 × 852, chrome `ios`), which its `sizes` adds, MUST draw the same Material widgets in an iPhone's frame, as Flutter does: the widget, not the platform, decides the look.
C3: The pack MUST be thin: it adds Flutter's widget names over the inherited roles and drawing, and its own rules only where Flutter's widget looks different from Compose's; its Material tokens MUST be the inherited ones but for the default seed colour scheme of Flutter.
C4: The Material widgets it names MUST be at least those whose name differs from the inherited element's: `AppBar`, `SliverAppBar`, `Drawer`, `NavigationDrawer`, `BottomNavigationBar`, `TabBar`, `TabBarView`, `ListView`, `GridView`, `ListTile`, `SwitchListTile`, `CheckboxListTile`, `RadioListTile`, `ExpansionTile`, `FilledButton`, `TextFormField`, `DropdownMenu`, `DropdownButton`, `SegmentedButton`, `ActionChip`, `ChoiceChip`, `CircleAvatar`, `SnackBar`, `MaterialBanner`, `SimpleDialog`, `BottomSheet`, `Stepper`, `DataTable`, `PopupMenuButton`, `SearchAnchor`, `Padding`, `Center`, `SizedBox`, `Expanded`, `Wrap`, `Stack` (layers its children, as Flutter's does) and `Container`.
C5: The Cupertino widgets MUST be at least `CupertinoPageScaffold`, `CupertinoNavigationBar`, `CupertinoSliverNavigationBar`, `CupertinoTabScaffold`, `CupertinoTabBar`, `CupertinoButton`, `CupertinoTextField`, `CupertinoSearchTextField`, `CupertinoSwitch`, `CupertinoSlider`, `CupertinoSlidingSegmentedControl`, `CupertinoListSection`, `CupertinoListTile`, `CupertinoAlertDialog`, `CupertinoActionSheet`, `CupertinoPicker`, `CupertinoDatePicker`, `CupertinoContextMenu` and `CupertinoActivityIndicator`, drawn as iOS draws them in either device form, their rules shared with `swiftui` through partials (R-PACK-018.C9).
C6: The gallery MUST show the pack's own examples before the shared ones, each a pattern with `"packs": ["flutter"]`: `flutter-counter` (the counter application every new Flutter project starts as, with its own invented text), `flutter-material` (a podcast app at `phone`) and `flutter-cupertino` (a reminders app of Cupertino widgets at `phone-ios`); the example-site page MUST show the last two.
C7: The pack MUST declare a `trademarks` notice naming Flutter with the marks it inherits from `android`, every new element whose generic sample would show nothing of its job MUST have a `sample`, and the conformance corpus MUST hold the case `flutter-cupertino`.
C8: When it ships, the example site's roadmap page MUST list no pack that has shipped; while there is no further candidate it MUST say so and how a site adds a pack of its own, and MUST keep its links to the hidden packs.
V1: `CupertinoSwitch` and `Switch` beside each other show iOS's and Material 3's switch at both device forms.
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C7, C8]
---

1. `FlutterPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Mobile group directly after `ionic` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `flutter-cupertino` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `flutter-cupertino` exists and both variants match it.
4. The roadmap page lists no shipped pack and keeps its three hidden links.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C6]
---

The gallery's Examples tab for the pack lists `flutter-counter`, `flutter-material` and `flutter-cupertino` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C2, C4, C5, C6]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Flutter's widget catalogue (https://docs.flutter.dev/ui/widgets), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Flutter pack (F-3.C20, SRC-31).

**Rationale.** Flutter draws Material 3 and Cupertino itself, and the `android` and `swiftui` packs already draw both looks.
What a Flutter team misses is its own widget names; the pack adds those and little else.

Built in one issue, the last of SRC-31, which also brings the roadmap page up to date.
