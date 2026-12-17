"""The retro pack beos, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class BeosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-025 TC-1: BeOS R5 (2000), the Tracker and the Deskbar on the blue desktop, in 32-bit colour."""

    PACK = "beos"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Desktop": "canvas", "Deskbar": "vstack", "DeskbarItem": "label", "BeMenu": "menu", "Window": "card",
             "TrackerWindow": "card", "DesktopIcon": "label", "BButton": "button", "BCheckBox": "checkbox",
             "BRadioButton": "radio", "BTextControl": "textfield", "BMenuField": "select", "BSlider": "slider",
             "BStatusBar": "progress", "BAlert": "dialog", "BTabView": "tabs", "BListView": "list",
             "BOutlineListView": "tree", "BScrollBar": "slider", "BColorControl": "hstack", "BBox": "card",
             "Workspaces": "card", "DeskbarTray": "hstack", "DeskbarClock": "text", "TrackerIcon": "label",
             "MenuBar": "toolbar", "MenuTitle": "button"}
    SAMPLED = ("Desktop", "Deskbar", "DeskbarItem", "BeMenu", "Window", "TrackerWindow", "DesktopIcon",  # C9
               "BButton", "BCheckBox", "BRadioButton", "BTextControl", "BMenuField", "BSlider", "BStatusBar",
               "BAlert", "BTabView", "BListView", "BOutlineListView", "BScrollBar", "BColorControl", "BBox",
               "Workspaces", "DeskbarTray", "TrackerIcon", "MenuBar")
    EXAMPLE_NEEDLES = ("Desktop", "Deskbar", "BeMenu()", "DeskbarClock(", 'DeskbarItem("Tracker"',  # C5
                       'TrackerWindow("home"', 'DesktopIcon("Trash", icon: "trash")', ".focused()")
    #: C3: the BeOS R5 default colours, written by hand.
    LIGHT = {"desktop": "#336698", "tab-focus": "#ffcb00", "tab-bg": "#e8e8e8", "panel": "#d8d8d8",
             "selection": "#b8b8b8", "bevel-light": "#ffffff", "mark": "#1b528c", "navigation": "#0000e5",
             "status-bar": "#3296ff", "menu-bg": "#dbdbdb", "menu-sel": "#989898", "be-blue": "#0000b5",
             "be-red": "#e70000"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("beos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "beos")
        self.assertEqual(self.pack["name"], "BeOS R5")
        self.assertIn("BeOS R5", self.pack["framework"])
        self.assertIn("Tracker", self.pack["framework"])
        self.assertIn("Deskbar", self.pack["framework"])
        self.assertEqual(self.pack["version"], "BeOS R5")
        self.assertEqual(self.pack["modules"], ["BeOS", "BeAPI", "InterfaceKit", "Tracker"])
        self.assertTrue(PackRegistry().get("beos"))

    def test_device_sizes_and_chrome(self):  # C2: the 1024 x 768 screen, the window device a yellow tab
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [1024, 768], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [480, 300])
        self.assertEqual(self.pack["chrome"]["window"], "window")

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertIn("Swis721 BT", self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: BeOS R5 had one look
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25: thousands of colours, photographs shown as they are
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "document"), ("folder", "folder"), ("app", "application"), ("archivebox", "volume"),
                          ("internaldrive", "volume"), ("trash", "trash"), ("globe", "netpositive"),
                          ("envelope", "mail"), ("gear", "preferences"), ("info.circle", "alert-info"),
                          ("exclamationmark.triangle", "alert-warning"), ("lightbulb", "alert-idea"),
                          ("xmark.octagon", "alert-stop"), ("person", "people"),
                          ("house", "home"), ("terminal", "terminal"), ("pencil", "styled-edit"),
                          ("chevron.right", "arrow-right"), ("chevron.down", "arrow-down"), ("checkmark", "check"),
                          ("minus", "arrow-left"), ("plus", "arrow-right")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: BeOS had no search field; a magnifier is not drawn
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("beos-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"], "Be, BeOS and the BeOS logo are trademarks of ACCESS Co., Ltd.")
        res = render("BeMenu()", RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="beos:beos-logo"', res.html)

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_window_tab_and_focus(self):  # C4: the tab holds the title; .focused() yellow
        res = render(self.pack["elements"]["Window"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-state="focused"', res.html)
        self.assertIn('class="mkd-card__title">StyledEdit', res.html)

    def test_deskbar(self):  # C5: the Be menu on top, the tray with the clock, the running applications
        res = render(self.pack["elements"]["Deskbar"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        html = res.html
        self.assertLess(html.index('data-el="BeMenu"'), html.index('data-el="DeskbarTray"'))
        self.assertLess(html.index('data-el="DeskbarTray"'), html.index('data-el="DeskbarItem"'))
        self.assertIn('data-el="DeskbarClock"', html)
        self.assertIn('data-icon="beos:tracker"', html)

    def test_be_menu(self):  # C5: the Be menu open: folders leading on, groups separated
        res = render(self.pack["elements"]["BeMenu"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-open="true"', res.html)
        self.assertIn(">About BeOS<", res.html)
        self.assertIn('class="mkd-divider"', res.html)
        self.assertIn('data-kind="submenu"', res.html)
        self.assertIn('data-icon="beos:folder"', res.html)

    def test_tracker_window_list_view(self):  # C7: the columns Name, Size and Modified; the count
        res = render(self.pack["elements"]["TrackerWindow"]["sample"], RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for head in ("Name", "Size", "Modified"):
            self.assertIn(f'<th class="mkd-table__head">{head}</th>', res.html)
        self.assertIn('class="mkd-card__subtitle">', res.html)

    def test_alert_icons(self):  # C7: the info, idea, warning and stop icons at the left
        for severity, icon in (("info", "alert-info"), ("idea", "alert-idea"), ("warning", "alert-warning"),
                               ("stop", "alert-stop")):
            src = f'BAlert("Message", icon: "{icon}", severity: "{severity}", inline: true)'
            res = render(src, RenderOptions(pack="beos", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], src)
            self.assertIn(f'data-icon="beos:{icon}"', res.html)
            self.assertIn(f'data-severity="{severity}"', res.html)

    def test_default_button(self):  # C6: the default button outlined
        res = render('BButton("OK").defaultButton()', RenderOptions(pack="beos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-variant="default"', res.html)

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "beos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop)", "var(--mkd-tab-focus)", "var(--mkd-tab-bg)", "var(--mkd-panel)",
                       "var(--mkd-mark)", "var(--mkd-selection)", '[data-el="Deskbar"]', '[data-el="BeMenu"]',
                       '[data-state="focused"]', '[data-el="TrackerWindow"]', '[data-variant="default"]',
                       '[data-variant="scrollbar"]', ".mkd-checkbox__box", ".mkd-radio__dot", ".mkd-tabs__tab",
                       ".mkd-dialog__icon", '[data-el="BColorControl"]', '[data-el="Workspaces"]',
                       '[data-variant="box"]', '[data-kind="submenu"]'):
            self.assertIn(needle, css)

    def test_retro_group_place(self):  # C1: after win95, then cde and macos9 by year (R-PACK-008.C9, R-PACK-012.C9)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win95") + 1], "beos")
        self.assertEqual(retro[retro.index("beos") + 1], "cde")
        self.assertLess(retro.index("cde"), retro.index("macos9"))

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("beos-desktop", "beos-running", "beos-mediaplayer")
    #: What each example must show.
    NEEDLES = {
        "beos-desktop": ('DesktopIcon("Personal Edition", icon: "volume")', 'DesktopIcon("home", icon: "home")',
                         'DesktopIcon("Trash", icon: "trash")', 'TrackerWindow("home"', 'TrackerWindow("Applications"',
                         'TableColumn("Name")', 'TableColumn("Size")', 'TableColumn("Modified")', "TrackerIcon(",
                         "BeMenu()", "DeskbarClock(", 'DeskbarItem("Tracker", icon: "tracker")'),
        "beos-running": ('Window("BeNews', 'Window("To do', "BeMenu(open: true)", ".submenu()",
                         'DeskbarItem("NetPositive", icon: "netpositive")',
                         'DeskbarItem("StyledEdit", icon: "styled-edit")', ".focused()"),
        "beos-mediaplayer": ('Window("waves.mpg"', 'Window("Pulse"', "BStatusBar(", "BSlider(",
                             'DeskbarItem("MediaPlayer", icon: "mediaplayer")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"beos-running": "NetPositive", "beos-mediaplayer": "MediaPlayer"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "beos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["beos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("BeOS R5: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="beos", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_deskbar_lists_the_running_applications(self):  # C5: Tracker first, after the Be menu and the tray
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            bar = src[src.index("Deskbar {"):]
            self.assertLess(bar.index("BeMenu("), bar.index("DeskbarTray"), pid)
            self.assertLess(bar.index("DeskbarTray"), bar.index('DeskbarItem("Tracker"'), pid)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "beos.md").read_text(encoding="utf-8")
        for pid in ("beos-desktop", "beos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
