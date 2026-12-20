"""The retro pack newton, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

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
    """The pack's stylesheet with the partials it shares with palm and psion (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("newton/pack.css", "_partials/mono-handheld.css"))


class NewtonPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-026 TC-1: Newton OS 2.1 on the MessagePad 2000/2100 (1997), the greyscale 320 x 480 screen."""

    PACK = "newton"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"MessagePad": "canvas", "Notepad": "vstack", "Note": "vstack", "NoteRule": "text", "Ink": "text",
             "ButtonBar": "hstack", "ButtonBarItem": "label", "KeyboardButton": "label", "ButtonBarClock": "text",
             "ExtrasDrawer": "vstack", "AppIcon": "label", "FolderTab": "label", "Slip": "dialog",
             "CloseBox": "button", "Picker": "select", "TextButton": "button", "CheckBox": "checkbox",
             "RadioButton": "radio", "InputLine": "textfield", "Keyboard": "kbd", "StatusBar": "hstack",
             "DateHeader": "text", "NewtonInfo": "dialog"}
    SAMPLED = ("MessagePad", "Notepad", "Note", "NoteRule", "Ink", "ButtonBar", "ButtonBarItem",  # C9
               "ExtrasDrawer", "AppIcon", "FolderTab", "Slip", "CloseBox", "Picker", "TextButton", "CheckBox",
               "RadioButton", "InputLine", "Keyboard", "StatusBar", "DateHeader", "NewtonInfo")
    EXAMPLE_NEEDLES = ("MessagePad", "ExtrasDrawer", 'FolderTab("Unfiled Icons")', "ButtonBar",  # C4, C7
                       'ButtonBarItem("Names", icon: "names")', 'ButtonBarItem("Assist", icon: "assist")',
                       "KeyboardButton()", "ButtonBarClock(", 'AppIcon("Calculator", icon: "calculator")',
                       "StatusBar", "CloseBox()")
    #: C3: the MessagePad's grey-green LCD, and the backlit screen, written by hand.
    LIGHT = {"paper": "#c8ccbe", "ink": "#1a1a1a", "lcd-1": "#a5a89d", "lcd-2": "#82857c", "lcd-3": "#60615c",
             "lcd-4": "#3d3e3b", "case": "#1a1a1a", "bg": "#c8ccbe", "fg": "#1a1a1a"}
    DARK = {"paper": "#1f3a33", "ink": "#d8eee4", "lcd-1": "#445e56", "lcd-2": "#69827a", "lcd-3": "#8ea69d",
            "lcd-4": "#b3cac1", "case": "#1a1a1a", "bg": "#1f3a33", "fg": "#d8eee4"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("newton")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="newton", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "newton")
        self.assertEqual(self.pack["name"], "Apple Newton")
        self.assertIn("Newton OS 2.1", self.pack["framework"])
        self.assertIn("MessagePad 2000", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Newton OS 2.1")
        self.assertEqual(self.pack["modules"], ["Newton", "NewtonOS", "NewtonScript"])
        self.assertTrue(PackRegistry().get("newton"))

    def test_device_sizes_and_chrome(self):  # C2: the 320 x 480 screen, upright; the other forms on their side
        self.assertEqual(self.pack["device"], "phone")
        self.assertEqual(self.pack["sizes"]["phone"], [320, 480])
        for form in ("tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [480, 320], form)
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertIn("Espy Sans", self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_are_the_backlit_screen(self):  # C3
        self.assertEqual({k: self.dark.get(k, "").lower() for k in self.DARK}, self.DARK)

    def test_period(self):  # R-PACK-031.C1, ADR-25: the LCD's greys, its own icons, pictures dithered
        period = self.pack["period"]
        self.assertEqual(period["palette"], {
            "light": ["#1a1a1a", "#3d3e3b", "#60615c", "#82857c", "#a5a89d", "#c8ccbe"],
            "dark": ["#1a1a1a", "#1f3a33", "#445e56", "#69827a", "#8ea69d", "#b3cac1", "#d8eee4"]})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "note"), ("note.text", "note"), ("folder", "filing"), ("person", "names"),
                          ("calendar", "dates"), ("clock", "clock"), ("arrow.uturn.left", "undo"),
                          ("gear", "prefs"), ("envelope", "action"), ("tray", "inbox"), ("paperplane", "outbox"),
                          ("info.circle", "info"), ("questionmark.circle", "help"), ("keyboard", "keyboard"),
                          ("phone", "calls"), ("globe", "time-zones"), ("square.grid.2x2", "extras"),
                          ("number", "calculator"), ("checkmark", "check"), ("chevron.left", "arrow-left"),
                          ("chevron.right", "arrow-right"), ("chevron.up", "arrow-up"),
                          ("chevron.down", "arrow-down")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain input line; Find is the button bar's
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("newton-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"],
                         "Apple, Newton, the Newton logo and MessagePad are trademarks of Apple Inc.")
        html = self.render("NewtonInfo()")
        self.assertIn('data-icon="newton:newton-logo"', html)
        self.assertIn(">Newton OS 2.1<", html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_button_bar(self):  # C4: six buttons, each an icon above its name, then the keyboard and the clock
        html = self.render(self.pack["elements"]["ButtonBar"]["sample"])
        names = re.findall(r'data-el="ButtonBarItem".*?class="mkd-label__title">([^<]*)<', html)
        self.assertEqual(names, ["Names", "Dates", "Extras", "Undo", "Find", "Assist"])
        for icon in ("names", "dates", "extras", "undo", "find", "assist", "keyboard"):
            self.assertIn(f'data-icon="newton:{icon}"', html)
        self.assertLess(html.rindex('data-el="ButtonBarItem"'), html.index('data-el="KeyboardButton"'))
        self.assertLess(html.index('data-el="KeyboardButton"'), html.index('data-el="ButtonBarClock"'))

    def test_notepad(self):  # C5: the folder tab, notes under a dated rule, typed text and ink
        html = self.render(self.pack["elements"]["Notepad"]["sample"])
        self.assertIn('class="mkd-label__title">Unfiled Notes<', html)
        self.assertIn('data-el="NoteRule">11/23<', html)
        self.assertIn('data-el="Ink"', html)
        self.assertLess(html.index('data-el="FolderTab"'), html.index('data-el="Note"'))
        self.assertLess(html.rindex('data-el="Note"'), html.index('data-el="StatusBar"'))

    def test_slip_and_close_box(self):  # C6
        html = self.render(self.pack["elements"]["Slip"]["sample"])
        self.assertIn('data-el="Slip"', html)
        self.assertIn('class="mkd-dialog__title">', html)
        html = self.render("CloseBox()")
        self.assertIn('data-variant="close"', html)

    def test_picker_opens_a_list(self):  # C6: the chosen item checked
        html = self.render(self.pack["elements"]["Picker"]["sample"])
        self.assertIn('class="mkd-select__popup"', html)
        self.assertIn('aria-selected="true"', html)

    def test_keyboard_keys(self):  # C8: the typewriter keyboard's keys
        html = self.render("Keyboard()")
        keys = re.findall(r'<kbd class="mkd-kbd__key">([^<]*)</kbd>', html)
        for key in ("q", "p", "a", "l", "z", "m", "return", "shift", "space", "del"):
            self.assertIn(key, keys)
        self.assertGreaterEqual(len(keys), 40)

    def test_stylesheet_parts(self):  # C3-C7
        css = _stylesheet()
        for needle in ("var(--mkd-paper)", "var(--mkd-ink)", "var(--mkd-case)", '[data-el="ButtonBar"]',
                       '[data-el="ButtonBarItem"]', '[data-el="Notepad"]', '[data-el="NoteRule"]', '[data-el="Ink"]',
                       '[data-el="FolderTab"]', '[data-el="ExtrasDrawer"]', '[data-el="AppIcon"]',
                       '[data-variant="close"]', ".mkd-select__popup", ".mkd-checkbox__box", ".mkd-radio__dot",
                       '[data-el="InputLine"]', ".mkd-kbd__key", '[data-el="StatusBar"]', '[data-el="DateHeader"]'):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after psion and magic-cap (R-PACK-012.C10, R-PACK-056.C1)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        groups = {g["title"]: g["packs"] for g in index["groups"]}
        self.assertEqual(groups["Retro Mobile"][:3], ["psion", "magic-cap", "newton"])
        self.assertNotIn("newton", groups["Mobile"])

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("newton-desktop", "newton-running", "newton-dates")
    #: What each example must show.
    NEEDLES = {
        "newton-desktop": ("ExtrasDrawer", 'FolderTab("Unfiled Icons")', 'AppIcon("Names", icon: "names")',
                           'AppIcon("Dates", icon: "dates")', 'AppIcon("Notepad", icon: "note")',
                           'AppIcon("Prefs", icon: "prefs")', 'Icon("clock")', "CloseBox()", "ButtonBar"),
        "newton-running": ("Notepad", 'FolderTab("Unfiled Notes")', 'NoteRule("11/23")', "Ink(", "Keyboard()",
                           'TextButton("New")', 'Picker("Show"', "ButtonBar"),
        "newton-dates": ("DateHeader(", "Slip(", 'InputLine("Title:"', 'CheckBox("Alarm"', "RadioButton(",
                         'Picker("Repeat"', "ButtonBar"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"newton-running": "Notepad", "newton-dates": "Dates"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "newton" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["newton"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Newton OS 2.1: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="newton", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_button_bar_ends_every_example(self):  # C4: the application above the button bar
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            bar = src[src.index("ButtonBar {"):]
            names = re.findall(r'ButtonBarItem\("([^"]+)"', bar)
            self.assertEqual(names, ["Names", "Dates", "Extras", "Undo", "Find", "Assist"], pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 1997 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "newton" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "newton.md").read_text(encoding="utf-8")
        for pid in ("newton-desktop", "newton-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
