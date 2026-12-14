"""The retro pack geos, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class GeosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-023 TC-1: GEOS 64 2.0, the deskTop of the Commodore 64."""

    PACK = "geos"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"DeskTop": "canvas", "MenuBar": "toolbar", "MenuTitle": "menu", "MenuItem": "menuitem",
             "Notepad": "card", "NotepadPage": "hstack", "FileIcon": "label", "DriveIcon": "label",
             "PrinterIcon": "label", "WasteBasket": "label", "BorderArea": "hstack", "DialogBox": "dialog",
             "IconButton": "button", "TextField": "textfield", "Clock": "text", "GeoPaintToolbox": "vstack",
             "PatternPalette": "hstack", "AppScreen": "canvas", "DocumentTitle": "card", "DeskAccessory": "card",
             "GeosInfo": "dialog", "Ruler": "divider"}
    SAMPLED = ("DeskTop", "MenuBar", "MenuTitle", "Clock", "Notepad", "NotepadPage", "DriveIcon",  # C9
               "PrinterIcon", "WasteBasket", "BorderArea", "DialogBox", "IconButton", "TextField",
               "GeoPaintToolbox", "PatternPalette", "AppScreen", "DocumentTitle", "DeskAccessory", "GeosInfo")
    EXAMPLE_NEEDLES = ("DeskTop", "MenuBar", 'MenuTitle("geos")', 'MenuTitle("file")', 'MenuTitle("view")',  # C4, C5
                       'MenuTitle("disk")', 'MenuTitle("select")', 'MenuTitle("page")', 'MenuTitle("options")',
                       "Clock(", "Notepad(", "NotepadPage(", "FileIcon(", "DriveIcon(", "BorderArea",
                       "PrinterIcon(", "WasteBasket(")
    #: C3: black on white, the C64 light blue border (the same in both appearances).
    COLOURS = {"#000000", "#ffffff", "#7869c4"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("geos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "geos")
        self.assertEqual(self.pack["name"], "GEOS (Commodore 64)")
        self.assertIn("GEOS 64 2.0", self.pack["framework"])
        self.assertIn("Commodore 64", self.pack["framework"])
        self.assertIn("deskTop", self.pack["framework"])
        self.assertEqual(self.pack["version"], "GEOS 64 2.0")
        self.assertEqual(self.pack["modules"], ["GEOS", "GEOS64", "deskTop"])
        self.assertTrue(PackRegistry().get("geos"))

    def test_device_sizes_and_chrome(self):  # C2: the 320 x 200 screen, each pixel two points square
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 400])
        self.assertEqual(self.pack["chrome"]["desktop"], "none")

    def test_light_tokens(self):  # C3
        expected = {"bg": "#ffffff", "fg": "#000000", "ink": "#000000", "paper": "#ffffff", "desktop": "#000000",
                    "desktop-dither": "#ffffff", "c64-border": "#7869c4", "hilite-bg": "#000000",
                    "hilite-fg": "#ffffff", "menu-bg": "#ffffff"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.light.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.COLOURS)

    def test_dark_tokens_invert_the_screen(self):  # C3: white on black
        expected = {"bg": "#000000", "fg": "#ffffff", "ink": "#ffffff", "paper": "#000000", "desktop": "#ffffff",
                    "desktop-dither": "#000000", "c64-border": "#7869c4", "hilite-bg": "#ffffff",
                    "hilite-fg": "#000000", "menu-bg": "#000000"}
        self.assertEqual({k: self.dark.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.COLOURS)

    def test_period(self):  # R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual({k: set(v) for k, v in period["palette"].items()},
                         {"light": self.COLOURS, "dark": self.COLOURS})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("trash", "wastebasket"), ("doc", "document"), ("archivebox", "disk"),
                          ("printer", "printer"), ("chevron.left", "arrow-left"), ("checkmark", "check")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("commodore-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Commodore, the Commodore logo and Commodore 64 are trademarks of "
                                                  "Commodore Corporation B.V.; GEOS is a trademark of Berkeley "
                                                  "Softworks.")
        res = render("GeosInfo()", RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="geos:commodore-logo"', res.html)
        self.assertIn("GEOS 64 Version 2.0", res.html)
        self.assertIn("Berkeley Softworks", res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_desktop_icons(self):  # C4, C5
        res = render('DriveIcon("GEOS V2.0", kind: "A")', RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-kind="A"', res.html)
        self.assertIn(">GEOS V2.0<", res.html)
        self.assertIn('data-icon="geos:disk"', res.html)
        for call, title, icon in (("PrinterIcon()", "Commodore", "printer"),
                                  ("WasteBasket()", "waste basket", "wastebasket")):
            res = render(call, RenderOptions(pack="geos", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], call)
            self.assertIn(f">{title}<", res.html)
            self.assertIn(f'data-icon="geos:{icon}"', res.html)

    def test_notepad(self):  # C5: the disk's name, the files and bytes, eight icons on a numbered page
        res = render(self.pack["elements"]["Notepad"]["sample"], RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn(">GEOS V2.0<", res.html)
        self.assertIn("K bytes used", res.html)
        self.assertIn('data-el="NotepadPage" data-kind="1"', res.html)
        self.assertEqual(res.html.count('data-el="FileIcon"'), 8)

    def test_dialog_box(self):  # C6
        res = render(self.pack["elements"]["DialogBox"]["sample"], RenderOptions(pack="geos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="DialogBox"', res.html)
        for label in (">YES<", ">NO<"):
            self.assertIn(label, res.html)

    def test_stylesheet_parts(self):  # C2-C7
        css = (SHARED / "packs" / "geos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-c64-border)", "var(--mkd-desktop-dither)", '[data-el="DeskTop"]',
                       '[data-el="Notepad"]', '[data-el="NotepadPage"]', '[data-el="BorderArea"]',
                       '[data-el="DriveIcon"]', '[data-el="PrinterIcon"]', '[data-el="WasteBasket"]',
                       '[data-el="Clock"]', '[data-el="DialogBox"]', '[data-el="GeoPaintToolbox"]',
                       '[data-el="PatternPalette"]', ".mkd-menu__popup", "attr(data-kind)", "dotted"):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after win1, before news (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win1") + 1], "geos")
        self.assertEqual(retro[retro.index("geos") + 1], "news")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("geos-desktop", "geos-running", "geos-paint")
    #: What each example must show.
    NEEDLES = {
        "geos-desktop": ('Notepad("', 'NotepadPage("1")', 'icon: "geowrite"', 'icon: "geopaint"', 'icon: "geos-boot"',
                         ".selected()", "PrinterIcon(", "WasteBasket()", "Clock("),
        "geos-running": ("AppScreen", 'MenuTitle("edit")', 'MenuTitle("font")', 'MenuTitle("style")',
                         "DocumentTitle(", "Ruler()", 'DeskAccessory("Calculator")', "IconButton("),
        "geos-paint": ("AppScreen", "GeoPaintToolbox", 'icon: "tool-pencil"', "PatternPalette",
                       'icon: "pattern-grey"', "DocumentTitle(", "Rectangle()", "Ellipse()"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"geos-running": "geoWrite", "geos-paint": "geoPaint"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "geos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["geos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("GEOS (C64): "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="geos", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_desktop_has_up_to_eight_files_a_page(self):  # C5
        src = (SHARED / "patterns" / "geos-desktop.mockitdown").read_text(encoding="utf-8")
        self.assertEqual(src.count("FileIcon("), 8)

    def test_examples_name_only_period_colours(self):  # R-PACK-031.C1: black and white only on the screen
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
            self.assertLessEqual(colours, {"#000000", "#ffffff"}, pid)
            named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background)\(\.([a-z]+)", src))
            self.assertLessEqual(named, {"black", "white", "ink", "paper"}, pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "geos.md").read_text(encoding="utf-8")
        for pid in ("geos-desktop", "geos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
