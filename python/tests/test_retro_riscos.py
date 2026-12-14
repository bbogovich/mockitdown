"""The retro pack riscos, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class RiscosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-024 TC-1: the Acorn RISC OS 3.11 desktop in mode 20 (640 x 512, sixteen colours)."""

    PACK = "riscos"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "IconBar": "hstack", "IconBarIcon": "label", "DiscIcon": "label",
             "TaskManagerIcon": "label", "FilerWindow": "card", "FilerIcon": "label", "Window": "card",
             "Menu": "menu", "MenuItem": "menuitem", "SaveBox": "dialog", "Dialogue": "dialog", "ActionButton": "button",
             "DefaultActionButton": "button", "BumpIcon": "button", "OptionIcon": "radio", "CheckIcon": "checkbox",
             "WritableIcon": "textfield", "Slider": "slider", "TaskManager": "card", "ErrorBox": "dialog",
             "Toolbox": "vstack"}
    SAMPLED = ("Desktop", "IconBar", "IconBarIcon", "DiscIcon", "TaskManagerIcon", "FilerWindow", "FilerIcon",  # C9
               "Window", "Menu", "SaveBox", "Dialogue", "ActionButton", "DefaultActionButton", "BumpIcon",
               "OptionIcon", "CheckIcon", "WritableIcon", "Slider", "TaskManager", "ErrorBox", "Toolbox")
    EXAMPLE_NEEDLES = ("Desktop", "IconBar", 'DiscIcon(":0")', 'DiscIcon("HardDisc4"', "TaskManagerIcon()",  # C4, C5
                       "FilerWindow(", "FilerIcon(", ".selected()")
    #: C3, R-PACK-031: the sixteen Wimp colours of the RISC OS 3 desktop palette.
    WIMP = {"#ffffff", "#dddddd", "#bbbbbb", "#999999", "#777777", "#555555", "#333333", "#000000",
            "#004499", "#eeee00", "#00cc00", "#dd0000", "#eeeebb", "#558800", "#ffbb00", "#00bbff"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("riscos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "riscos")
        self.assertEqual(self.pack["name"], "RISC OS 3")
        self.assertIn("RISC OS 3.11", self.pack["framework"])
        self.assertIn("Acorn", self.pack["framework"])
        self.assertEqual(self.pack["version"], "RISC OS 3.11")
        self.assertEqual(self.pack["modules"], ["RISCOS", "Acorn", "Archimedes", "Wimp"])
        self.assertTrue(PackRegistry().get("riscos"))

    def test_device_sizes_and_chrome(self):  # C2: mode 20, 640 x 512 pixels, one point each
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [640, 512], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [480, 300])
        self.assertEqual(self.pack["chrome"]["window"], "window")

    def test_light_tokens(self):  # C3: the Wimp colours of the desktop's parts
        expected = {"desktop": "#777777", "workarea": "#dddddd", "title-focus": "#eeeebb", "title-bg": "#bbbbbb",
                    "furniture": "#bbbbbb", "well": "#999999", "slider": "#dddddd", "iconbar": "#dddddd",
                    "ink": "#000000", "paper": "#ffffff", "menu-bg": "#ffffff", "menu-title-bg": "#bbbbbb",
                    "hilite-bg": "#000000", "hilite-fg": "#ffffff", "caret": "#dd0000", "option-on": "#00cc00",
                    "check-on": "#004499", "bump": "#00bbff"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        colours = {v.lower() for v in self.light.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, self.WIMP)

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: RISC OS 3 had one look
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.WIMP)
        self.assertEqual(len(period["palette"]), 16)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("doc", "file-text"), ("folder", "directory"), ("app", "application"),
                          ("archivebox", "harddisc"), ("printer", "printer"), ("pencil", "edit"), ("gear", "configure"),
                          ("info.circle", "help"), ("chevron.right", "arrow-right"), ("checkmark", "tick"),
                          ("minus", "arrow-left"), ("plus", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("acorn-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Acorn, the Acorn logo and Archimedes are trademarks of Acorn "
                                                  "Computers Ltd; RISC OS is a trademark of RISC OS Developments Ltd.")
        res = render("TaskManagerIcon()", RenderOptions(pack="riscos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="riscos:acorn-logo"', res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_icon_bar_icons(self):  # C4: discs at the left (kind device), applications at the right
        for call, title, icon in (('DiscIcon(":0")', ":0", "floppy"),
                                  ('DiscIcon("HardDisc4", icon: "harddisc")', "HardDisc4", "harddisc")):
            res = render(call, RenderOptions(pack="riscos", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], call)
            self.assertIn('data-kind="device"', res.html)
            self.assertIn(f">{title}<", res.html)
            self.assertIn(f'data-icon="riscos:{icon}"', res.html)
        res = render('IconBarIcon(icon: "edit")', RenderOptions(pack="riscos", device="fit"))
        self.assertNotIn('data-kind="device"', res.html)
        self.assertIn('data-icon="riscos:edit"', res.html)

    def test_save_box(self):  # C7: a file icon to drag, the name to write and OK
        res = render(self.pack["elements"]["SaveBox"]["sample"], RenderOptions(pack="riscos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="SaveBox"', res.html)
        self.assertIn(">Save as:<", res.html)
        self.assertIn('data-icon="riscos:file-text"', res.html)
        self.assertIn(">OK<", res.html)

    def test_menu(self):  # C6: a title bar, a separator, the arrow of a submenu and the tick
        res = render(self.pack["elements"]["Menu"]["sample"], RenderOptions(pack="riscos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-open="true"', res.html)
        self.assertIn('class="mkd-divider"', res.html)
        self.assertIn('data-icon="riscos:arrow-right"', res.html)
        self.assertIn('data-icon="riscos:tick"', res.html)
        self.assertIn('data-kind="submenu"', res.html)

    def test_stylesheet_parts(self):  # C2-C7
        css = (SHARED / "packs" / "riscos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop)", "var(--mkd-title-focus)", "var(--mkd-well)", "var(--mkd-caret)",
                       '[data-el="IconBar"]', '[data-kind="device"]', '[data-el="FilerWindow"]',
                       '[data-state="focused"]', '[data-kind="submenu"]', ".mkd-menu__popup", ".mkd-radio__dot",
                       ".mkd-checkbox__box", '[data-variant="save"]', '[data-variant="default"]',
                       '[data-variant="bump"]', '[data-el="TaskManager"]'):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after nextstep, before win31 (R-PACK-008.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("nextstep") + 1], "riscos")
        self.assertEqual(retro[retro.index("riscos") + 1], "win31")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("riscos-desktop", "riscos-running", "riscos-draw")
    #: What each example must show.
    NEEDLES = {
        "riscos-desktop": ('FilerWindow("ADFS::HardDisc4.$")', 'FilerWindow("Resources:$.Apps")',
                           'FilerIcon("!Draw", icon: "draw")', 'FilerIcon("!Edit", icon: "edit")', ".selected()",
                           'DiscIcon(":0")', 'DiscIcon("HardDisc4", icon: "harddisc")', 'DiscIcon("Apps", icon: "apps")',
                           'IconBarIcon(icon: "palette")', "TaskManagerIcon()"),
        "riscos-running": ('Window("ADFS::HardDisc4.$.Letter', '.variant("document")', ".focused()",
                           'Menu("Edit", open: true)', ".submenu()", ".highlighted()", "TaskManager(",
                           'IconBarIcon(icon: "edit")', "TaskManagerIcon()"),
        "riscos-draw": ('Window("ADFS::HardDisc4.$.Plan', "Toolbox", 'icon: "tool-rect"', "Rectangle()", "Ellipse()",
                        "SaveBox(", 'IconBarIcon(icon: "draw")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"riscos-running": "Edit", "riscos-draw": "Draw"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "riscos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["riscos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("RISC OS 3: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="riscos", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_icon_bar_ends_with_the_task_manager(self):  # C4: the Acorn icon last
        for pid in ("riscos-desktop", "riscos-running", "riscos-draw"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            bar = src[src.index("IconBar {"):]
            self.assertLess(bar.index("DiscIcon("), bar.index("IconBarIcon("), pid)
            self.assertGreater(bar.index("TaskManagerIcon()"), max(bar.rfind("IconBarIcon("), bar.rfind("DiscIcon(")),
                               pid)

    def test_examples_name_only_period_colours(self):  # R-PACK-031.C1: the sixteen Wimp colours
        names = {"black", "white", "gray", "red", "green", "blue", "yellow", "orange", "cyan", "ink", "paper"}
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
            self.assertLessEqual(colours, self.WIMP, pid)
            named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background)\(\.([a-z]+)", src))
            self.assertLessEqual(named, names, pid)
        for name in ("red", "green", "blue", "yellow", "orange", "cyan", "gray"):
            self.assertIn(self.light[f"color-{name}"].lower(), self.WIMP, name)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "riscos.md").read_text(encoding="utf-8")
        for pid in ("riscos-desktop", "riscos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
