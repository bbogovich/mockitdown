"""The retro pack apple2-desktop, R-PACK-052 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites (DeskTop
1.1's About box, Apple's Apple IIgs System Disk User's Guide of 1986, the Apple IIe Technical Reference Manual and
GUIdebook's screenshots of DeskTop 1.1), never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

DOCS = ROOT / "examples" / "site" / "docs"
#: C4: the menu bar after the Apple menu, as the guide's command reference names it.
MENUS = ("File", "View", "Special", "Startup", "Selector")
#: C4: the File menu's commands and their open-apple keys (the guide, "The File menu").
FILE_MENU = (("New Folder", "⌘F"), ("Open", "⌘O"), ("Close", "⌘C"), ("Close All", "⌘B"), ("Select All", "⌘A"),
             ("Copy a File", "⌘Y"), ("Delete a File", "⌘D"), ("Eject", "⌘E"), ("Quit", "⌘Q"))


class AppleIIDeskTopPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-052 TC-1: Apple II DeskTop 1.1 (1986), 560 x 192 in black and white, each row drawn twice."""

    PACK = "apple2-desktop"
    #: C4, C5: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "MenuBar": "toolbar", "AppleMenu": "menu", "Menu": "menu",
             "MenuItem": "menuitem", "MenuSeparator": "divider", "Window": "card", "DiskWindow": "card",
             "DeskAccessory": "card", "InfoBar": "hstack", "ScrollArea": "scroll", "FileList": "table",
             "Dialog": "dialog", "Alert": "dialog", "Button": "button", "DefaultButton": "button",
             "CheckBox": "checkbox", "RadioButton": "radio", "TextField": "textfield", "ListBox": "list",
             "ListItem": "listitem", "ProgressBar": "progress", "Separator": "divider", "CalcKey": "button",
             "HardDisk": "label", "Disk525": "label", "Disk35": "label", "RamDisk": "label", "TrashIcon": "label",
             "Folder": "label", "SystemFile": "label", "BasicFile": "label", "BinaryFile": "label",
             "TextFile": "label", "ApplicationIcon": "label"}
    SAMPLED = ("Desktop", "MenuBar", "AppleMenu", "DiskWindow", "HardDisk", "Disk525", "Disk35",
               "RamDisk", "TrashIcon", "Folder", "SystemFile", "BasicFile", "BinaryFile", "TextFile",
               "ApplicationIcon")
    EXAMPLE_NEEDLES = ("Desktop()", "MenuBar", "AppleMenu()", 'Menu("Startup")', 'Menu("Selector")',
                       'HardDisk("Hdd").selected()', "Disk525(", "RamDisk(", 'DiskWindow("Hdd")', "InfoBar",
                       "FileList(", ".inactive()", "TrashIcon()")
    NOTICE = "Apple, the Apple logo, Apple II, Apple IIe, Apple IIc and ProDOS are trademarks of Apple Inc."
    #: C3: black dots on white, turned round in dark.
    LIGHT = {"ink": "#000000", "paper": "#ffffff", "fg": "#000000", "bg": "#ffffff"}
    DARK = {"ink": "#ffffff", "paper": "#000000", "fg": "#ffffff", "bg": "#000000"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("apple2-desktop")
        # the pack's stylesheet with the partial it shares with gsos (R-PACK-018.C9)
        cls.css = "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                             for path in ("apple2-desktop/pack.css", "_partials/apple2-1bit.css"))

    def render(self, src, **options):
        res = render(src, RenderOptions(pack="apple2-desktop", device=options.pop("device", "fit"), **options))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "apple2-desktop")
        self.assertEqual(self.pack["version"], "Apple II DeskTop 1.1")
        for needle in ("Apple II DeskTop 1.1", "MouseDesk", "Version Soft", "Apple IIe", "Apple IIc", "560 × 192"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["AppleIIDeskTop", "MouseDesk", "A2Desktop"])
        self.assertTrue(PackRegistry().get("apple2-desktop"))

    def test_import_selects_the_pack(self):  # C1, V1
        for module in ("AppleIIDeskTop", "MouseDesk", "A2Desktop"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="apple2-desktop"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-008.C9: 1986, after news
        from tools.pack_groups import RETRO
        self.assertEqual(RETRO[RETRO.index("news") + 1], "apple2-desktop")
        self.assertEqual(RETRO[RETRO.index("apple2-desktop") + 1], "win2")
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("news") + 1], "apple2-desktop")
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- Apple II DeskTop (1986): retro/apple2-desktop.md", nav)
        self.assertIn("- Apple II DeskTop: reference/apple2-desktop.md", nav)

    def test_device_sizes_and_chrome(self):  # C2: 560 x 192, each row drawn twice, in every form
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "screen", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [560, 384], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["light"].get(k, "").lower() for k in self.LIGHT}, self.LIGHT)

    def test_dark_tokens_turn_the_screen_round(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["dark"].get(k, "").lower() for k in self.DARK}, self.DARK)

    def test_black_and_white_only(self):  # C3: no colour where DeskTop showed none
        for mode in ("light", "dark"):
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{3,8}\b", value):
                    self.assertIn(colour.lower(), ("#000000", "#ffffff"), f"{mode} {key}")
        for colour in re.findall(r"#[0-9a-fA-F]{3,8}\b", self.css):
            self.assertIn(colour.lower(), ("#000", "#fff", "#000000", "#ffffff"), colour)

    def test_period(self):  # C5, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(period["palette"], ["#000000", "#ffffff"])
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("folder", "folder"), ("trash", "trash"), ("doc.text", "text"), ("app", "application"),
                          ("externaldrive", "hardDisk"), ("archivebox", "floppy525"), ("number", "calculator")):
            self.assertEqual(period["icons"].get(core), own, core)
        for glyph in ("floppy525", "disk35", "hardDisk", "ramDisk", "folder", "system", "basic", "application",
                      "text", "binary", "trash"):
            self.assertIn(glyph, self.pack["glyphs"], glyph)

    def test_logo_and_trademarks(self):  # C7, ADR-16: the Apple logo as the pack's own one-bit glyph
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("appleLogo", self.pack["glyphs"])
        html = self.render(self.pack["elements"]["AppleMenu"]["sample"])
        self.assertIn('data-el="AppleMenu"', html)

    def test_font_is_a_stand_in(self):  # C4 as built: no font of DeskTop's copied or downloaded
        fonts = " ".join(v for k, v in self.pack["tokens"]["light"].items() if k.startswith("font"))
        self.assertIn("Arial Narrow", fonts)
        self.assertNotIn("@font-face", self.css)

    def test_elements(self):  # C4, C5
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_menu_bar(self):  # C4: the Apple menu, then DeskTop's five menus in order
        html = self.render(self.pack["elements"]["MenuBar"]["sample"])
        self.assertLess(html.index('data-el="AppleMenu"'), html.index(">File<"))
        positions = [html.index(f">{name}<") for name in MENUS]
        self.assertEqual(positions, sorted(positions))

    def test_file_menu_and_copy_dialog(self):  # C4, C6: the open-apple keys, the copy in progress
        src = (SHARED / "patterns" / "apple2-desktop-running.mockitdown").read_text(encoding="utf-8")
        for name, key in FILE_MENU:
            self.assertRegex(src, rf'MenuItem\("{re.escape(name)}( \.\.\.)?", shortcut: "{key}"\)')
        html = self.render(src, device="screen", chrome="none")
        self.assertEqual(html.count('data-open="true"'), 1)
        self.assertIn('data-el="ProgressBar"', html)

    def test_windows(self):  # C4: striped title bar and close box when active, plain when inactive
        html = self.render((SHARED / "patterns" / "apple2-desktop-desktop.mockitdown").read_text(encoding="utf-8"),
                           device="screen", chrome="none")
        self.assertEqual(html.count('data-el="DiskWindow"'), 2)
        self.assertEqual(html.count('data-el="InfoBar"'), 2)
        self.assertIn('data-state="inactive"', html)
        for rule in ('.mkd-card[data-state="inactive"] > .mkd-card__header', "repeating-linear-gradient"):
            self.assertIn(rule, self.css, rule)

    def test_volumes_and_trash(self):  # C4: volumes down the right edge, the Trash at the bottom right
        html = self.render('Desktop() {\n  HardDisk("Hdd")\n  Disk525("System.Disk")\n  Disk35("Work")\n'
                           '  RamDisk("Ram")\n  TrashIcon()\n}', device="screen", chrome="none")
        for el in ("HardDisk", "Disk525", "Disk35", "RamDisk"):
            self.assertRegex(html, rf'data-el="{el}"[^>]*data-kind="volume"|data-kind="volume"[^>]*data-el="{el}"', el)
        self.assertRegex(html, r'data-el="TrashIcon"[^>]*data-kind="trash"|data-kind="trash"[^>]*data-el="TrashIcon"')
        self.assertIn('.mkd-label[data-el="TrashIcon"]:not([data-positioned]) { margin-top: auto; }', self.css)
        self.assertIn("right edge", self.pack["elements"]["Desktop"]["doc"])

    def test_shared_partial(self):  # R-PACK-018.C2, C3, C9: the rules shared with gsos come from one partial
        for pid in ("apple2-desktop", "gsos"):
            css = (SHARED / "packs" / pid / "pack.css").read_text(encoding="utf-8")
            self.assertIn('@import "../_partials/apple2-1bit.css";', css, pid)
        partial = (SHARED / "packs" / "_partials" / "apple2-1bit.css").read_text(encoding="utf-8")
        for rule in ("border-width: 2px 1px", '[data-variant="nda"], [data-variant="da"]', ".mkd-scope .mkd-toast"):
            self.assertIn(rule, partial, rule)
        self.assertNotIn(".mkd-pack-", partial)

    def test_three_columns_fit(self):  # C5 as built: a split of three columns keeps its last column on screen
        self.assertIn('[data-col="sidebar"]:not([style]) { flex-basis: 150px; }', self.css)
        self.assertIn('[data-col="content"]:not([style]) { flex-basis: 200px; }', self.css)

    #: C6, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("apple2-desktop-desktop", "apple2-desktop-running", "apple2-desktop-calculator")
    NEEDLES = {
        "apple2-desktop-desktop": EXAMPLE_NEEDLES,
        "apple2-desktop-running": ('Menu("File", open: true)', "MenuSeparator()", 'Dialog("Copy a File")',
                                   "ProgressBar(", "TrashIcon()"),
        "apple2-desktop-calculator": ('DeskAccessory("Calc")', "CalcKey(", "Grid(columns: 4", "TextField("),
    }
    MIMIC_TITLES = {"apple2-desktop-calculator": "Calculator"}

    def test_system_examples(self):  # C6, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "apple2-desktop" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("news-terminal"), ids.index("apple2-desktop-desktop"))  # in the group's order
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["apple2-desktop"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("Apple II DeskTop: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="apple2-desktop", device="screen", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_no_shared_example_is_left_out(self):  # C5: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("apple2-desktop", entry.get("omit", []))
                file = entry.get("variants", {}).get("apple2-desktop", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="apple2-desktop", device=entry.get("device", "desktop"),
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)
        admin = next(p for p in index if p["id"] == "admin-console")
        self.assertEqual(admin["variants"]["apple2-desktop"], "admin-console-compact.mockitdown")  # a low screen

    def test_generated_reference(self):  # C8, V1
        ref = json.loads((SHARED / "reference" / "apple2-desktop.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "apple2-desktop.md").read_text(encoding="utf-8")
        self.assertIn("Apple II DeskTop", page)

    def test_pack_page(self):  # C2, C3, C4, C8, R-PACK-008.C10
        page = (DOCS / "retro" / "apple2-desktop.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        for needle in ("560 by 192, in black and white", "560 × 384", "no dark mode", "MouseDesk", "Version Soft",
                       "November 26, 1986", "stand-in", self.NOTICE, *MENUS):
            self.assertIn(needle, page, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/personal-computers.md#apple-ii-desktop-and-mousedesk", page)
        for note in ("about", "guide", "iie", "a2d"):
            self.assertRegex(page, rf"\[\^{note}\]:")

    def test_history(self):  # C8, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../retro/apple2-desktop.md" in line), "")
        self.assertTrue(row.startswith("| 1986"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("personal-computers.md#apple-ii-desktop-and-mousedesk", row)
        rows = overview.splitlines()
        self.assertIn("../retro/news.md", rows[rows.index(row) - 1])
        era = (DOCS / "history" / "personal-computers.md").read_text(encoding="utf-8")
        section = era[era.index("## Apple II DeskTop and MouseDesk"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="apple2-desktop"', section)
        self.assertIn("../retro/apple2-desktop.md", section)
        for needle in ("MouseDesk", "Version Soft", "(#geos)", "(#gsos-on-the-apple-iigs)"):
            self.assertIn(needle, section, needle)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        self.assertLess(era.index("## NeWS"), era.index("## Apple II DeskTop and MouseDesk"))
        self.assertLess(era.index("## Apple II DeskTop and MouseDesk"), era.index("## Windows 2"))


if __name__ == "__main__":
    unittest.main()
