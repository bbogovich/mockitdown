"""The retro pack gem, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class GemPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-022 TC-1: the GEM Desktop of the Atari ST (TOS 1.04) in medium resolution."""

    PACK = "gem"
    #: C8: the elements the pack must define.
    ELEMENTS = ("Desktop", "DriveIcon", "TrashIcon", "FolderIcon", "ProgramIcon", "FileIcon", "MenuBar", "MenuTitle",
                "MenuItem", "MenuSeparator", "Window", "InfoLine", "Alert", "Dialog", "ExitButton", "DefaultButton",
                "ItemSelector", "ControlPanel", "Slider", "DesktopInfo")
    SAMPLED = ("Desktop", "DriveIcon", "TrashIcon", "MenuBar", "MenuTitle", "Window", "Alert", "Dialog",  # C9
               "ItemSelector", "ControlPanel", "Slider", "DesktopInfo")
    EXAMPLE_NEEDLES = ("Desktop", "MenuBar", 'MenuTitle("Desk")', 'MenuTitle("File")', 'MenuTitle("View")',  # C4, C5, C9
                       'MenuTitle("Options")', 'DriveIcon("A")', 'DriveIcon("B")', "TrashIcon", "Window(", "InfoLine(",
                       "FolderIcon", "ProgramIcon", "FileIcon", ".inactive()")
    #: C3: the medium-resolution palette (light) and the monochrome high-resolution one (dark).
    LIGHT = {"#ffffff", "#00e000", "#e00000", "#000000"}
    DARK = {"#ffffff", "#000000"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("gem")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "gem")
        self.assertEqual(self.pack["name"], "Atari ST GEM")
        self.assertIn("GEM Desktop", self.pack["framework"])
        self.assertIn("Atari ST", self.pack["framework"])
        self.assertIn("medium resolution", self.pack["framework"])
        self.assertEqual(self.pack["version"], "TOS 1.04")
        self.assertEqual(self.pack["modules"], ["GEM", "AtariST", "TOS", "GEMDesktop"])
        self.assertTrue(PackRegistry().get("gem"))

    def test_device_sizes_and_chrome(self):  # C2: 640 x 200, each pixel 1 x 2 points
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 400])
        self.assertEqual(self.pack["chrome"]["desktop"], "none")

    def test_light_tokens(self):  # C3, C4, C5, C6
        expected = {"desktop": "#00e000", "bg": "#ffffff", "fg": "#000000", "menu-bg": "#ffffff", "menu-fg": "#000000",
                    "hilite-bg": "#000000", "hilite-fg": "#ffffff", "ink": "#000000", "paper": "#ffffff",
                    "danger": "#e00000", "color-red": "#e00000", "color-green": "#00e000"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.light.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.LIGHT)

    def test_dark_tokens_are_monochrome(self):  # C3: black on white windows over a grey dither desktop
        expected = {"bg": "#ffffff", "fg": "#000000", "desktop": "#000000", "desktop-dither": "#ffffff",
                    "menu-bg": "#ffffff", "ink": "#000000", "paper": "#ffffff"}
        self.assertEqual({k: self.dark.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.DARK)

    def test_period(self):  # R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual({k: set(v) for k, v in period["palette"].items()}, {"light": self.LIGHT, "dark": self.DARK})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("trash", "trash"), ("folder", "folder"), ("doc", "document"), ("app", "program"),
                          ("exclamationmark.triangle", "exclamation"), ("questionmark.circle", "question"),
                          ("xmark.circle", "stop"), ("checkmark", "check")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("atari-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Atari, the Atari logo and Atari ST are trademarks of Atari "
                                                  "Interactive, Inc.; GEM is a trademark of Digital Research, Inc.")
        res = render("DesktopInfo()", RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="gem:atari-logo"', res.html)
        self.assertIn("GEM, Graphics Environment Manager", res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        for name in self.ELEMENTS:
            self.assertIn(name, elements, name)
        roles = {"Desktop": "canvas", "DriveIcon": "label", "TrashIcon": "label", "FolderIcon": "label",
                 "ProgramIcon": "label", "FileIcon": "label", "MenuBar": "toolbar", "MenuTitle": "menu",
                 "MenuItem": "menuitem", "Window": "card", "InfoLine": "text", "Alert": "dialog", "Dialog": "dialog",
                 "ExitButton": "button", "DefaultButton": "button", "ItemSelector": "dialog", "ControlPanel": "card",
                 "Slider": "slider", "MenuSeparator": "divider", "DesktopInfo": "dialog"}
        self.assertEqual({k: elements[k]["role"] for k in roles}, roles)
        self.assertEqual(elements["DefaultButton"]["defaults"]["variant"], "default")

    def test_drive_and_trash_icons(self):  # C4
        res = render('DriveIcon("A")', RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-kind="A"', res.html)
        self.assertIn(">FLOPPY DISK<", res.html)
        self.assertIn('data-icon="gem:drive"', res.html)
        res = render("TrashIcon()", RenderOptions(pack="gem", device="fit"))
        self.assertIn(">TRASH<", res.html)
        self.assertIn('data-icon="gem:trash"', res.html)

    def test_info_line_and_alert(self):  # C6, C7
        res = render("InfoLine()", RenderOptions(pack="gem", device="fit"))
        self.assertIn("123456 bytes used in 12 items.", res.html)
        for icon in ("exclamation", "question", "stop"):
            res = render(f'Alert(message: "Delete?", icon: "{icon}", buttons: ["OK", "Cancel"], primary: "OK")',
                         RenderOptions(pack="gem", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], icon)
            self.assertIn(f'data-icon="gem:{icon}"', res.html)
            self.assertIn('data-variant="primary"', res.html)

    def test_alert_shows_its_title_and_its_message(self):  # C7 (#251): the first argument no longer replaces the message
        res = render('Alert("Weather", message: "A storm warning moves the event.", icon: "stop")',
                     RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn(">Weather<", res.html)
        self.assertIn("A storm warning moves the event.", res.html)
        for src in ('Alert("Disk full")', 'Alert(message: "Disk full")'):
            with self.subTest(src=src):
                self.assertIn("Disk full", render(src, RenderOptions(pack="gem", device="fit")).html)

    def test_item_selector(self):  # C7
        sample = self.pack["elements"]["ItemSelector"]["sample"]
        res = render(sample, RenderOptions(pack="gem", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for needle in (">ITEM SELECTOR<", ">Directory:<", ">Selection:<", 'class="mkd-list', ">OK<", ">Cancel<"):
            self.assertIn(needle, res.html)

    def test_stylesheet_parts(self):  # C4, C5, C6, C7
        css = (SHARED / "packs" / "gem" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop)", "var(--mkd-desktop-dither)", '[data-el="Desktop"]', '[data-el="DriveIcon"]',
                       '[data-el="TrashIcon"]', '[data-el="InfoLine"]', '[data-el="ItemSelector"]',
                       '[data-el="ControlPanel"]', '[data-state="inactive"]', ".mkd-menu__popup",
                       'data-variant="primary"', 'data-variant="default"', "attr(data-kind)"):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after mac-classic, before win1 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("mac-classic") + 1], "gem")
        self.assertEqual(retro[retro.index("gem") + 1], "win1")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("gem-desktop", "gem-running", "gem-basic")
    #: What each example must show.
    NEEDLES = {
        "gem-desktop": ('Window("A:\\\\")', 'InfoLine("', 'FolderIcon("AUTO")', 'ProgramIcon("', 'FileIcon("',
                        'DriveIcon("A").selected()', "TrashIcon()"),
        "gem-running": ('MenuTitle("Block")', 'MenuTitle("Style")', 'Window("A:\\\\LETTER.DOC")', "ControlPanel(",
                        "Slider(", ".inactive()"),
        "gem-basic": ("ExitButton(", 'Text("PROCEDURE ', ".monospaced()"),
    }
    #: The application each mimic is in the style of, named in its title.
    MIMIC_TITLES = {"gem-running": "1st Word Plus", "gem-basic": "GFA BASIC"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "gem" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["gem"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("GEM (Atari ST): "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gem", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_period_colours(self):  # R-PACK-031.C1: white, green, red and black only
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
            self.assertLessEqual(colours, self.LIGHT, pid)
            named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background)\(\.([a-z]+)", src))
            self.assertLessEqual(named, {"black", "white", "green", "red"}, pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "gem.md").read_text(encoding="utf-8")
        for pid in ("gem-desktop", "gem-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
