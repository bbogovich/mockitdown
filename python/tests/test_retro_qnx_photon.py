"""The retro pack qnx-photon, R-PACK-053 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites (QNX
Software Systems' press release of 18 February 2003, the QNX Momentics 6.2.1 documentation of phgrafx, pwm, pwmopts
and the Photon architecture, and GUIdebook's screenshots of QNX 6.2.1), never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

DOCS = ROOT / "examples" / "site" / "docs"
#: C3: the Photon widgets the shared examples need, by their Photon Widget Reference names.
WIDGETS = {"PtWindow": "card", "PtMenuBar": "toolbar", "PtMenuButton": "menu", "PtMenu": "menu",
           "PtButton": "button", "PtToggleButton": "checkbox", "PtText": "textfield", "PtList": "list",
           "PtComboBox": "select", "PtScrollbar": "slider", "PtSlider": "slider", "PtProgress": "progress",
           "PtTree": "tree", "PtDivider": "hstack", "PtPanelGroup": "tabs", "PtToolbar": "toolbar",
           "PtLabel": "text", "PtSeparator": "divider", "PtAlert": "dialog", "PtTerminal": "code"}


class QnxPhotonPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-053 TC-1: the Photon microGUI of QNX 6.2.1 (2003), 1024 x 768 in colour."""

    PACK = "qnx-photon"
    #: C3, C5: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "Shelf": "vstack", "ShelfSection": "card", "ShelfItem": "label",
             "Taskbar": "hstack", "LaunchMenu": "menu", "TaskButton": "label", "TaskbarClock": "text",
             "Window": "card", "StatusBar": "hstack", **WIDGETS}
    SAMPLED = ("Desktop", "Shelf", "ShelfSection", "ShelfItem", "Taskbar", "LaunchMenu", "TaskButton",
               "Window", "PtWindow", "PtMenuBar", "PtButton", "PtComboBox", "PtPanelGroup", "PtTree",
               "PtDivider", "PtAlert", "PtTerminal")
    EXAMPLE_NEEDLES = ("Desktop()", "Shelf {", 'ShelfSection("Applications")', 'ShelfSection("Configure")',
                       'ShelfItem("File Manager"', "Taskbar {", "LaunchMenu(", "TaskButton(", "TaskbarClock(",
                       ".focused()")
    NOTICE = "QNX and Photon microGUI are trademarks of BlackBerry Limited."
    #: C3: the greys and the blue title bar measured in GUIdebook's screenshots of QNX 6.2.1.
    LIGHT = {"panel": "#d9d9d9", "frame-dark": "#4b4b4b", "bevel-light": "#ffffff", "field-bg": "#ffffff",
             "title-top": "#6695e9", "title-bottom": "#4776ca", "title-edge": "#2a59ad", "title-fg": "#000065",
             "selection": "#0000a0", "desktop": "#b0b2d9", "term-bg": "#000000", "term-fg": "#9d9d9d"}
    #: C4: the greys turned round, the blue of the title bars and the selection kept.
    DARK = {"panel": "#262626", "frame-dark": "#b4b4b4", "bevel-light": "#000000", "field-bg": "#000000",
            "title-top": "#6695e9", "title-bottom": "#4776ca", "title-edge": "#2a59ad", "title-fg": "#000065",
            "selection": "#0000a0", "desktop": "#b0b2d9"}
    #: C4: greys that keep their value in dark: the terminal was black with grey letters in either.
    # kept in dark: the navy of the blue title bars, the terminal, and the white letters on the kept dark blue and red
    KEPT_GREYS = ("title-fg", "term-bg", "term-fg", "term-prompt", "on-selection", "on-menu-sel", "on-callout")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("qnx-photon")
        cls.css = (SHARED / "packs" / "qnx-photon" / "pack.css").read_text(encoding="utf-8")

    def render(self, src, **options):
        res = render(src, RenderOptions(pack="qnx-photon", device=options.pop("device", "fit"), **options))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "qnx-photon")
        self.assertEqual(self.pack["version"], "QNX 6.2.1")
        for needle in ("QNX 6.2.1", "Photon microGUI", "shelf", "taskbar"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["Photon", "QNX", "PhotonMicroGUI"])
        self.assertEqual(self.pack["name"], "QNX 6.2.1 Photon (2003)")
        self.assertTrue(PackRegistry().get("qnx-photon"))

    def test_import_selects_the_pack(self):  # C1, V1
        for module in ("Photon", "QNX", "PhotonMicroGUI"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="qnx-photon"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-008.C9: 2003, after winxp (2001), before vista (2007)
        from tools.pack_groups import RETRO
        self.assertEqual(RETRO[RETRO.index("winxp") + 1], "qnx-photon")
        self.assertEqual(RETRO[RETRO.index("qnx-photon") + 1], "vista")
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("winxp") + 1], "qnx-photon")
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- QNX 6.2.1 Photon (2003): retro/qnx-photon.md", nav)
        self.assertIn("- QNX 6.2.1 Photon (2003): reference/qnx-photon.md", nav)
        self.assertLess(nav.index("retro/winxp.md"), nav.index("retro/qnx-photon.md"))
        self.assertLess(nav.index("retro/qnx-photon.md"), nav.index("retro/vista.md"))

    def test_device_sizes_and_chrome(self):  # C2: a desktop window as winxp's, the 1024 x 768 screen
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])
        self.assertEqual(self.pack["chrome"]["desktop"], "window")
        self.assertEqual(self.pack["sizes"]["screen"], [1024, 768])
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
        for glyph in ("launch", "filemanager", "voyager", "terminal", "helpviewer", "folder", "document"):
            self.assertIn(glyph, self.pack["glyphs"], glyph)

    def test_no_logo_and_trademarks(self):  # C7, ADR-16: no QNX logo drawn
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        names = list(self.pack["glyphs"]) + list(self.pack["elements"])
        self.assertFalse([n for n in names if re.search(r"[Ll]ogo", n)], names)

    def test_font_is_a_stand_in(self):  # C3 as built: no font of Photon's copied or downloaded
        fonts = " ".join(v for k, v in self.pack["tokens"]["light"].items() if k.startswith("font"))
        for name in ("Helvetica", "Arial", "Courier"):
            self.assertIn(name, fonts)
        self.assertNotIn("@font-face", self.css)

    def test_elements(self):  # C3, C5
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_widget_names_accepted(self):  # C3: Photon's names as element names
        for name in WIDGETS:
            with self.subTest(widget=name):
                sample = self.pack["elements"][name].get("sample", f"{name}()")
                self.assertIn(f'data-el="{name}"', self.render(sample))

    def test_window_frame(self):  # C3: menu button, centred title, minimise and maximise, close apart
        html = self.render('Window("ttyp0: sh") { Text("# uname") }.focused().frame(width: 320, height: 120)')
        self.assertIn('data-state="focused"', html)
        for rule in ('.mkd-card[data-state="focused"] > .mkd-card__header', "--ph-btn-menu", "--ph-btn-min",
                     "--ph-btn-max", "--ph-btn-close", "var(--mkd-title-top)", "var(--mkd-title-bottom)"):
            self.assertIn(rule, self.css, rule)

    def test_shelf_and_taskbar(self):  # C3: the shelf down the right edge, the taskbar along the bottom
        self.assertIn("right edge", self.pack["elements"]["Shelf"]["doc"])
        self.assertIn("bottom", self.pack["elements"]["Taskbar"]["doc"])
        html = self.render(self.pack["elements"]["LaunchMenu"]["sample"])
        self.assertIn('data-open="true"', html)
        self.assertIn(">Launch<", html)

    #: C6, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("qnx-photon-desktop", "qnx-photon-running", "qnx-photon-file-manager")
    NEEDLES = {
        "qnx-photon-desktop": EXAMPLE_NEEDLES,
        "qnx-photon-running": ("LaunchMenu(open: true)", 'MenuItem("Shelf Config...")', "PtTerminal(",
                               "TaskButton(", ".focused()"),
        "qnx-photon-file-manager": ('Window("Photon File Manager', 'PtMenuButton("Bookmarks")', 'PtComboBox("Path:"',
                                    "PtTree", "PtDivider", "Table", "StatusBar"),
    }
    MIMIC_TITLES = {"qnx-photon-file-manager": "File Manager"}

    def test_system_examples(self):  # C6, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "qnx-photon" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("winxp-paint"), ids.index("qnx-photon-desktop"))  # in the group's order
        self.assertLess(ids.index("qnx-photon-file-manager"), ids.index("vista-desktop"))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["qnx-photon"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("QNX 6.2.1: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="qnx-photon", device="screen", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_no_shared_example_is_left_out(self):  # C5: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("qnx-photon", entry.get("omit", []))
                file = entry.get("variants", {}).get("qnx-photon", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="qnx-photon", device=entry.get("device", "desktop"),
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_generated_reference(self):  # C8, V1
        ref = json.loads((SHARED / "reference" / "qnx-photon.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "qnx-photon.md").read_text(encoding="utf-8")
        self.assertIn("QNX 6.2.1", page)

    def test_pack_page(self):  # C1-C4, C7, C8, R-PACK-008.C10
        page = (DOCS / "retro" / "qnx-photon.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        for needle in ("18 February 2003", "1024 × 768", "640 × 480", "no dark mode", "stand-in", "Photon microGUI",
                       "PtButton", "PtComboBox", "pwm", "shelf", "taskbar", "Launch", self.NOTICE):
            self.assertIn(needle, page, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/mainstream-desktop.md#qnx-and-photon", page)
        for note in ("pr621", "phgrafx", "pwm", "photon-arch", "gbg"):
            self.assertRegex(page, rf"\[\^{note}\]:")

    def test_history(self):  # C8, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../retro/qnx-photon.md" in line), "")
        self.assertTrue(row.startswith("| 2003"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("mainstream-desktop.md#qnx-and-photon", row)
        rows = overview.splitlines()
        self.assertIn("../retro/winxp.md", rows[rows.index(row) - 1])
        era = (DOCS / "history" / "mainstream-desktop.md").read_text(encoding="utf-8")
        section = era[era.index("## QNX and Photon"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="qnx-photon"', section)
        self.assertIn("../retro/qnx-photon.md", section)
        for needle in ("microkernel", "real-time", "floppy", "1999"):
            self.assertIn(needle, section, needle)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        self.assertLess(era.index("## Windows XP"), era.index("## QNX and Photon"))
        self.assertLess(era.index("## QNX and Photon"), era.index("## Windows Vista"))


if __name__ == "__main__":
    unittest.main()
