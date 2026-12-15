"""The `flutter` pack, Flutter's Material 3 and Cupertino widgets on the android pack (R-PACK-046 TC-1, TC-2). Expected
values are written by hand from the clauses, from Flutter's own sources (3.50, BSD-3, SRC-31) and from the scheme
`ColorScheme.fromSeed(seedColor: Colors.deepPurple)` gives.
"""

import importlib.util
import json
import re
import unittest

from tests.helpers import ROOT
from tests.own_colours import pack_colours
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json, _patterns_for
from mockitdown import RenderOptions, render, stylesheet
from mockitdown.packs import PackRegistry

PACK = "flutter"
FOLDER = SHARED / "packs" / PACK
PARTIAL = SHARED / "packs" / "_partials" / "cupertino.css"

#: C4: Flutter's Material widgets and the role each stands on.
MATERIAL = {
    "AppBar": "appbar", "SliverAppBar": "appbar", "Drawer": "dialog", "NavigationDrawer": "dialog",
    "BottomNavigationBar": "tabs", "TabBar": "tabs", "TabBarView": "vstack", "ListView": "scroll", "GridView": "grid",
    "ListTile": "listitem", "SwitchListTile": "toggle", "CheckboxListTile": "checkbox", "RadioListTile": "radio",
    "ExpansionTile": "accordion", "FilledButton": "button", "TextFormField": "textfield", "DropdownMenu": "select",
    "DropdownButton": "select", "SegmentedButton": "segmented", "ActionChip": "chip", "ChoiceChip": "chip",
    "CircleAvatar": "avatar", "SnackBar": "toast", "MaterialBanner": "alert", "SimpleDialog": "dialog",
    "BottomSheet": "dialog", "Stepper": "steps", "DataTable": "table", "PopupMenuButton": "menu",
    "SearchAnchor": "textfield", "Padding": "vstack", "Center": "vstack", "SizedBox": "vstack", "Expanded": "vstack",
    "Wrap": "hstack", "Stack": "zstack", "Container": "vstack",
}
#: C5: its Cupertino widgets.
CUPERTINO = {
    "CupertinoPageScaffold": "vstack", "CupertinoNavigationBar": "appbar", "CupertinoSliverNavigationBar": "appbar",
    "CupertinoTabScaffold": "vstack", "CupertinoTabBar": "tabs", "CupertinoButton": "button",
    "CupertinoTextField": "textfield", "CupertinoSearchTextField": "textfield", "CupertinoSwitch": "toggle",
    "CupertinoSlider": "slider", "CupertinoSlidingSegmentedControl": "segmented", "CupertinoListSection": "section",
    "CupertinoListTile": "listitem", "CupertinoAlertDialog": "dialog", "CupertinoActionSheet": "dialog",
    "CupertinoPicker": "select", "CupertinoDatePicker": "datepicker", "CupertinoContextMenu": "menu",
    "CupertinoActivityIndicator": "progress",
}
#: C4: names of Flutter the pack has from android, drawn with the seed scheme.
INHERITED = ("Scaffold", "FloatingActionButton", "ElevatedButton", "OutlinedButton", "TextButton", "IconButton",
             "FilterChip", "InputChip", "Switch", "Checkbox", "Slider", "AlertDialog", "LinearProgressIndicator",
             "CircularProgressIndicator", "NavigationRail", "BottomAppBar", "Icon", "Image", "Badge", "Tooltip")

#: C3: ColorScheme.fromSeed(seedColor: Colors.deepPurple): role, light, dark.
SEED = {
    "primary": ("#68548e", "#d3bcfd"), "on-primary": ("#ffffff", "#38265c"), "primary-container": ("#ebddff", "#4f3d74"),
    "secondary-container": ("#e9def8", "#4b4358"), "tertiary": ("#7e525d", "#f0b7c5"), "surface": ("#fef7ff", "#151218"),
    "surface-container": ("#f2ecf4", "#211f24"), "surface-container-highest": ("#e7e0e8", "#36343a"),
    "on-surface": ("#1d1b20", "#e7e0e8"), "on-surface-variant": ("#49454e", "#cbc4cf"), "outline": ("#7a757f", "#948f99"),
    "outline-variant": ("#cbc4cf", "#49454e"), "inverse-surface": ("#322f35", "#e7e0e8"), "inverse-primary": ("#d3bcfd", "#68548e"),
}
TEXT_PAIRS = (
    ("on-surface", "surface"), ("on-surface-variant", "surface"), ("on-surface", "surface-container"),
    ("on-surface-variant", "surface-container"), ("on-surface-variant", "surface-container-highest"),
    ("primary", "surface"), ("primary", "surface-container-high"), ("on-primary", "primary"),
    ("on-primary-container", "primary-container"), ("on-secondary-container", "secondary-container"),
    ("on-tertiary-container", "tertiary-container"), ("inverse-on-surface", "inverse-surface"),
    ("inverse-primary", "inverse-surface"), ("on-surface", "inverse-primary"), ("error", "surface"),
    ("ios-fg", "ios-bg"), ("ios-fg", "ios-grouped-bg"), ("ios-fg", "ios-cell-bg"), ("ios-fg", "ios-menu"),
)


def _themes():
    pack = PackRegistry().get(PACK)
    yield "light", pack.tokens["light"]
    yield "dark", {**pack.tokens["light"], **pack.tokens["dark"]}


def _clean(src, **options):
    res = render(src, RenderOptions(pack=PACK, **options))
    return [str(d) for d in res.diagnostics], res.html


class FlutterPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-046 TC-1 and TC-2 (C1 to C8, V1)."""

    PACK = PACK
    SAMPLED = tuple(n for n in (*MATERIAL, *CUPERTINO) if n not in (
        # a sample that shows the element inside what it belongs to, or between neighbours
        "RadioListTile", "ChoiceChip", "CircleAvatar", "CupertinoSwitch", "TabBarView", "PopupMenuButton", "Padding",
        "Center", "SizedBox", "Expanded", "Wrap", "ListView", "CupertinoPageScaffold", "CupertinoTabScaffold"))
    EXAMPLE_NEEDLES = ("import Flutter", "Scaffold {", "AppBar(", "FloatingActionButton(", "color: .inversePrimary")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(PACK)
        cls.css = (FOLDER / "pack.css").read_text(encoding="utf-8")
        cls.partial = PARTIAL.read_text(encoding="utf-8")

    def test_identity(self):  # C1
        p = self.pack
        self.assertEqual((p["id"], p["name"], p["extends"], p["framework"]),
                         (PACK, "Flutter", "android", "Flutter · Material 3 and Cupertino"))
        self.assertIn("3.50", p["version"])
        self.assertEqual(p["modules"], ["Flutter", "FlutterMaterial", "FlutterCupertino"])

    def test_devices(self):  # C2
        self.assertEqual((self.pack["device"], self.pack["sizes"]), ("phone", {"phone-ios": [393, 852]}))
        for device, chrome in (("phone", "android"), ("phone-ios", "ios")):
            diags, html = _clean('Scaffold { AppBar("Episodes") }', device=device)
            self.assertEqual(diags, [])
            self.assertIn(f'data-chrome="{chrome}"', html)
            self.assertIn(f'data-device="{device}"', html)
        self.assertIn('data-device="phone"', _clean('AppBar("Episodes")')[1])  # the pack's own default

    def test_title_centred_on_ios(self):  # C2: as Flutter's AppBar places it, with fewer than two actions
        self.assertIn('.mkd-frame[data-chrome="ios"] .mkd-appbar', self.css)

    def test_seed_scheme(self):  # C3
        for (_, light), (_, dark) in [tuple(_themes())]:
            for role, want in SEED.items():
                with self.subTest(role=role):
                    self.assertEqual((light[role], dark[role]), want)
            self.assertEqual((light["accent"], dark["accent"]), SEED["primary"])

    def test_thin(self):  # C3: nothing said again that the parent says
        android = _pack_json("android")
        for mode in ("light", "dark"):
            parent = {**android["tokens"]["light"], **(android["tokens"]["dark"] if mode == "dark" else {})}
            own = self.pack["tokens"][mode]
            if mode == "dark":
                parent.update({k: v for k, v in self.pack["tokens"]["light"].items() if k not in android["tokens"]["dark"]})
            self.assertEqual([k for k, v in own.items() if parent.get(k) == v], [], mode)
        self.assertEqual([n for n, e in self.pack["elements"].items() if android["elements"].get(n) == e], [])
        for key in ("modifiers", "glyphs", "fonts", "aliases"):
            self.assertNotIn(key, self.pack)

    def test_contrast(self):  # C3: WCAG 2.2 AA
        for appearance, tokens in _themes():
            for ink, ground in TEXT_PAIRS:
                with self.subTest(appearance=appearance, ink=ink, ground=ground):
                    self.assertGreaterEqual(pack_colours.contrast(tokens[ink], tokens[ground]), 4.5)
            self.assertGreaterEqual(pack_colours.contrast(tokens["outline"], tokens["surface"]), 3)

    def test_colours_from_tokens(self):  # C3: the stylesheet names no colour of its own
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b", re.sub(r"/\*.*?\*/", "", self.css, flags=re.S)), [])
        self.assertNotRegex(self.css, r"\b(rgba?|hsla?|oklch)\(")

    def test_elements_and_roles(self):  # C4, C5
        for name, role in {**MATERIAL, **CUPERTINO}.items():
            with self.subTest(element=name):
                self.assertEqual(self.pack["elements"][name]["role"], role)
                self.assertTrue(self.pack["elements"][name].get("doc"))
        known = PackRegistry().get(PACK).elements
        for name in INHERITED:
            self.assertIn(name, known)

    def test_every_new_element_has_a_sample(self):  # C7
        for name, element in self.pack["elements"].items():
            with self.subTest(element=name):
                self.assertIn(name + "(" if name + "(" in element.get("sample", "") else name + " {", element.get("sample", ""))

    def test_flutters_arguments(self):  # C4, C5: as they are written in Dart
        for src in ('AppBar("Episodes", centerTitle: true)', 'FilledButton("Play", variant: .tonal)',
                    'Row(mainAxisAlignment: .spaceEvenly, crossAxisAlignment: .end) { Text("a") }',
                    'Column(mainAxisAlignment: .center, crossAxisAlignment: .stretch) { Text("a") }',
                    'ListView(scrollDirection: .horizontal) { Text("a") }', 'GridView(crossAxisCount: 3) { Text("a") }',
                    'TextField(labelText: "Name", hintText: "As on the cover", errorText: "Missing")',
                    'Card("Salt Roads", variant: .outlined)', 'Container(color: .primaryContainer) { Text("a") }',
                    'CupertinoButton("Add", sizeStyle: .small)', 'CupertinoButton("Add", variant: .tinted)',
                    'CupertinoNavigationBar(middle: { Text("Lists") })', 'SnackBar(content: "Saved", action: "Undo")',
                    'CupertinoListTile("Garden", variant: .notched, additionalInfo: "4")',
                    'CupertinoListSection(header: "Lists", variant: .insetGrouped) { CupertinoListTile("Garden") }'):
            with self.subTest(src=src):
                self.assertEqual(_clean(src, device="fit")[0], [])

    def test_stack_layers_and_stepper_steps(self):  # C4; R-EVAL-004.C13 for the number stepper
        _, html = _clean('Stack(alignment: .bottomRight) { Text("a"); Text("b") }', device="fit")
        self.assertIn('class="mkd-zstack" data-el="Stack"', html)
        diags, html = _clean('Stepper(currentStep: 1) { Step("Cover"); Step("Details") }', device="fit")
        self.assertEqual(diags, [])
        self.assertIn('class="mkd-steps" data-el="Stepper"', html)
        diags, html = _clean('Stepper("Guests", value: 2)', device="fit")
        self.assertEqual(diags, [])
        self.assertIn('class="mkd-stepper"', html)

    def test_both_switches_at_both_forms(self):  # V1
        for device in ("phone", "phone-ios"):
            diags, html = _clean("Column {\n  Switch(checked: true)\n  CupertinoSwitch(value: true)\n}", device=device)
            self.assertEqual(diags, [])
            self.assertRegex(html, r'data-el="Switch"[^>]*data-on="true"')
            self.assertRegex(html, r'data-el="CupertinoSwitch"[^>]*data-on="true"')

    def test_cupertino_shared_with_swiftui(self):  # C5, R-PACK-018.C9: one partial, never a copy
        line = '@import "../_partials/cupertino.css";'
        for pack in (PACK, "swiftui"):
            self.assertIn(line, (SHARED / "packs" / pack / "pack.css").read_text(encoding="utf-8"), pack)
        for needle in (".mkd-toggle__track { width: 51px; height: 31px;", ".mkd-segmented__items { height: 32px;",
                       ".mkd-wheel__band { left: 8px; right: 8px; top: 68px;", "repeating-conic-gradient("):
            self.assertIn(needle, self.partial)
            self.assertNotIn(needle, self.css)
            self.assertNotIn(needle, (SHARED / "packs" / "swiftui" / "pack.css").read_text(encoding="utf-8"))

    def test_partial_leaves_material_alone(self):  # C5: in a Material figure only the Cupertino… elements
        rules = re.sub(r"/\*.*?\*/", "", self.partial, flags=re.S)
        for selector in re.findall(r"([^{}]+)\{", rules):
            with self.subTest(selector=selector.strip()):
                self.assertIn(":not(.mkd-pack-android *)", selector)
                self.assertIn('[data-el^="Cupertino"]', selector)

    def test_cupertino_tokens(self):  # C5: iOS's system colours, as Flutter's CupertinoColors
        light, dark = (t for _, t in _themes())
        for token, want in {"ios-accent": ("#007aff", "#0a84ff"), "switch-on": ("#34c759", "#30d158"),
                            "ios-danger": ("#ff3b30", "#ff453a"), "ios-grouped-bg": ("#f2f2f7", "#000000")}.items():
            self.assertEqual((light[token], dark[token]), want, token)

    def test_notice(self):  # C7
        notice = self.pack["trademarks"]
        self.assertTrue(notice.startswith("Flutter "), notice)
        self.assertTrue(notice.endswith(_pack_json("android")["trademarks"]))

    def test_own_examples(self):  # C6
        entries = _patterns_for(PACK)
        self.assertEqual([(e["id"], e["packs"], e["device"]) for e in entries],
                         [("flutter-counter", [PACK], "phone"), ("flutter-material", [PACK], "phone"),
                          ("flutter-cupertino", [PACK], "phone-ios")])
        for entry in entries:
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for appearance in ("light", "dark"):
                diags, html = _clean(src, appearance=appearance, device=entry["device"])
                self.assertEqual(diags, [], f"{entry['id']} {appearance}")
                self.assertNotIn("http", html.replace("http://www.w3.org/2000/svg", ""), entry["id"])

    def test_examples_show_their_parts(self):  # C6
        def src(name):
            return (SHARED / "patterns" / f"flutter-{name}.mockitdown").read_text(encoding="utf-8")
        for name, needles in {
            "material": ("import Flutter", "NavigationBar(", "NavigationDestination(", "Card(", "SliverAppBar("),
            "cupertino": ("import Flutter", "CupertinoTabScaffold {", "CupertinoSliverNavigationBar(", "CupertinoTabBar(",
                          "CupertinoListSection(", "CupertinoListTile(", "CupertinoSearchTextField("),
        }.items():
            for needle in needles:
                self.assertIn(needle, src(name), name)
        self.assertNotIn("You have pushed the button", src("counter"))  # its own words

    def test_shared_examples(self):  # TC-2: each without a diagnostic, at its own device and at both phones
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
        shared = [e for e in index["patterns"] if not e.get("packs")]
        self.assertGreater(len(shared), 8)
        for entry in shared:
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for device in {entry.get("device", "phone"), "phone", "phone-ios"}:
                with self.subTest(example=entry["id"], device=device):
                    self.assertEqual(_clean(src, device=device)[0], [])

    def test_conformance_case(self):  # C7
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertIn("flutter-cupertino", {c["name"] for c in index["cases"]})
        options = json.loads((SHARED / "conformance" / "flutter-cupertino.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": PACK, "device": "phone-ios"})
        body = (SHARED / "patterns" / "flutter-cupertino.mockitdown").read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "flutter-cupertino.mockitdown").read_text(encoding="utf-8"))

    def test_listed_in_the_mobile_group(self):  # C1, R-PACK-008.TC-1: directly after ionic
        spec = importlib.util.spec_from_file_location("pack_groups", ROOT / "tools" / "pack_groups.py")
        groups = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(groups)
        mobile = list(groups.MOBILE)
        self.assertEqual(mobile.count(PACK), 1)
        self.assertEqual(mobile[mobile.index("ionic") + 1], PACK)

    def test_site_page(self):  # C6: the Material and the Cupertino example
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / "flutter.md").read_text(encoding="utf-8")
        for name in ("flutter-material", "flutter-cupertino"):
            self.assertIn((SHARED / "patterns" / f"{name}.mockitdown").read_text(encoding="utf-8").strip(), page)
        self.assertRegex(page, r'```mockitdown[^\n]*device="phone"[^`]*```[^`]*```mockitdown[^\n]*device="phone-ios"')
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"packs/ionic\.md\n\s+- Flutter \(Material 3 and Cupertino\): packs/flutter\.md\n")
        self.assertRegex(nav, r"reference/ionic\.md\n\s+- Flutter: reference/flutter\.md\n")

    def test_nothing_fetched(self):
        self.assertEqual(re.findall(r'url\((?!"data:|%23|\'?#)[^)]{0,40}', stylesheet([PACK])), [])


class RoadmapPageTests(unittest.TestCase):
    """R-PACK-046 TC-1 step 4 (C8)."""

    def test_roadmap(self):
        page = (ROOT / "examples" / "site" / "docs" / "roadmap.md").read_text(encoding="utf-8")
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        shipped = {p for g in index["groups"] for p in g["packs"]}
        self.assertIn(PACK, shipped)
        body, _, reward = page.partition("<small")
        for name in ("Flutter", "Salesforce", "SLDS", "Atlassian", "Mantine", "Chakra", "Ionic"):
            self.assertNotIn(name, body)
        for pack in shipped - {"base"}:
            self.assertNotIn(f"`{pack}`", body)
        self.assertIn("pack_paths", body)  # how a site adds a pack of its own
        self.assertEqual(re.findall(r"\]\((eggs/\w+\.md)\)", reward), ["eggs/lcars.md", "eggs/phosphor.md", "eggs/hologram.md"])
        self.assertIn('<small style="opacity:.55">You read the whole thing. Thank you.', page)


if __name__ == "__main__":
    unittest.main()
