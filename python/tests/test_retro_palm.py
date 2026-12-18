"""The retro pack palm, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


def _stylesheet():
    """The pack's stylesheet with the partials it shares with psion and newton (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("palm/pack.css", "_partials/mono-handheld.css", "_partials/mono-handheld-2x.css"))


class PalmPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-027 TC-1: Palm OS 3.5 on the Palm V (1999), the 160 x 160 greyscale screen at two points a pixel."""

    PACK = "palm"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"PalmScreen": "canvas", "Form": "vstack", "FormTitle": "toolbar", "Launcher": "vstack",
             "AppIcon": "label", "CategoryTrigger": "button", "BatteryGauge": "progress", "Button": "button",
             "PushButton": "button", "PushButtonGroup": "hstack", "CheckBox": "checkbox", "PopupTrigger": "button",
             "SelectorTrigger": "button", "Field": "textfield", "List": "list", "Table": "table",
             "ScrollBar": "slider", "Alert": "dialog", "MenuBar": "toolbar", "MenuTitle": "menu",
             "MenuItem": "menuitem", "SilkscreenArea": "hstack", "Keyboard": "kbd", "PalmInfo": "dialog"}
    SAMPLED = ("PalmScreen", "Form", "FormTitle", "Launcher", "AppIcon", "CategoryTrigger", "BatteryGauge",  # C9
               "Button", "PushButton", "PushButtonGroup", "CheckBox", "PopupTrigger", "SelectorTrigger", "Field",
               "List", "Table", "ScrollBar", "Alert", "MenuBar", "MenuTitle", "SilkscreenArea", "Keyboard",
               "PalmInfo")
    EXAMPLE_NEEDLES = ("PalmScreen", "Launcher", 'FormTitle("10:42 am")', "BatteryGauge(",  # C7
                       'CategoryTrigger("All")', 'AppIcon("Date Book", icon: "datebook")', "SilkscreenArea()")
    #: C3: the Palm V's grey-green LCD and its two greys, the backlight's inverted screen, written by hand.
    LIGHT = {"paper": "#b8c4a8", "ink": "#101010", "lcd-1": "#808875", "lcd-2": "#484c43", "bg": "#b8c4a8",
             "fg": "#101010", "case": "#a4a6a4", "silk": "#b8c4a8", "silk-ink": "#484c43"}
    DARK = {"paper": "#101010", "ink": "#b8c4a8", "lcd-1": "#484c43", "lcd-2": "#808875", "bg": "#101010",
            "fg": "#b8c4a8", "case": "#a4a6a4", "silk": "#b8c4a8", "silk-ink": "#484c43"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("palm")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="palm", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "palm")
        self.assertEqual(self.pack["name"], "Palm OS")
        self.assertIn("Palm OS 3.5", self.pack["framework"])
        self.assertIn("Palm V", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Palm OS 3.5")
        self.assertEqual(self.pack["modules"], ["PalmOS", "Palm", "PalmPilot"])
        self.assertTrue(PackRegistry().get("palm"))

    def test_device_sizes_and_chrome(self):  # C2: the 320 x 320 screen above the 120-point silkscreen, every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [320, 440], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_are_the_backlit_screen(self):  # C3: the same four greys, inverted
        self.assertEqual({k: self.dark.get(k, "").lower() for k in self.DARK}, self.DARK)

    def test_period(self):  # R-PACK-031.C1, ADR-25: the four greys and the case, its own icons, pictures dithered
        period = self.pack["period"]
        self.assertEqual(period["palette"], ["#101010", "#484c43", "#808875", "#b8c4a8", "#a4a6a4"])
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "memo"), ("note.text", "memo"), ("person", "address"), ("calendar", "datebook"),
                          ("checklist", "todo"), ("envelope", "mail"), ("gear", "prefs"), ("lock", "security"),
                          ("number", "calc"), ("arrow.triangle.2.circlepath", "hotsync"), ("house", "apps"),
                          ("square.grid.2x2", "apps"), ("info.circle", "alert-info"),
                          ("questionmark.circle", "alert-confirm"), ("exclamationmark.triangle", "alert-warning"),
                          ("xmark.octagon", "alert-error"), ("checkmark", "check"), ("chevron.up", "arrow-up"),
                          ("chevron.down", "arrow-down"), ("chevron.left", "arrow-left"),
                          ("chevron.right", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain field; Find is the silkscreen's
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("palm-logo", self.pack["glyphs"])
        self.assertIn("hotsync", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"],
                         "Palm OS, Graffiti and HotSync are trademarks of ACCESS Co., Ltd.; Palm, Palm V and the "
                         "Palm logo are trademarks of TCL Corporation.")
        html = self.render("PalmInfo()")
        self.assertIn('data-icon="palm:palm-logo"', html)
        self.assertIn(">Palm OS 3.5<", html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_form_title(self):  # C4: the title in the tab, the trigger at the right of the rule
        html = self.render(self.pack["elements"]["FormTitle"]["sample"])
        self.assertIn('data-el="FormTitle"', html)
        self.assertIn('class="mkd-toolbar__title">Memo Pad<', html)
        self.assertIn('data-el="CategoryTrigger"', html)
        self.assertIn('data-variant="popup"', html)

    def test_triggers_and_buttons(self):  # C6
        self.assertIn('data-variant="popup"', self.render('PopupTrigger("Unfiled")'))
        self.assertIn('data-variant="selector"', self.render('SelectorTrigger("11/23/99")'))
        self.assertIn('data-variant="push"', self.render('PushButton("Day")'))
        html = self.render(self.pack["elements"]["PushButtonGroup"]["sample"])
        self.assertEqual(html.count('data-el="PushButton"'), 3)
        self.assertEqual(html.count('data-selected="true"'), 1)

    def test_menu_with_shortcut_strokes(self):  # C6: one open menu, shortcut strokes at the right
        html = self.render(self.pack["elements"]["MenuBar"]["sample"])
        self.assertEqual(html.count('data-open="true"'), 1)
        self.assertIn('class="mkd-menuitem__shortcut">N<', html)

    def test_alert(self):  # C8: a modal form: the title bar, the icon, the message and the buttons
        html = self.render(self.pack["elements"]["Alert"]["sample"])
        self.assertIn('data-variant="alert"', html)
        self.assertIn('class="mkd-dialog__title">Delete Memo<', html)
        self.assertIn('data-icon="palm:alert-confirm"', html)

    def test_launcher_and_silkscreen(self):  # C5, C7
        html = self.render(self.pack["elements"]["PalmScreen"]["sample"])
        self.assertLess(html.index('data-el="Launcher"'), html.index('data-el="SilkscreenArea"'))
        self.assertIn('data-el="BatteryGauge"', html)
        for icon in ("address", "datebook", "memo", "todo"):
            self.assertIn(f'data-icon="palm:{icon}"', html)

    def test_keyboard_keys(self):  # C8: the Palm keyboard's letter keys
        html = self.render("Keyboard()")
        keys = re.findall(r'<kbd class="mkd-kbd__key">([^<]*)</kbd>', html)
        for key in ("q", "p", "a", "l", "z", "m", "tab", "cap", "shift", "space"):
            self.assertIn(key, keys)
        self.assertGreaterEqual(len(keys), 40)

    def test_stylesheet_parts(self):  # C3-C7
        css = _stylesheet()
        for needle in ("var(--mkd-paper)", "var(--mkd-ink)", "var(--mkd-case)", "var(--mkd-silk)",
                       "var(--mkd-silk-ink)", '[data-el="PalmScreen"]', '[data-el="FormTitle"]',
                       '[data-el="Launcher"]', '[data-el="AppIcon"]', '[data-el="SilkscreenArea"]',
                       '[data-el="BatteryGauge"]', '[data-variant="popup"]', '[data-variant="selector"]',
                       '[data-variant="push"]', '[data-el="PushButtonGroup"]', '[data-variant="scrollbar"]',
                       ".mkd-menuitem__shortcut", ".mkd-checkbox__box", ".mkd-field__control", ".mkd-kbd__key",
                       '[data-variant="alert"]'):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after newton in Retro Mobile (R-PACK-012.C10)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Retro Mobile")
        self.assertEqual(mobile[mobile.index("newton") + 1], "palm")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("palm-desktop", "palm-running", "palm-datebook")
    #: What each example must show.
    NEEDLES = {
        "palm-desktop": ("Launcher", 'FormTitle("10:42 am")', "BatteryGauge(", 'CategoryTrigger("All")',
                         'AppIcon("Address", icon: "address")', 'AppIcon("Date Book", icon: "datebook")',
                         'AppIcon("Memo Pad", icon: "memo")', 'AppIcon("HotSync", icon: "hotsync")',
                         'AppIcon("To Do List", icon: "todo")', "SilkscreenArea()"),
        "palm-running": ('FormTitle("Memo 3 of 12")', 'CategoryTrigger("Personal")', 'kind: "multiline"',
                         'Button("Done")', 'Button("Details...")', 'MenuTitle("Record", open: true)',
                         'MenuItem("New Memo", shortcut: "N")', "ScrollBar(", "SilkscreenArea()"),
        "palm-datebook": ('FormTitle("Nov 23, 99")', "PushButtonGroup", "Table(", 'Button("New")',
                          'Button("Details...")', 'Button("Go to")', 'PushButton(icon: "day").selected()',
                          "SilkscreenArea()"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"palm-running": "Memo Pad", "palm-datebook": "Date Book"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "palm" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["palm"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Palm OS 3.5: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="palm", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_silkscreen_ends_every_example(self):  # C2, C5: the screen above the silkscreen
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="palm", device="phone", chrome="none")).html
            root = html[html.index('data-el="PalmScreen"'):]
            self.assertEqual(root.count('data-el="SilkscreenArea"'), 1, pid)
            self.assertGreater(root.index('data-el="SilkscreenArea"'), root.index('data-el="FormTitle"'), pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 1999 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "palm" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat", "mail-client", "calendar", "list-detail"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "palm.md").read_text(encoding="utf-8")
        for pid in ("palm-desktop", "palm-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
