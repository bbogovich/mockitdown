"""The retro pack os2, R-PACK-054 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites (IBM's
press release of 25 September 1996 announcing OS/2 Warp 4, IBM's Warp 4 interface page and GUIdebook's screenshots of
OS/2 Warp 4), never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

DOCS = ROOT / "examples" / "site" / "docs"
#: C3: Presentation Manager's controls under their own names.
CONTROLS = {"PushButton": "button", "CheckBox": "checkbox", "RadioButton": "radio", "EntryField": "textfield",
            "ListBox": "list", "ComboBox": "select", "SpinButton": "stepper", "Slider": "slider",
            "ScrollBar": "slider", "ValueSet": "swatches", "StaticText": "text", "GroupBox": "card",
            "MenuBar": "toolbar", "Pulldown": "menu", "MessageBox": "dialog"}


class Os2PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-054 TC-1: OS/2 Warp 4 (1996) and its Workplace Shell, 640 x 480 in colour."""

    PACK = "os2"
    #: C3, C5: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "DesktopObject": "label", "WarpCenter": "hstack", "WarpButton": "menu",
             "WindowList": "menu", "WarpCenterButton": "button", "DriveMonitor": "labeled",
             "WarpCenterClock": "text", "Window": "card", "Folder": "card", "IconView": "grid",
             "FolderObject": "label", "TreeView": "tree", "DetailsView": "table", "Notebook": "tabs",
             "NotebookPage": "card", "OS2Window": "code", **CONTROLS}
    SAMPLED = ("Desktop", "DesktopObject", "WarpCenter", "WarpButton", "WindowList", "DriveMonitor", "Window",
               "Folder", "TreeView", "Notebook", "NotebookPage", "PushButton", "ComboBox", "SpinButton",
               "ValueSet", "MessageBox", "OS2Window")
    EXAMPLE_NEEDLES = ("Desktop()", "WarpCenter {", "WarpButton()", "WindowList()", "WarpCenterClock()",
                       "DriveMonitor(", 'DesktopObject("OS/2 System"', 'DesktopObject("Shredder"',
                       'Folder("OS/2 System - Icon View")', "IconView {", ".focused()")
    NOTICE = "OS/2, OS/2 Warp and Workplace Shell are trademarks of International Business Machines Corporation."
    #: C3: the greys, the blues and the notebook's tabs measured in GUIdebook's screenshots of Warp 4.
    LIGHT = {"bg": "#cfcfcf", "frame-dark": "#828282", "bevel-light": "#ffffff", "field-bg": "#ffffff",
             "frame-outer": "#000000", "title": "#2800aa", "title-fg": "#ffffff", "selection": "#0000aa",
             "list-selection": "#828282", "static-text": "#0000aa", "desktop": "#0000aa",
             "desktop-light": "#0000ff", "desktop-dark": "#000055", "term-bg": "#000000", "term-fg": "#cfcfcf",
             "tab-1": "#55dbff", "tab-2": "#82dbaa", "tab-3": "#8292ff", "tab-arrow": "#0000ff"}
    #: C4: the greys turned round, the blue title bar, the desktop and the selection kept.
    DARK = {"bg": "#303030", "frame-dark": "#7d7d7d", "bevel-light": "#000000", "field-bg": "#000000",
            "frame-outer": "#ffffff", "title": "#2800aa", "title-fg": "#ffffff", "selection": "#0000aa",
            "list-selection": "#7d7d7d", "desktop": "#0000aa", "term-bg": "#000000", "term-fg": "#cfcfcf"}
    # kept in dark: the white letters on the kept blues and red, the command prompt, the desktop's name labels
    KEPT_GREYS = ("title-fg", "title-off-fg", "term-bg", "term-fg", "term-prompt", "term-head-fg", "on-selection",
                  "on-menu-sel", "on-callout", "on-list-selection", "icon-label-fg")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("os2")
        cls.css = (SHARED / "packs" / "os2" / "pack.css").read_text(encoding="utf-8")

    def render(self, src, **options):
        res = render(src, RenderOptions(pack="os2", device=options.pop("device", "fit"), **options))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "os2")
        self.assertEqual(self.pack["version"], "OS/2 Warp 4")
        for needle in ("OS/2 Warp 4", "Workplace Shell", "WarpCenter", "Presentation Manager"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["OS2", "WorkplaceShell", "PresentationManager"])
        self.assertEqual(self.pack["name"], "OS/2 Warp 4 (1996)")
        self.assertTrue(PackRegistry().get("os2"))

    def test_import_selects_the_pack(self):  # C1, V1
        for module in ("OS2", "WorkplaceShell", "PresentationManager"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="os2"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-008.C9: 1996, after globalview (January 1996), before openstep
        from tools.pack_groups import RETRO
        self.assertEqual(RETRO[RETRO.index("globalview") + 1], "os2")
        self.assertEqual(RETRO[RETRO.index("os2") + 1], "openstep")
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("globalview") + 1], "os2")
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- OS/2 Warp 4 (1996): retro/os2.md", nav)
        self.assertIn("- OS/2 Warp 4 (1996): reference/os2.md", nav)
        self.assertLess(nav.index("retro/cde.md"), nav.index("retro/os2.md"))
        self.assertLess(nav.index("retro/os2.md"), nav.index("retro/openstep.md"))

    def test_device_sizes_and_chrome(self):  # C2: the 800 x 600 desktop window, the 640 x 480 screen
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])
        self.assertEqual(self.pack["chrome"]["desktop"], "window")
        self.assertEqual(self.pack["sizes"]["screen"], [640, 480])
        self.assertEqual(self.pack["chrome"]["screen"], "none")

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["light"].get(k, "").lower() for k in self.LIGHT}, self.LIGHT)

    def test_dark_tokens_turn_the_greys_round(self):  # C4
        self.assertEqual({k: self.pack["tokens"]["dark"].get(k, "").lower() for k in self.DARK}, self.DARK)
        for key, value in self.pack["tokens"]["light"].items():
            m = re.fullmatch(r"#([0-9a-f]{2})\1\1", value.lower())
            if not m or key in self.KEPT_GREYS or key.startswith("map-"):  # the map has dark colours of its own
                continue
            turned = "#" + f"{255 - int(m.group(1), 16):02x}" * 3
            with self.subTest(token=key):
                self.assertEqual(self.pack["tokens"]["dark"][key].lower(), turned)

    def test_period(self):  # C5, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        for core in ("folder", "doc", "terminal", "globe", "gear", "trash", "questionmark.circle"):
            self.assertIn(period["icons"].get(core), self.pack["glyphs"], core)
        for glyph in ("os2system", "shredder", "drive", "folder", "windowlist", "shutdown", "os2window"):
            self.assertIn(glyph, self.pack["glyphs"], glyph)

    def test_no_logo_and_trademarks(self):  # C7, ADR-16: no IBM or OS/2 logo drawn
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        names = list(self.pack["glyphs"]) + list(self.pack["elements"])
        self.assertFalse([n for n in names if re.search(r"[Ll]ogo", n)], names)

    def test_font_is_a_stand_in(self):  # C3 as built: no font of Warp 4's copied or downloaded
        fonts = " ".join(v for k, v in self.pack["tokens"]["light"].items() if k.startswith("font"))
        for name in ("Helvetica", "Arial", "Courier"):
            self.assertIn(name, fonts)
        self.assertNotIn("@font-face", self.css)

    def test_elements(self):  # C3, C5
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_control_names_accepted(self):  # C3: Presentation Manager's names as element names
        for name in CONTROLS:
            with self.subTest(control=name):
                sample = self.pack["elements"][name].get("sample", f'{name}("Item")')
                self.assertIn(f'data-el="{name}"', self.render(sample))

    def test_window_frame(self):  # C3: the system-menu icon at the left, three buttons at the right
        html = self.render('Window("OS/2 Window") { OS2Window("[C:\\\\]") }.focused().frame(width: 320, height: 120)')
        self.assertIn('data-state="focused"', html)
        for rule in ('.mkd-card[data-state="focused"] > .mkd-card__header .mkd-card__titles', "var(--mkd-title)",
                     "var(--mkd-title-off)"):
            self.assertIn(rule, self.css, rule)

    def test_warpcenter_and_notebook(self):  # C3: the WarpCenter along the top, the notebook's coloured tabs
        self.assertIn("along the top", self.pack["elements"]["WarpCenter"]["doc"])
        html = self.render(self.pack["elements"]["WindowList"]["sample"])
        self.assertIn('data-open="true"', html)
        self.assertIn("OS/2 Window", html)
        html = self.render(self.pack["elements"]["Notebook"]["sample"])
        self.assertIn('data-el="NotebookPage"', html)
        self.assertIn("Page 1 of 2", html)
        for n in range(1, 8):
            self.assertIn(f"var(--mkd-tab-{n})", self.css, n)

    #: C6, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("os2-desktop", "os2-running", "os2-drives")
    NEEDLES = {
        "os2-desktop": EXAMPLE_NEEDLES,
        "os2-running": ('Window("OS/2 Window")', "OS2Window(", 'Window("Mouse - Properties")', "Notebook {",
                        "NotebookPage(", "WindowList(open: true)", ".highlighted()", ".focused()"),
        "os2-drives": ("TreeView", "DetailsView", "MessageBox(", "Retry"),
    }
    MIMIC_TITLES = {"os2-drives": "drive C"}

    def test_system_examples(self):  # C6, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "os2" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("globalview-mail"), ids.index("os2-desktop"))  # in the group's order
        self.assertLess(ids.index("os2-drives"), ids.index("aqua-desktop"))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["os2"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("OS/2 Warp 4: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="os2", device="screen", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_no_shared_example_is_left_out(self):  # C5: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("os2", entry.get("omit", []))
                file = entry.get("variants", {}).get("os2", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="os2", device=entry.get("device", "desktop"),
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_generated_reference(self):  # C8, V1
        ref = json.loads((SHARED / "reference" / "os2.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "os2.md").read_text(encoding="utf-8")
        self.assertIn("OS/2 Warp 4", page)

    def test_pack_page(self):  # C1-C4, C7, C8, R-PACK-008.C10
        page = (DOCS / "retro" / "os2.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        flat = " ".join(page.split())
        for needle in ("25 September 1996", "800 × 600", "640 × 480", "no dark mode", "stand-in", "Workplace Shell",
                       "WarpCenter", "PushButton", "EntryField", "Notebook", "Presentation Manager", self.NOTICE):
            self.assertIn(needle, flat, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/mainstream-desktop.md#os2-and-the-workplace-shell", page)
        for note in ("warp4", "byte96", "gui", "gbg", "os2-tm"):
            self.assertRegex(page, rf"\[\^{note}\]:")

    def test_history(self):  # C8, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../retro/os2.md" in line), "")
        self.assertTrue(row.startswith("| 1996"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("mainstream-desktop.md#os2-and-the-workplace-shell", row)
        rows = overview.splitlines()
        self.assertIn("../retro/globalview.md", rows[rows.index(row) - 1])
        era = (DOCS / "history" / "mainstream-desktop.md").read_text(encoding="utf-8")
        section = era[era.index("## OS/2 and the Workplace Shell"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="os2"', section)
        self.assertIn("../retro/os2.md", section)
        for needle in ("Microsoft", "Presentation Manager", "Workplace Shell", "2.0", "Windows 95", "1987", "1996"):
            self.assertIn(needle, section, needle)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        self.assertLess(era.index("## CDE and Motif"), era.index("## OS/2 and the Workplace Shell"))
        self.assertLess(era.index("## OS/2 and the Workplace Shell"), era.index("## OPENSTEP and the purchase of NeXT"))


if __name__ == "__main__":
    unittest.main()
