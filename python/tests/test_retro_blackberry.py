"""The retro pack blackberry, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class BlackberryPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-029 TC-1: BlackBerry OS 5.0 on the BlackBerry Bold 9700 (2009), the 480 x 360 screen, Precision theme."""

    PACK = "blackberry"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"HomeScreen": "canvas", "MainScreen": "canvas", "Banner": "hstack", "Indicator": "label",
             "Dock": "hstack", "AppIcon": "label", "IconGrid": "vstack", "TitleBar": "appbar", "ListField": "list",
             "ListRow": "listitem", "MenuPopup": "menu", "MenuItem": "menuitem", "Dialog": "dialog",
             "ButtonField": "button", "CheckboxField": "checkbox", "RadioButtonField": "radio",
             "ObjectChoiceField": "select", "EditField": "textfield", "LabelField": "text",
             "SeparatorField": "divider", "ActivityIndicator": "progress", "GaugeField": "progress"}
    SAMPLED = ("HomeScreen", "MainScreen", "Banner", "Indicator", "Dock", "AppIcon", "IconGrid", "TitleBar",  # C9
               "ListField", "ListRow", "MenuPopup", "MenuItem", "Dialog", "ButtonField", "CheckboxField",
               "RadioButtonField", "ObjectChoiceField", "EditField", "LabelField", "SeparatorField",
               "ActivityIndicator", "GaugeField")
    EXAMPLE_NEEDLES = ("HomeScreen", 'Banner(kind: "home")', 'Indicator("3G", icon: "signal", kind: "signal")',  # C4
                       'Indicator(icon: "battery")', "IconGrid", 'AppIcon("Messages", icon: "messages")',
                       'AppIcon("BlackBerry Messenger", icon: "bbm")', 'AppIcon("Browser", icon: "browser")',
                       'AppIcon("Calendar", icon: "calendar")', 'AppIcon("Contacts", icon: "contacts")',
                       'AppIcon("Options", icon: "options")', ".selected()")
    #: C3: the Precision theme, written by hand; the dark appearance repeats it.
    LIGHT = {"bg": "#ffffff", "surface": "#ffffff", "fg": "#000000", "dark-1": "#1b1b1b", "dark-2": "#3a3a3a",
             "on-dark": "#ffffff", "hl-1": "#2f7bc9", "hl-2": "#1a4f8b", "on-hl": "#ffffff", "sel": "#1a4f8b",
             "on-sel": "#ffffff", "accent": "#2f7bc9", "on-accent": "#ffffff", "divider": "#d4d4d4",
             "title-1": "#f4f4f4", "title-2": "#d2d2d2", "title-fg": "#000000", "menu-bg": "#ffffff",
             "date-bg": "#e6e6e6", "field-bg": "#ffffff", "btn-1": "#fbfbfb", "btn-2": "#cfcfcf",
             "case": "#1c1c1c"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("blackberry")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="blackberry", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "blackberry")
        self.assertEqual(self.pack["name"], "BlackBerry")
        self.assertIn("BlackBerry OS 5.0", self.pack["framework"])
        self.assertIn("BlackBerry Bold 9700", self.pack["framework"])
        self.assertEqual(self.pack["version"], "BlackBerry OS 5.0")
        self.assertEqual(self.pack["modules"], ["BlackBerry", "BlackBerryOS", "RIM"])
        self.assertTrue(PackRegistry().get("blackberry"))

    def test_device_sizes_and_chrome(self):  # C2: the Bold's 480 x 360 screen on every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [480, 360], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].startswith('"BBAlpha Sans"'), self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: the Precision theme had no dark variant
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25: the 16-bit colour screen, its own icons, photographs shown
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "memopad"), ("note.text", "memopad"), ("person", "person"), ("book", "contacts"),
                          ("calendar", "calendar"), ("clock", "clock"), ("alarm", "alarm"), ("checklist", "tasks"),
                          ("envelope", "messages"), ("message", "text-messages"),
                          ("bubble.left.and.bubble.right", "bbm"), ("gear", "options"), ("globe", "browser"),
                          ("folder", "folder"), ("play", "media"), ("photo", "pictures"), ("camera", "camera"),
                          ("phone", "phone"), ("map", "maps"), ("number", "calculator"), ("key", "lock"),
                          ("trash", "delete"), ("info.circle", "alert-info"), ("questionmark.circle", "alert-question"),
                          ("exclamationmark.triangle", "alert-warning"), ("xmark.octagon", "alert-error"),
                          ("checkmark", "check"), ("chevron.up", "arrow-up"), ("chevron.down", "arrow-down"),
                          ("chevron.left", "arrow-left"), ("chevron.right", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain edit field
        self.assertNotIn("magnifyingglass", period["icons"])
        for own in set(period["icons"].values()):
            self.assertIn(own, self.pack["glyphs"], own)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        glyphs = self.pack["glyphs"]
        self.assertIn("blackberry-logo", glyphs)
        # the seven pebbles of the logo, drawn in the glyph and inside the BlackBerry Messenger and App World icons
        self.assertEqual(glyphs["blackberry-logo"].count("<path"), 7)
        pebbles = re.findall(r'<path d="([^"]+)"', glyphs["blackberry-logo"])
        for icon in ("bbm", "app-world"):
            for pebble in pebbles:
                self.assertIn(f'd="{pebble}"', glyphs[icon], icon)
        self.assertEqual(self.pack["trademarks"],
                         "BlackBerry, BlackBerry Bold, BlackBerry Messenger, BlackBerry App World, BrickBreaker and "
                         "the BlackBerry logo are trademarks of BlackBerry Limited.")
        html = self.render('AppIcon("BlackBerry Messenger", icon: "bbm")')
        self.assertIn('data-icon="blackberry:bbm"', html)
        self.assertIn('data-icon="blackberry:blackberry-logo"', self.render('Icon("blackberry-logo")'))

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_banner(self):  # C4: the time, the date and the carrier at the left, the indicators at the right
        html = self.render(self.pack["elements"]["Banner"]["sample"])
        self.assertIn('data-kind="home"', html)
        self.assertLess(html.index(">10:42<"), html.index('class="mkd-spacer"'))
        self.assertLess(html.index(">Tue, Nov 24<"), html.index('class="mkd-spacer"'))
        self.assertLess(html.index(">Contoso<"), html.index('class="mkd-spacer"'))
        right = html[html.index('class="mkd-spacer"'):]
        for needle in ('data-icon="blackberry:msg-unread"', 'data-icon="blackberry:battery"'):
            self.assertIn(needle, right)
        self.assertGreater(right.index('data-icon="blackberry:battery"'), right.index('data-icon="blackberry:msg-unread"'))
        signal = self.render(self.pack["elements"]["Indicator"]["sample"])
        self.assertIn('data-kind="signal"', signal)
        self.assertIn(">3G<", signal)

    def test_dock_and_grid(self):  # C4: a dock row of icons, or the full grid, the focused one selected
        dock = self.render(self.pack["elements"]["Dock"]["sample"])
        self.assertEqual(dock.count('data-el="AppIcon"'), 6)
        self.assertEqual(dock.count('data-selected="true"'), 1)
        grid = self.render(self.pack["elements"]["IconGrid"]["sample"])
        self.assertGreaterEqual(grid.count('data-el="AppIcon"'), 12)
        self.assertEqual(grid.count('data-selected="true"'), 1)

    def test_list_rows(self):  # C5: one row per item, the date separators, the focused row selected
        html = self.render(self.pack["elements"]["ListField"]["sample"])
        self.assertIn('data-kind="date"', html)
        self.assertEqual(html.count('data-selected="true"'), 1)
        self.assertIn('class="mkd-listitem__detail">10:31a<', html)
        self.assertIn('data-icon="blackberry:msg-unread"', html)

    def test_menu_popup(self):  # C6: the BlackBerry menu, open, its items with their icons, one highlighted
        html = self.render(self.pack["elements"]["MenuPopup"]["sample"])
        self.assertIn('data-open="true"', html)
        self.assertNotIn("mkd-button__caret", html)
        labels = re.findall(r'class="mkd-menuitem__label">([^<]+)<', html)
        self.assertEqual(labels[:3], ["Open", "Reply", "Forward"])
        self.assertEqual(html.count('data-selected="true"'), 1)
        for icon in ("open", "reply", "forward", "delete"):
            self.assertIn(f'data-icon="blackberry:{icon}"', html)

    def test_dialog(self):  # C6: an icon, the message and a vertical stack of buttons
        html = self.render(self.pack["elements"]["Dialog"]["sample"])
        self.assertIn('data-icon="blackberry:alert-question"', html)
        self.assertIn('class="mkd-dialog__message">Save changes to this message?<', html)
        self.assertEqual(re.findall(r'class="mkd-button__label">([^<]+)<', html), ["Save", "Discard", "Cancel"])
        self.assertNotIn("mkd-dialog__header", html)

    def test_fields(self):  # C7
        choice = self.render(self.pack["elements"]["ObjectChoiceField"]["sample"])
        self.assertIn('data-icon="blackberry:arrow-down"', choice)
        self.assertIn(">Send Using:<", choice)
        self.assertIn('data-checked="true"', self.render(self.pack["elements"]["CheckboxField"]["sample"]))
        self.assertIn(">To:<", self.render(self.pack["elements"]["EditField"]["sample"]))
        self.assertIn('data-kind="circular"', self.render("ActivityIndicator()"))
        self.assertIn('role="separator"', self.render("SeparatorField()"))

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "blackberry" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-dark-1)", "var(--mkd-dark-2)", "var(--mkd-hl-1)", "var(--mkd-hl-2)",
                       "var(--mkd-title-1)", "var(--mkd-date-bg)", "var(--mkd-case)", '[data-el="HomeScreen"]',
                       '[data-el="MainScreen"]', '[data-el="Banner"]', '[data-kind="home"]', '[data-el="Dock"]',
                       '[data-el="IconGrid"]', '[data-el="AppIcon"]', '[data-el="TitleBar"]', '[data-el="ListRow"]',
                       '[data-kind="date"]', '[data-el="MenuPopup"]', '[data-el="Indicator"]',
                       '[data-el="ObjectChoiceField"]', ".mkd-checkbox__box", ".mkd-dialog__actions"):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after wince, last of Retro Mobile (R-PACK-012.C10)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Retro Mobile")
        self.assertEqual(mobile[mobile.index("wince") + 1], "blackberry")
        self.assertEqual(mobile[-1], "blackberry")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("blackberry-desktop", "blackberry-running", "blackberry-messenger", "blackberry-calendar")
    #: What each example must show.
    NEEDLES = {
        "blackberry-desktop": EXAMPLE_NEEDLES,
        "blackberry-running": ("MainScreen", 'TitleBar("Messages", logo: "messages")', "ListField",
                               'ListRow("Tue, Nov 24, 2009", kind: "date")', 'icon: "msg-unread").selected()',
                               "MenuPopup", 'MenuItem("Reply", icon: "reply").selected()', 'MenuItem("Delete"'),
        "blackberry-messenger": ("MainScreen", 'TitleBar("Ana Lima", subtitle:', 'logo: "person"', "LabelField(",
                                 '"**Ana Lima:**', '"**Me:**', 'EditField('),
        "blackberry-calendar": ("MainScreen", 'logo: "calendar"', "Table(", "Dialog(", 'icon: "alarm"',
                                'buttons: ["Open", "Snooze", "Dismiss"]'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"blackberry-running": "Messages", "blackberry-messenger": "BlackBerry Messenger",
                    "blackberry-calendar": "Calendar"}

    def test_system_examples(self):  # C9, C11, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "blackberry" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["blackberry"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("BlackBerry OS 5: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="blackberry", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_banner_tops_every_example(self):  # C4: the banner first on every screen
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="blackberry", device="phone", chrome="none")).html
            root = html[html.index('class="mkd-canvas"'):]
            self.assertEqual(root.count('data-el="Banner"'), 1, pid)
            self.assertTrue(re.match(r'class="mkd-canvas" data-el="(HomeScreen|MainScreen)"[^>]*>'
                                     r'<div class="mkd-hstack" data-el="Banner"', root), pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 2009 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "blackberry" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat", "mail-client", "calendar", "list-detail"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "blackberry.md").read_text(encoding="utf-8")
        for pid in ("blackberry-desktop", "blackberry-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
