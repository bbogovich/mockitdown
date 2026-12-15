"""The `ionic` pack, the Ionic Framework 9 in its iOS and Material modes (R-PACK-043 TC-1). Expected values are written
by hand from the clauses and from Ionic's published styles (`@ionic/core` themes, SRC-31); the icons are checked
against the files they were copied from.
"""

import hashlib
import importlib.util
import json
import re
import unittest
from urllib.parse import unquote_to_bytes

from tests.helpers import ROOT
from tests.own_colours import pack_colours
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json, _patterns_for
from mockitdown import RenderOptions, render, stylesheet

PACK = "ionic"
FOLDER = SHARED / "packs" / PACK
ICONS = FOLDER / "icons"
OWN_PREFIX = "ionic:"
COLOURS = ("primary", "secondary", "tertiary", "success", "warning", "danger", "light", "medium", "dark")

#: C4's components and the role each stands on.
ROLES = {
    "IonApp": "vstack", "IonHeader": "vstack", "IonToolbar": "appbar", "IonTitle": "text", "IonButtons": "hstack",
    "IonBackButton": "button", "IonMenuButton": "button", "IonContent": "scroll", "IonFooter": "vstack",
    "IonTabs": "tabs", "IonTabBar": "tabs", "IonTabButton": "tab", "IonMenu": "sidebar", "IonSplitPane": "split",
    "IonGrid": "vstack", "IonRow": "hstack", "IonCol": "vstack", "IonList": "list", "IonListHeader": "text",
    "IonItem": "listitem", "IonItemDivider": "text", "IonItemSliding": "hstack", "IonItemOption": "button",
    "IonLabel": "text", "IonNote": "text", "IonCard": "card", "IonCardHeader": "vstack", "IonCardTitle": "text",
    "IonCardSubtitle": "text", "IonCardContent": "vstack", "IonButton": "button", "IonFab": "vstack",
    "IonFabButton": "fab", "IonInput": "textfield", "IonTextarea": "textfield", "IonSearchbar": "textfield",
    "IonSelect": "select", "IonCheckbox": "checkbox", "IonRadioGroup": "radiogroup", "IonRadio": "radio",
    "IonToggle": "toggle", "IonRange": "slider", "IonSegment": "segmented", "IonSegmentButton": "text",
    "IonDatetime": "calendar", "IonChip": "chip", "IonBadge": "badge", "IonAvatar": "avatar", "IonThumbnail": "image",
    "IonImg": "image", "IonIcon": "icon", "IonProgressBar": "progress", "IonSpinner": "progress",
    "IonSkeletonText": "skeleton", "IonRefresher": "progress", "IonAccordionGroup": "vstack", "IonAccordion": "accordion",
    "IonBreadcrumbs": "breadcrumb", "IonAlert": "dialog", "IonActionSheet": "dialog", "IonModal": "dialog",
    "IonPopover": "dialog", "IonToast": "toast", "IonLoading": "dialog",
}

#: The core's named colours (.foregroundStyle(.green)), each with a readable ink for text (C3, #186).
HUES = ("red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo", "purple", "pink", "brown", "gray")

#: C3: what is written on what in each mode. Text 4.5:1.
TEXT_PAIRS = (
    ("fg", "bg"), ("fg", "surface-2"), ("fg-2", "bg"), ("fg-2", "surface-2"), ("fg", "toolbar-bg"), ("fg", "item-bg"),
    ("note", "item-bg"), ("card-fg", "card-bg"), ("card-title", "card-bg"), ("tabbar-fg", "tabbar-bg"),
    ("ion-primary", "tabbar-bg"), ("ion-primary", "bg"), ("ion-primary", "toolbar-bg"), ("ion-primary", "card-bg"),
    ("list-header", "bg"), ("toast-fg", "toast-bg"), ("ion-primary", "toast-bg"), ("fg", "overlay-bg"),
    ("ion-primary", "overlay-bg"), ("ion-danger", "overlay-bg"), ("on-accent", "accent"), ("danger", "bg"),
    ("success", "bg"), ("warning", "bg"),
    *((f"ink-{hue}", ground) for hue in HUES
      for ground in ("bg", "surface-2", "card-bg", "md-bg", "md-item-bg", "md-toolbar-bg")),
    ("md-fg-2", "md-bg"), ("md-fg-2", "md-item-bg"), ("fg", "md-bg"), ("fg", "md-item-bg"), ("fg", "md-toolbar-bg"),
    ("md-note", "md-item-bg"), ("md-card-fg", "md-card-bg"), ("md-card-title", "md-card-bg"),
    ("md-tabbar-fg", "md-tabbar-bg"), ("ion-primary", "md-tabbar-bg"), ("ion-primary", "md-bg"),
    ("md-toast-fg", "md-toast-bg"), ("ion-primary", "md-toast-bg"), ("fg", "md-overlay-bg"),
    ("ion-primary", "md-overlay-bg"),
    *((f"ion-{c}-contrast", f"ion-{c}{s}") for c in COLOURS for s in ("", "-shade")),
)
#: C3: where Ionic itself falls short of AA, recorded on the implementation page: the iOS mode's item note (#a6a6a6 on
#: white, #595959 on black), the success and warning colours as text on the light page, and the Material toast's
#: button in the primary colour on its dark (light: #333333) or light (dark: #d0d0d0) box. The core's named colours are
#: not Ionic components: as text they take the ink-* tokens, which are never short (#186).
KIT_SHORTFALLS = {("light", "note", "item-bg"), ("dark", "note", "item-bg"), ("light", "success", "bg"),
                  ("light", "warning", "bg"), ("light", "ion-primary", "md-toast-bg"), ("dark", "ion-primary", "md-toast-bg")}


def _themes():
    tokens = _pack_json(PACK)["tokens"]
    yield "light", tokens["light"]
    yield "dark", {**tokens["light"], **tokens["dark"]}


def _clean(src, **options):
    res = render(src, RenderOptions(pack=PACK, **options))
    return [str(d) for d in res.diagnostics], res.html


class IonicPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-043 TC-1 (C1 to C4, C6 to C9, V1)."""

    PACK = PACK
    SAMPLED = ("IonHeader", "IonToolbar", "IonContent", "IonTabs", "IonTabBar", "IonMenu", "IonList", "IonItem",
               "IonButton", "IonInput", "IonTextarea", "IonSearchbar", "IonSelect", "IonRadioGroup", "IonSegment",
               "IonDatetime", "IonRefresher", "IonAccordion", "IonBreadcrumbs", "IonAlert", "IonActionSheet", "IonModal",
               "IonToast", "IonLoading")
    EXAMPLE_NEEDLES = ("import Ionic", "IonTabs(", "IonTabButton(", "IonHeader(collapse: .condense)",
                       'IonTitle("Explore", size: .large)', "IonSearchbar(", "IonSegment(", "IonCard {", "IonCardTitle(")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(PACK)
        cls.css = (FOLDER / "pack.css").read_text(encoding="utf-8")

    def test_identity(self):  # C1
        p = self.pack
        self.assertEqual((p["id"], p["name"], p["framework"], p["version"]),
                         (PACK, "Ionic", "Ionic Framework 9 · iOS and Material modes", "9"))
        self.assertEqual(p["modules"], ["Ionic", "IonicReact", "IonicAngular", "IonicVue"])
        self.assertNotIn("extends", p)

    def test_devices_and_modes(self):  # C2
        p = self.pack
        self.assertEqual(p["device"], "phone")
        self.assertEqual(p["sizes"], {"phone-android": [412, 915]})
        self.assertEqual({k: p["chrome"][k] for k in ("phone", "phone-landscape", "tablet", "tablet-portrait",
                                                      "phone-android", "desktop", "wide")},
                         {"phone": "ios", "phone-landscape": "ios", "tablet": "ipados", "tablet-portrait": "ipados",
                          "phone-android": "android", "desktop": "browser", "wide": "browser"})
        self.assertEqual((p["idiom"], p["formIdioms"]), ("ios", {"phone-android": "md", "desktop": "md", "wide": "md"}))
        self.assertEqual(p["modifiers"]["mode"], {"attr": "idiom"})
        for device, mode, chrome in (("phone", "ios", "ios"), ("phone-landscape", "ios", "ios"),
                                     ("tablet", "ios", "ipados"), ("tablet-portrait", "ios", "ipados"),
                                     ("phone-android", "md", "android"), ("desktop", "md", "browser"),
                                     ("wide", "md", "browser")):
            with self.subTest(device=device):
                diags, html = _clean('IonContent { IonItem("Lisbon") }', device=device)
                self.assertEqual(diags, [])
                self.assertIn(f'data-idiom="{mode}"', html)
                self.assertIn(f'data-chrome="{chrome}"', html)
                self.assertIn(f'data-device="{device}"', html)  # drawn at the form itself, not another

    def test_mode_modifier_overrides(self):  # C2
        for device, mode in (("phone", "md"), ("phone-android", "ios"), ("desktop", "ios")):
            with self.subTest(device=device, mode=mode):
                diags, html = _clean(f'IonContent {{ IonItem("Lisbon") }}\n.mode(.{mode})', device=device)
                self.assertEqual(diags, [])
                self.assertIn(f'data-idiom="{mode}"', html)
                self.assertIn(f'data-device="{device}"', html)

    def test_palette(self):  # C3: Ionic's default palette from @ionic/core, light and dark
        light, dark = (t for _, t in _themes())
        want = {"primary": ("#0054e9", "#4d8dff"), "secondary": ("#0163aa", "#46b1ff"), "tertiary": ("#6030ff", "#8482fb"),
                "success": ("#2dd55b", "#2dd55b"), "warning": ("#ffc409", "#ffce31"), "danger": ("#c5000f", "#f24c58"),
                "light": ("#f4f5f8", "#222428"), "medium": ("#636469", "#989aa2"), "dark": ("#222428", "#f4f5f8")}
        for colour, (lv, dv) in want.items():
            with self.subTest(colour=colour):
                self.assertEqual((light[f"ion-{colour}"], dark[f"ion-{colour}"]), (lv, dv))
                for part in ("shade", "tint", "contrast"):
                    self.assertRegex(light[f"ion-{colour}-{part}"], r"^#[0-9a-f]{6}$")
                    self.assertRegex(dark[f"ion-{colour}-{part}"], r"^#[0-9a-f]{6}$")
        self.assertEqual((light["accent"], dark["accent"]), ("#0054e9", "#4d8dff"))
        self.assertEqual((light["toolbar-bg"], light["md-toolbar-bg"], dark["md-bg"]), ("#f7f7f7", "#ffffff", "#121212"))
        self.assertTrue(light["font"].startswith("-apple-system"))
        self.assertTrue(light["md-font"].startswith('"Roboto"'))

    def test_contrast(self):  # C3: WCAG 2.2 AA in light and dark, both modes
        for appearance, tokens in _themes():
            for ink, ground in TEXT_PAIRS:
                if (appearance, ink, ground) in KIT_SHORTFALLS:
                    continue
                with self.subTest(appearance=appearance, ink=ink, ground=ground):
                    self.assertGreaterEqual(pack_colours.contrast(tokens[ink], tokens[ground]), 4.5)
        themes = dict(_themes())
        for appearance, ink, ground in KIT_SHORTFALLS:  # still Ionic's own value, and still short
            tokens = themes[appearance]
            self.assertLess(pack_colours.contrast(tokens[ink], tokens[ground]), 4.5, (appearance, ink, ground))

    def test_material_mode_swaps_its_tokens(self):  # C3, C9: each mode's surfaces and font
        rule = re.search(r'\.mkd-frame\[data-idiom="md"\]\[data-device\]\[data-chrome\] \{([^}]*)\}', self.css)
        self.assertIsNotNone(rule)
        for token in ("bg", "toolbar-bg", "tabbar-fg", "item-border", "note", "card-bg", "font"):
            self.assertIn(f"--mkd-{token}: var(--mkd-md-{token}", rule[1])

    def test_colours_from_tokens(self):  # C3: the stylesheet names no colour of its own but the spinner masks' black
        self.assertEqual(set(re.findall(r"#[0-9a-fA-F]{3,8}\b", self.css)), {"#000"})
        self.assertEqual(len(re.findall(r"#000\b", self.css)), len(re.findall(r"mask: radial-gradient", self.css)))

    def test_elements_and_roles(self):  # C4
        elements = self.pack["elements"]
        for name, role in ROLES.items():
            with self.subTest(element=name):
                self.assertEqual(elements[name]["role"], role)
                self.assertTrue(elements[name].get("doc"))
        self.assertLessEqual({"solid", "outline", "clear"}, set(elements["IonButton"]["variants"]))
        for src in ('IonTitle("Trips", size: .large)', 'IonTitle("Trips", size: .small)',
                    'IonList(inset: true) { IonItem("Lisbon") }', 'IonButton("Book", fill: .outline)',
                    'IonButton("Book", fill: .clear)', 'IonButton("Book", expand: .block)', 'IonChip("Lisbon", outline: true)',
                    *(f'IonButton("Book", color: .{c})' for c in COLOURS)):
            with self.subTest(src=src):
                for mode in ("ios", "md"):
                    self.assertEqual(_clean(src + f"\n.mode(.{mode})", device="fit")[0], [])

    def test_no_marks_no_notice(self):  # C6: the pack draws no mark, so it declares no notice
        self.assertNotIn("trademarks", self.pack)
        self.assertNotRegex(self.css, r"--mkd-[a-z-]+-logo\b")

    def test_both_modes_drawn(self):  # C9: the forms that differ between the modes
        md = '.mkd-frame[data-idiom="md"]'
        for needle in (
            '.mkd-appbar[data-el="IonToolbar"] > .mkd-appbar__titles { position: absolute; inset: 0 90px;',  # centred
            f'{md} .mkd-appbar[data-el="IonToolbar"] > .mkd-appbar__titles {{ position: static;',  # leading
            f'{md} .mkd-vstack[data-el="IonHeader"] {{ box-shadow:',  # the Material header's shadow
            '.mkd-vstack[data-el="IonHeader"][data-emphasis="true"] > .mkd-appbar[data-el="IonToolbar"] { background: color-mix(',
            '.mkd-tabs[data-placement="bottom"] > .mkd-tabs__bar { order: 2;',
            f'{md} .mkd-tabs[data-placement="bottom"] > .mkd-tabs__bar {{ min-height: 56px;',
            '.mkd-toggle:is([data-el="IonToggle"], [data-el="Toggle"]) .mkd-toggle__track { width: 51px; height: 31px;',
            f'{md} .mkd-toggle:is([data-el="IonToggle"], [data-el="Toggle"]) .mkd-toggle__track {{ width: 36px; height: 14px;',
            f'{md} .mkd-button[data-el="IonButton"] {{ min-height: 36px;', f'{md} .mkd-field:is([data-el="IonInput"]',
            '.mkd-dialog[data-el="IonAlert"] { width: 270px;', f'{md} .mkd-dialog[data-el="IonAlert"] {{ width: 280px;',
            '.mkd-dialog[data-el="IonActionSheet"] .mkd-dialog__actions .mkd-button:last-child { margin-top: 8px;',
            f'{md} .mkd-dialog[data-el="IonActionSheet"] {{',
            f'{md} .mkd-segmented:is([data-el="IonSegment"], [data-el="SegmentedControl"]) .mkd-segmented__item[aria-selected="true"]',
        ):
            with self.subTest(needle=needle):
                self.assertIn(needle, self.css)

    def test_one_source_two_modes(self):  # V1: the same source draws each mode at its form
        src = 'IonApp {\n  IonHeader { IonToolbar("Settings") }\n  IonContent { IonItem("Wi-Fi", end: { IonToggle(isOn: true) }) }\n}'
        for device, mode in (("phone", "ios"), ("phone-android", "md")):
            diags, html = _clean(src, device=device)
            self.assertEqual(diags, [], device)
            self.assertIn(f'data-idiom="{mode}"', html)
            self.assertIn('data-el="IonToggle"', html)

    def test_partials(self):  # C5, C8: the icon masks come from a partial
        self.assertIn('@import "../_partials/ionic-icons.css";', self.css)

    def test_gallery_example(self):  # C7: both examples, light and dark, without a diagnostic
        for entry in _patterns_for(PACK):
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for appearance in ("light", "dark"):
                diags, html = _clean(src, appearance=appearance, device=entry["device"])
                self.assertEqual(diags, [], f"{entry['id']} {appearance}")
                self.assertNotIn("http", html.replace("http://www.w3.org/2000/svg", ""), entry["id"])  # nothing fetched

    def test_own_examples(self):  # C7: the iOS and the Material example, one source, then the split pane
        entries = _patterns_for(PACK)
        self.assertEqual([(e["id"], e["packs"], e["device"]) for e in entries],
                         [("ionic-tabs-ios", [PACK], "phone"), ("ionic-tabs-md", [PACK], "phone-android"),
                          ("ionic-split-pane", [PACK], "tablet")])
        ios, md = ((SHARED / "patterns" / e["file"]).read_text(encoding="utf-8") for e in entries[:2])
        self.assertEqual(ios, md)
        for needle in self.EXAMPLE_NEEDLES:
            self.assertIn(needle, ios)

    def test_split_pane_example(self):  # C7, TC-2: a mail app with its menu beside the content, at tablet
        src = (SHARED / "patterns" / "ionic-split-pane.mockitdown").read_text(encoding="utf-8")
        for needle in ("import Ionic", "IonSplitPane {", "IonMenu {", "IonListHeader(\"Inbox\")", "IonNote(",
                       ".selected()", "IonListHeader(\"Labels\")", "} content: {", "IonToolbar(\"Inbox\"", "IonContent {"):
            self.assertIn(needle, src)
        self.assertNotIn("IonMenuButton", src)  # the menu button hides itself while the split pane shows the menu
        for appearance in ("light", "dark"):
            diags, html = _clean(src, appearance=appearance, device="tablet")
            self.assertEqual(diags, [], appearance)
            self.assertIn('data-idiom="ios"', html)
            self.assertRegex(html, r'data-el="IonSplitPane"[^>]*><div class="mkd-split__col" data-col="sidebar"><nav class="mkd-sidebar" data-el="IonMenu"')
            self.assertIn('<div class="mkd-split__col" data-col="content">', html)

    def test_split_pane_menu(self):  # C4, C9: the menu at 28 % beside the content, the selected page in the primary colour
        menu = '.mkd-sidebar[data-el="IonMenu"]'
        for needle in (
            '.mkd-split[data-el="IonSplitPane"] > .mkd-split__col:first-child:has(> .mkd-sidebar[data-el="IonMenu"]) { flex: 0 0 28%; min-width: 270px; }',
            f'{menu} .mkd-listitem[data-el="IonItem"][data-selected="true"] {{ background: var(--mkd-item-bg); color: var(--mkd-ion-primary); }}',
            f'.mkd-frame[data-idiom="md"] {menu} .mkd-listitem[data-el="IonItem"][data-selected="true"] {{ background: color-mix(in srgb, var(--mkd-ion-primary) 14%, var(--mkd-item-bg)); }}',
            '.mkd-list[data-el="IonList"] > .mkd-listitem--wrap:has(> .mkd-text:is([data-el="IonListHeader"], [data-el="IonNote"])) { min-height: 0; padding: 0; border: 0;',
        ):
            with self.subTest(needle=needle):
                self.assertIn(needle, self.css)

    def test_accordion_chevron(self):  # C9, TC-M1 of #176: closed, the chevron points down; open, up
        acc = '.mkd-accordion:is([data-el="IonAccordion"], [data-el="Accordion"], [data-el="DisclosureGroup"])'
        self.assertIn(f'{acc} .mkd-accordion__chevron .mkd-icon {{ transform: rotate(90deg); }}', self.css)
        self.assertIn(f'{acc}[data-expanded="true"] .mkd-accordion__chevron .mkd-icon {{ transform: rotate(180deg); }}', self.css)

    def test_core_controls_in_the_kits_style(self):  # C7, TC-2: the shared examples' controls drawn as Ionic's
        for ion, core in (("IonToggle", "Toggle"), ("IonCheckbox", "Checkbox"), ("IonRange", "Slider"),
                          ("IonSegment", "SegmentedControl"), ("IonChip", "Chip"), ("IonFabButton", "FloatingActionButton"),
                          ("IonBreadcrumbs", "Breadcrumb"), ("IonAccordion", "DisclosureGroup"), ("IonRadio", "RadioButton"),
                          ("IonDatetime", "DatePicker")):
            with self.subTest(element=ion):
                self.assertNotRegex(self.css, rf'\[data-el="{ion}"\](?!, )')  # every rule of the element ...
                self.assertIn(f'[data-el="{core}"]', self.css)  # ... also draws the core element
        self.assertRegex(self.css, r'\.mkd-button:is\(\[data-el="Button"\], \[data-el="IconButton"\], \[data-el="MenuButton"\]\)[^{]*\[data-variant="borderedProminent"\] \{ background: var\(--mkd-ion-primary\);')
        light, dark = (t for _, t in _themes())
        self.assertEqual((light["color-red"], dark["color-red"]), (light["ion-danger"], dark["ion-danger"]))
        self.assertEqual((light["color-green"], dark["color-green"]), (light["ion-success"], dark["ion-success"]))
        self.assertIn(".mkd-schedule__event-time { color: color-mix(in srgb, var(--mkd-fg) 25%, var(--mkd-fg-2)); }", self.css)

    def test_core_fields_cards_and_lists_in_the_kits_style(self):  # C7, TC-2 (#186)
        for ion, core in (('"IonInput"', '"TextField"'), ('"IonInput"', '"SecureField"'), ('"IonTextarea"', '"TextEditor"'),
                          ('"IonSearchbar"', '"SearchField"'), ('"IonSelect"', '"Picker"'), ('"IonSelect"', '"DatePicker"'),
                          ('"IonCard"', '"Card"'), ('"IonCard"', '"GroupBox"'), ('"IonItem"', '"ListItem"'), ('"IonItem"', '"List"')):
            with self.subTest(ion=ion, core=core):  # one rule draws both
                self.assertRegex(self.css, rf':is\([^{{]*\[data-el={ion}\][^{{]*\[data-el={core}\]')

    def test_named_colours_as_text(self):  # C3 (#186): text takes the hue's ink, fills keep the colour
        rule = re.search(r'\.mkd-pack-ionic \[style\*="--mkd-current:var\(--mkd-"\]([^{]*)\{([^}]*)\}', self.css)
        self.assertIsNotNone(rule)
        self.assertIn('[style*="background:var(--mkd-color-"]', rule[1])  # a fill in a named colour is left alone
        for hue in HUES:
            self.assertIn(f"--mkd-color-{hue}: var(--mkd-ink-{hue});", rule[2])
        self.assertIn("--mkd-success: var(--mkd-ink-green);", rule[2])
        self.assertIn("--mkd-warning: var(--mkd-ink-yellow);", rule[2])
        html = _clean('Label("In stock", systemImage: "star").foregroundStyle(.green)', device="fit")[1]
        self.assertIn("color:var(--mkd-color-green);--mkd-current:var(--mkd-color-green)", html)  # what the rule selects

    def test_conformance_case(self):  # C9: ionic-tabs-ios and ionic-tabs-md
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        names = {c["name"] for c in index["cases"]}
        for name, device in (("ionic-tabs-ios", "phone"), ("ionic-tabs-md", "phone-android")):
            with self.subTest(case=name):
                self.assertIn(name, names)
                options = json.loads((SHARED / "conformance" / f"{name}.json").read_text(encoding="utf-8"))
                self.assertEqual(options, {"pack": PACK, "device": device})
                body = (SHARED / "patterns" / f"{name}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, (SHARED / "conformance" / f"{name}.mockitdown").read_text(encoding="utf-8"))

    def test_listed_in_the_mobile_group(self):  # C1, R-PACK-008.TC-1: directly after android
        spec = importlib.util.spec_from_file_location("pack_groups", ROOT / "tools" / "pack_groups.py")
        groups = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(groups)
        mobile = list(groups.MOBILE)
        self.assertEqual(mobile.count(PACK), 1)
        self.assertEqual(mobile[mobile.index("android") + 1], PACK)

    def test_site_page_and_roadmap(self):  # C7: the two examples one after the other
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / "ionic.md").read_text(encoding="utf-8")
        body = (SHARED / "patterns" / "ionic-tabs-ios.mockitdown").read_text(encoding="utf-8").strip()
        self.assertEqual(page.count(body), 2)
        self.assertRegex(page, r'```mockitdown[^\n]*device="phone"[^`]*```[^`]*```mockitdown[^\n]*device="phone-android"')
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"packs/android\.md\n\s+- Ionic \(iOS and Material\): packs/ionic\.md\n")
        self.assertRegex(nav, r"reference/android\.md\n\s+- Ionic: reference/ionic\.md\n")
        self.assertNotIn("Ionic", (site / "docs" / "roadmap.md").read_text(encoding="utf-8"))


class IonicIconTests(unittest.TestCase):
    """R-PACK-043 TC-1 (C5): Ionicons, copied unchanged with their licence."""

    @classmethod
    def setUpClass(cls):
        cls.sources = json.loads((ICONS / "SOURCES.json").read_text(encoding="utf-8"))
        cls.pack = _pack_json(PACK)

    def test_every_file_is_the_original(self):
        files = {p.name for p in ICONS.iterdir() if p.is_file()}
        self.assertEqual(files - {"LICENSE.md", "SOURCES.json"}, set(self.sources["files"]))
        for name, entry in self.sources["files"].items():
            with self.subTest(icon=name):
                self.assertEqual(hashlib.sha256((ICONS / name).read_bytes()).hexdigest(), entry["sha256"])
                self.assertEqual(entry["source"], "package/dist/svg/" + name)
                self.assertRegex(name, r"^[a-z0-9-]+\.svg$")
        self.assertEqual((self.sources["package"], self.sources["licence"]), ("ionicons", "MIT"))
        self.assertTrue(self.sources["url"].startswith("https://registry.npmjs.org/ionicons/-/"))

    def test_modes(self):  # outline in the iOS mode, sharp or filled in the Material mode
        for name, entry in self.sources["files"].items():
            with self.subTest(icon=name):
                if entry["modes"] == ["ios"]:
                    self.assertFalse(name.endswith("-sharp.svg"))
                if entry["modes"] == ["md"]:
                    self.assertFalse(name.endswith("-outline.svg"))

    def test_files_hold_shapes_only(self):  # nothing that runs or fetches
        for name in self.sources["files"]:
            text = (ICONS / name).read_text(encoding="utf-8")
            self.assertNotRegex(text, r"(?i)<(script|style|image|use|foreignObject|a)\b|\bon\w+\s*=|href|url\(|<!", name)

    def test_licence_beside_them(self):
        text = " ".join((ICONS / "LICENSE.md").read_text(encoding="utf-8").split())
        for needle in ("Ionicons", "ionicons", "MIT License", "Copyright (c)", "Ionic",
                       "Permission is hereby granted, free of charge", "unmodified"):
            self.assertIn(needle, text)
        css = stylesheet([PACK])  # the rendered page carries the attribution too
        for needle in ("Ionicons", "Ionic", "MIT License", "unmodified"):
            self.assertIn(needle, css)

    def test_stylesheet_holds_the_same_bytes(self):
        spec = importlib.util.spec_from_file_location("gen_ionic_icons", ROOT / "tools" / "gen_ionic_icons.py")
        tool = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(tool)
        self.assertEqual(tool.PARTIAL.read_text(encoding="utf-8"), tool.partial())
        uris = re.findall(r'url\("data:image/svg\+xml,([^"]*)"\)', tool.partial())
        files = {(ICONS / n).read_bytes() for n in self.sources["files"]}
        self.assertEqual({unquote_to_bytes(u) for u in uris}, files)

    def test_core_vocabulary(self):  # every core icon Ionicons has a counterpart for; the rest keep the shared glyph
        core = set(json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"])
        drawn = {icon for entry in self.sources["files"].values() for icon in entry["draws"]}
        self.assertEqual(core - drawn, {"apple.logo", "app", "number", "sidebar.left", "truck"})
        own = {d[len(OWN_PREFIX):] for d in drawn if d.startswith(OWN_PREFIX)}
        self.assertEqual(own, set(self.pack["glyphs"]))

    def test_names_resolve(self):  # Ionicons' names and the core names reach the outline and the sharp file
        drawn = {}
        for name, entry in self.sources["files"].items():
            for icon in entry["draws"]:
                for mode in entry["modes"]:
                    drawn.setdefault(icon, {})[mode] = name
        for icon, files in {"search": ("search-outline.svg", "search-sharp.svg"),
                            "add": ("add-outline.svg", "add-sharp.svg"),
                            "airplane": ("airplane-outline.svg", "airplane-sharp.svg"),
                            "compass": ("compass-outline.svg", "compass-sharp.svg")}.items():
            with self.subTest(icon=icon):
                diags, html = _clean(f'IonIcon("{icon}")', device="fit")
                self.assertEqual(diags, [])
                got = drawn[re.search(r'data-icon="([^"]*)"', html)[1]]
                self.assertEqual((got.get("ios"), got.get("md")), files)

    def test_nothing_fetched(self):  # ADR-16.D4: every drawing is inline
        self.assertEqual(re.findall(r'url\((?!"data:)', stylesheet([PACK])), [])


if __name__ == "__main__":
    unittest.main()
