"""The kde-plasma pack's system examples (R-PACK-008 TC-2 step 22, TC-3): KDE Plasma 6 itself. The other modern packs
are in test_modern_packs.py. A modern pack has no period (ADR-25.C2)."""

import json
import re
import unittest

from tests.helpers import ROOT
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class PlasmaSystemTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 step 22 (C10, C42) and TC-3 (C11, C13) for KDE Plasma 6: the desktop with the panel, Kickoff and
    Dolphin, the running applications, Kate and KMail, compared with the Plasma 6.4.5 screenshots of Wikimedia Commons."""

    PACK = "kde-plasma"
    SAMPLED = ("KdeLogo", "PlasmaLogo", "DesktopFile", "FloatingPanel", "KickoffButton", "TaskButton", "SystemTray", "PanelClock",
               "ShowDesktopButton", "KickoffUser", "KickoffSearch", "KickoffCategory", "KickoffItem", "KickoffAction",
               "WindowDecoration", "FolderItem", "FolderSummary", "ToolViewBar", "DocumentPath", "MailFolder", "QuickSearch",
               "MessageRow", "MailSubject", "MailHeaderRow", "MailBody")
    EXAMPLE_NEEDLES = ("PlasmaDesktop {", 'DesktopFile("Trash", icon: "kde.trash")', "BreezeWindow {",
                       'WindowDecoration("Home — Dolphin", icon: "kde.dolphin")', "PlacesPanel {", "FolderView(columns: 3)",
                       'FolderSummary("8 folders")', "Kickoff {", "KickoffSearch()", "FloatingPanel {",
                       "KickoffButton().selected()", "SystemTray {", 'PanelClock("17:30", "23 Nov 2026")', "ShowDesktopButton()")
    #: The pack's own examples in gallery order and what each names.
    EXAMPLES = {"kde-plasma-desktop": "Dolphin", "kde-plasma-running": "Kate", "kde-plasma-kate": "Kate",
                "kde-plasma-kmail": "KMail"}
    #: Kickoff's categories as in the Plasma 6.4.5 screenshot.
    CATEGORIES = ("Favorites", "All Applications", "Development", "Games", "Graphics", "Help", "Internet", "Multimedia",
                  "Office", "System", "Utilities")
    SYSTEM = {"KdeLogo", "PlasmaLogo", "PlasmaDesktop", "DesktopFile", "FloatingPanel", "KickoffButton", "TaskButton",
              "SystemTray", "PanelClock", "ShowDesktopButton", "Kickoff", "KickoffHeader", "KickoffUser", "KickoffSearch",
              "KickoffCategories", "KickoffCategory", "KickoffGrid", "KickoffItem", "KickoffFooter", "KickoffAction",
              "BreezeWindow", "WindowDecoration", "FolderView", "FolderItem", "FolderSummary", "ToolViewBar", "DocumentPath",
              "FavoriteFolders", "FolderListHeader", "MailFolder", "QuickSearch", "MessageRow", "PlainMessageBar",
              "MailSubject", "MailHeaderRow", "MailBody"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("kde-plasma")
        cls.css = (SHARED / "packs" / "_partials" / "plasma-system.css").read_text(encoding="utf-8")

    def _source(self, pid):
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def _fit(self, src):
        res = render(src, RenderOptions(pack="kde-plasma", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_no_period(self):  # C42, ADR-25.C2
        self.assertNotIn("period", self.pack)
        self.assertEqual((self.pack["device"], self.pack["chrome"]["desktop"]), ("desktop", "kde"))

    def test_gallery_entries(self):  # C42, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "kde-plasma" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in entries], list(self.EXAMPLES))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual((entry["packs"], entry["file"]), (["kde-plasma"], entry["id"] + ".mockitdown"))
                self.assertEqual((entry["device"], entry["chrome"]), ("wide", "none"))
                self.assertTrue(entry["title"].startswith("KDE Plasma: "), entry["title"])
                self.assertIn(self.EXAMPLES[entry["id"]], entry["title"])
                src = self._source(entry["id"])
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="kde-plasma", device="wide", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_logos(self):  # C42, C11, ADR-16.D1
        for src, glyph in (("KdeLogo()", "kdeLogo"), ('Image(systemName: "kde.logo")', "kdeLogo"),
                           ("PlasmaLogo()", "plasmaLogo"), ('Image(systemName: "plasma.logo")', "plasmaLogo"),
                           ("KickoffButton()", "plasmaLogo"), ('KickoffButton(icon: "kde.logo")', "kdeLogo")):
            self.assertIn(f'data-icon="kde-plasma:{glyph}"', self._fit(src), src)
        self.assertEqual(self.pack["glyphs"]["plasmaLogo"].count("<circle"), 3)  # three dots and the chevron
        self.assertIn("currentColor", self.pack["glyphs"]["plasmaLogo"])

    def test_every_panel_has_kickoff_with_the_plasma_logo(self):  # C42
        for pid in self.EXAMPLES:
            self.assertEqual(len(re.findall(r"KickoffButton\(\)", self._source(pid))), 1, pid)

    def test_icons_have_names_of_their_own(self):  # C42, ADR-16.D5: app mockups keep the line icons they had
        icons = json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))
        core = set(icons["glyphs"]) | set(icons["aliases"])
        own = {a: g for a, g in self.pack["icons"].items() if g in self.pack["glyphs"]}
        self.assertEqual(set(own.values()), set(self.pack["glyphs"]))
        for alias in own:
            self.assertRegex(alias, r"^(kde\.|plasma\.logo$)")
            self.assertNotIn(alias, core)
        for glyph in self.pack["glyphs"]:
            self.assertNotIn(glyph, core)
        for name in ("kde", "plasma", "folder", "user-home", "user-trash", "org.kde.dolphin", "org.kde.kate", "plasmadiscover",
                     "systemsettings", "document-new", "go-previous", "calendar", "search"):
            self.assertNotIn('data-icon="kde-plasma:', self._fit(f'Image(systemName: "{name}")'), name)

    def test_nothing_is_fetched(self):  # ADR-16.D4: the wallpaper and the icons are drawn in the pack's files
        self.assertIn('--mkd-plasma-wallpaper: url("data:image/svg+xml,%3Csvg', self.css)
        self.assertEqual(set(re.findall(r'url\("([a-z]+:[a-z/+]+)', self.css)), {"data:image/svg+xml"})
        self.assertNotIn("%3Cimage", self.css)
        self.assertNotIn("<image", "".join(self.pack["glyphs"].values()))

    def test_only_new_elements_are_styled(self):  # C42: every selector names one of the system's own parts
        self.assertLessEqual(self.SYSTEM, set(self.pack["elements"]))
        body = re.sub(r"/\*.*?\*/", "", self.css, flags=re.S)
        body = re.sub(r'url\(".*?"\)', "", body)
        for rule in re.findall(r"([^{}]+)\{", body):
            for selector in re.split(r",\s*(?=\.mkd-scope)", rule.strip()):
                if selector != ".mkd-scope":
                    self.assertRegex(selector, r'\[data-el="(%s)"\]|svg\[data-icon\^="kde-plasma:"\]' % "|".join(self.SYSTEM))

    def test_colours_of_the_screenshots(self):  # C42: read from the Plasma 6.4.5 screenshots, light and dark
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual((light["places-sel"], dark["places-sel"]), ("#c2e0f5", "#1b4155"))
        self.assertEqual((light["bg"], dark["bg"]), ("#eff0f1", "#202326"))
        for key in ("plasma-bg", "plasma-head", "plasma-foot", "plasma-line", "plasma-task", "places-sel", "window-line", "wall-a",
                    "wall-b", "wall-c", "wall-shade"):
            self.assertNotEqual(light[key], dark[key], key)

    def test_desktop(self):  # C42: the folders and places of Dolphin and Kickoff's categories in the screenshot's order
        src = self._source("kde-plasma-desktop")
        self.assertEqual(re.findall(r'FolderItem\("([^"]+)"', src),
                         ["Desktop", "Documents", "Downloads", "Music", "Pictures", "Public", "Templates", "Videos"])
        self.assertEqual(re.findall(r'PlacesItem\("([^"]+)"', src),
                         ["Home", "Desktop", "Documents", "Downloads", "Music", "Pictures", "Videos", "Trash", "Network",
                          "Recent Files", "Recent Locations", "Internal Drive"])
        self.assertEqual(tuple(re.findall(r'KickoffCategory\("([^"]+)"', src)), self.CATEGORIES)
        self.assertEqual(re.findall(r'KickoffAction\("([^"]+)"', src),
                         ["Applications", "Places", "Sleep", "Hibernate", "Restart", "Shut Down"])
        self.assertIn(".variant(.inactive)", src)  # Kickoff has the focus
        self.assertNotIn(".variant(.active)", src)

    def test_running_applications(self):  # C42: Dolphin and KMail behind the active Kate
        src = self._source("kde-plasma-running")
        self.assertEqual(src.count("BreezeWindow {"), 3)
        self.assertEqual(src.count(".variant(.inactive)"), 2)
        self.assertLess(src.rindex(".variant(.inactive)"), src.index('— Kate"'))
        self.assertNotIn("Kickoff {", src)
        self.assertEqual(re.findall(r'TaskButton\("([^"]+)", icon: "[^"]+"\)(?:\.variant\(\.(\w+)\))?', src),
                         [("System Settings", ""), ("Discover", ""), ("Dolphin", "running"), ("Kate", "active"), ("KMail", "running")])

    def test_the_apps(self):  # C42, C10: the parts of the reference screenshots
        for pid, needles in {
                "kde-plasma-kate": ('MenuBarItem("LSP Client")', 'ToolButton("Save As…"', "ToolViewBar {", "TabWidget(",
                                    "DocumentPath(", "CodeEditor(", 'ToolButton("Diagnostics"', 'Text("INSERT")'),
                "kde-plasma-kmail": ('MenuBarItem("Folder")', 'ToolButton("Check Mail"', 'ToolButton("Move to Trash"',
                                     "FavoriteFolders(", "FolderListHeader(", "MailFolder(", "QuickSearch(", "MessageRow(",
                                     "PlainMessageBar()", "MailSubject(", 'MailHeaderRow("From:"', "MailBody(")}.items():
            with self.subTest(pattern=pid):
                src = self._source(pid)
                self.assertEqual(src.count("BreezeWindow {"), 1)
                for needle in needles:
                    self.assertIn(needle, src)

    def test_example_site_page_shows_the_system(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "kde-plasma.md").read_text(encoding="utf-8")
        for pid in ("kde-plasma-desktop", "kde-plasma-running"):
            with self.subTest(pattern=pid):
                self.assertIn(self._source(pid).strip(), page)


if __name__ == "__main__":
    unittest.main()
