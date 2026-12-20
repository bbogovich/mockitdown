"""The retro pack irix, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class IrixPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-033 TC-1 step 1: SGI IRIX 6.5 with the IRIX Interactive Desktop (the Indigo Magic look), compared with
    the GUI Gallery's IRIX 6.5 screenshots (SRC-26#refs)."""

    PACK = "irix"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"IrixDesktop": "canvas", "Toolchest": "card", "ToolchestMenu": "menu", "Window": "card",
             "MinimizedIcon": "label", "HomeIcon": "label", "FolderIcon": "label", "FileIcon": "label",
             "CdromIcon": "label", "DumpsterIcon": "label", "CameraIcon": "label", "MicIcon": "label",
             "DirectoryView": "card", "ContentViewer": "vstack", "DesktopOverview": "card", "Thumbwheel": "slider",
             "OptionMenu": "select", "WinTerm": "card", "JotWindow": "card", "SystemManager": "card",
             "AboutIrix": "card", "Alert": "dialog"}
    #: C9: every own element declares a sample showing its job.
    SAMPLED = tuple(ROLES) + ("SgiLogo", "IconView", "Desk", "DeskWindow", "MenuBar", "MenuTitle")
    EXAMPLE_NEEDLES = ("IrixDesktop {", "Toolchest {", 'ToolchestMenu("Desktop")', 'ToolchestMenu("Selected")',
                       'ToolchestMenu("Find")', 'ToolchestMenu("System")', 'ToolchestMenu("Help")', 'HomeIcon("guest")',
                       "CdromIcon()", "DumpsterIcon()", "CameraIcon()", "MicIcon()",
                       'DirectoryView("/usr/people/guest"', "Thumbwheel(", "IconView {", "ContentViewer {")
    #: C3: the IRIX 6.5 default scheme, read from the reference screenshots by hand.
    LIGHT = {"desktop": "#4c719e", "bg": "#c1c1c1", "bevel-light": "#e8e8e8", "bevel-dark": "#707070",
             "title-bg": "#a59f80", "title-fg": "#000000", "title-inactive-bg": "#808080",
             "title-inactive-fg": "#000000", "menu-bg": "#c1c1c1", "menu-fg": "#000000", "hilite-bg": "#c1c1c1",
             "hilite-fg": "#000000", "field-bg": "#c1c1c1", "select-bg": "#e8e8e8", "icon-label-fg": "#ffffff",
             "icon-label-file": "#ffffbf", "path-bg": "#b98e8e", "view-bg": "#729c9c", "viewer-bg": "#5f5f5f",
             "button-bg": "#aaaaaa", "radio-on": "#0000ff", "check-mark": "#dd0000"}
    NOTICE = ("Silicon Graphics, SGI, IRIX and the SGI cube logo are trademarks of Hewlett Packard Enterprise "
              "Development LP.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("irix")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]
        cls.css = (SHARED / "packs" / "irix" / "pack.css").read_text(encoding="utf-8")

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "irix")
        self.assertIn("IRIX 6.5", self.pack["framework"])
        self.assertIn("Indigo Magic", self.pack["framework"])
        self.assertEqual(self.pack["version"], "IRIX 6.5")
        self.assertEqual(self.pack["modules"], ["IRIX", "IndigoMagic", "SGIMotif", "SGI"])  # Motif is cde's
        self.assertTrue(PackRegistry().get("irix"))

    def test_device_sizes_and_chrome(self):  # C2: the 1280 x 1024 screen; a window device drawn as a 4Dwm window
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [1280, 1024], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [640, 480])
        self.assertEqual(self.pack["chrome"]["window"], "window")
        # the bezel is an outline, outside the screen (R-DEV-001.C4)
        self.assertIn('.mkd-frame[data-chrome="none"] { border: 0; outline: 12px solid var(--mkd-bezel); }', self.css)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].startswith("Helvetica"), self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: the desktop had no dark appearance
        self.assertEqual(self.dark, self.light)
        self.assertEqual(self.dark["desktop"], "#4c719e")
        self.assertNotIn("data-appearance", self.css)

    def test_elements_and_modifiers(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)
        self.assertEqual(self.pack["modifiers"]["inactive"], {"attr": "variant", "value": "inactive"})
        self.assertEqual(self.pack["modifiers"]["iconSize"], {"attr": "size"})

    def test_toolchest(self):  # C5: the titles, each opening a submenu at its right
        res = render(self.pack["elements"]["Toolchest"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('class="mkd-card__title">Toolchest<', res.html)
        titles = re.findall(r'data-el="ToolchestMenu".*?<span class="mkd-button__label">([^<]+)<', res.html)
        self.assertEqual(titles, ["Desktop", "Selected", "Find", "System", "Help"])
        self.assertIn('.mkd-card[data-el="Toolchest"] .mkd-menu[data-el="ToolchestMenu"][data-open="true"] > '
                      '.mkd-menu__popup { position: absolute; left: 100%; }', self.css)
        self.assertIn('.mkd-card[data-el="Toolchest"]:not([data-positioned]) { position: absolute; left: 10px; '
                      'top: 10px;', self.css)

    def test_window_and_inactive(self):  # C4: the active title bar khaki, an inactive one grey
        res = render('VStack { Window("a") { Text("x") }; Window("b") { Text("y") }.inactive() }',
                     RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertEqual(res.html.count('data-el="Window"'), 2)
        self.assertEqual(res.html.count('data-variant="inactive"'), 1)
        for needle in ("--irix-f: var(--mkd-title-bg)", "--irix-f: var(--mkd-title-inactive-bg)", "--irix-wm-menu",
                       "--irix-wm-min", "--irix-wm-max", "calc(100% - 24px)"):
            self.assertIn(needle, self.css)

    def test_desktop_icons_are_vector_and_scale(self):  # C5: scalable vector shapes at the size .iconSize gives
        for name, icon in (("HomeIcon", "home"), ("CdromIcon", "cdrom"), ("DumpsterIcon", "dumpster"),
                           ("CameraIcon", "camera"), ("MicIcon", "mic"), ("FolderIcon", "folder"), ("FileIcon", "file")):
            res = render(f'{name}("x").iconSize(96)', RenderOptions(pack="irix", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], name)
            self.assertIn(f'data-icon="irix:{icon}"', res.html, name)
            self.assertIn('data-size="96"', res.html, name)
            self.assertIn("<svg", res.html, name)
        self.assertIn('.mkd-label[data-size="96"] { --irix-icon: 96px; }', self.css)
        # the defaults name the desktop's own icons
        res = render("CdromIcon()", RenderOptions(pack="irix", device="fit"))
        self.assertIn(">CDROM<", res.html)
        res = render("DumpsterIcon()", RenderOptions(pack="irix", device="fit"))
        self.assertIn(">dumpster<", res.html)

    def test_directory_view(self):  # C7: path field, roller at the left, icons, Content Viewer
        res = render(self.pack["elements"]["DirectoryView"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="Thumbwheel" data-variant="thumbwheel" data-orientation="vertical"', res.html)
        self.assertIn('data-el="IconView"', res.html)
        self.assertIn("/usr/people/guest</span>", res.html)
        for needle in ('[data-el="DirectoryView"] > .mkd-card__body { display: grid; grid-template-columns: 30px',
                       'var(--mkd-path-bg)', 'var(--mkd-view-bg)', 'var(--mkd-viewer-bg)', '[data-el="ContentViewer"]'):
            self.assertIn(needle, self.css)

    def test_desktop_overview(self):  # C7: the desks, the current one highlighted
        res = render(self.pack["elements"]["DesktopOverview"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertEqual(res.html.count('data-el="Desk"'), 2)
        self.assertEqual(res.html.count('data-el="DeskWindow"'), 3)
        self.assertIn('[data-el="Desk"][data-selected="true"] { outline: 2px solid var(--mkd-desk-current);', self.css)

    def test_motif_controls(self):  # C6
        for needle in ('[data-variant="thumbwheel"]', "repeating-linear-gradient(90deg", ".mkd-radio__dot", "rotate: 45deg",
                       "var(--irix-check)", ".mkd-select .mkd-field__control::after", "var(--irix-sunken-2)",
                       '[data-variant="scrollbar"]'):
            self.assertIn(needle, self.css)
        res = render(self.pack["elements"]["Thumbwheel"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertIn('class="mkd-slider__value">64<', res.html)

    def test_period(self):  # C10, R-PACK-031.C1: thousands of colours, photographs shown as they are
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "file"), ("doc.text", "file"), ("folder", "folder"), ("house", "home"),
                          ("trash", "dumpster"), ("opticaldisc", "cdrom"), ("camera", "camera"), ("mic", "mic"),
                          ("terminal", "winterm"), ("pencil", "jot"), ("gear", "sysmgr"), ("app", "executable"),
                          ("printer", "printer"), ("envelope", "mail"), ("info.circle", "info"),
                          ("exclamationmark.triangle", "warning"), ("xmark.circle", "error"),
                          ("questionmark.circle", "help"), ("checkmark", "check"), ("chevron.down", "arrowDown"),
                          ("photo", "image"), ("film", "movie")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # R-PACK-031.C5: IRIX had no search field with a magnifier
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # C11, R-PACK-008.C11, ADR-16.D1/D4: the cube, drawn here, never fetched
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("sgiLogo", self.pack["glyphs"])
        self.assertIn('--mkd-sgi-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-sgi-logo)", self.css)
        self.assertNotRegex(self.css, r"url\([\"']?https?:")
        self.assertIn('[data-el="AboutIrix"] > .mkd-card__body::before', self.css)
        res = render(self.pack["elements"]["ToolchestMenu"]["sample"], RenderOptions(pack="irix", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('>System<', res.html)
        popup = res.html[res.html.index('class="mkd-menu__popup"'):]
        self.assertLess(popup.index('data-icon="irix:sgiLogo"'), popup.index("About This System"))

    def test_stylesheet_partial_free_of_copies(self):  # C12: nothing copied from cde; the 4Dwm rules are its own
        self.assertNotIn("@import", self.css)
        self.assertNotIn("--cde-", self.css)

    def test_retro_group_place(self):  # C1: after win31, before ms-bob (R-PACK-008.C9, R-PACK-057.C1)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("win31") + 1], "irix")
        self.assertEqual(retro[retro.index("irix") + 1], "ms-bob")

    #: C9: the pack's own examples, in gallery order.
    EXAMPLES = ("irix-desktop", "irix-running", "irix-winterm", "irix-jot", "irix-system-manager")
    #: What each example must show (C9, SRC-26#apps), written by hand.
    NEEDLES = {
        "irix-desktop": EXAMPLE_NEEDLES,
        "irix-running": ("IrixDesktop {", "Toolchest {", 'ToolchestMenu("Desktop")', 'HomeIcon("guest")', "CdromIcon()",
                         "DumpsterIcon()", "CameraIcon()", "MicIcon()", "MinimizedIcon(", "DesktopOverview {",
                         'Desk("Desk 1")', 'Desk("Desk 2")', "  .selected()", "WinTerm(", "JotWindow(",
                         'MenuTitle("File")', 'MenuTitle("Search")', "guest@octane"),
        "irix-winterm": ("IrixDesktop {", "Toolchest {", 'WinTerm("winterm")', "guest@octane 1%", "uname -a",
                         "IRIX64 octane 6.5", "hinv", "MIPS R10000", "Main memory size", "Graphics board"),
        "irix-jot": ("IrixDesktop {", "Toolchest {", 'JotWindow("jot - ', 'MenuTitle("File")', 'MenuTitle("Edit")',
                     'MenuTitle("Search")', 'MenuTitle("Format")', 'MenuTitle("Help")'),
        "irix-system-manager": ("IrixDesktop {", "Toolchest {", 'SystemManager("System Manager on octane"',
                                'MenuTitle("File")', 'MenuTitle("Help")', 'Text("System Manager")', 'Link("Overview")',
                                'Link("About This System")', 'Link("Search")', 'Link("Software")',
                                'Link("Hardware and Devices").selected()', 'Link("Security and Access Control")',
                                'Link("Networking and Connectivity")', 'Link("Files and Data")',
                                'Link("System Performance")', 'Text("Hardware and Devices")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"irix-running": ("winterm", "jot", "Desks Overview"), "irix-winterm": ("winterm",),
                    "irix-jot": ("jot",), "irix-system-manager": ("System Manager",)}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "irix" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["irix"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("IRIX 6.5: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="irix", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_pack_colours(self):  # C3, C9: colours come from the pack's tokens, never written in
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"desktop", "primary", "background"})

    def test_one_active_window_per_desktop(self):  # C4, C9: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Toolchest|Window|DirectoryView|DesktopOverview|WinTerm|JotWindow|SystemManager|"
                                  r"AboutIrix)\b", src, re.M)
                inactive = re.findall(r"^  \.inactive\(\)", src, re.M)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_running_desktop(self):  # C9: winterm in front of jot, a minimised application, the Desks Overview
        src = (SHARED / "patterns" / "irix-running.mockitdown").read_text(encoding="utf-8")
        tops = re.findall(r"^  (Toolchest|DesktopOverview|WinTerm|JotWindow)\b", src, re.M)
        self.assertEqual(tops[-1], "WinTerm")  # drawn last, so on top
        self.assertLess(tops.index("JotWindow"), tops.index("WinTerm"))
        res = render(src, RenderOptions(pack="irix", device="desktop", chrome="none"))
        self.assertEqual(res.html.count('data-el="MinimizedIcon"'), 1)
        self.assertEqual(res.html.count('data-el="Desk"'), 2)
        self.assertEqual(res.html.count('data-el="Desk" data-selected="true"'), 1)

    def test_system_manager_categories(self):  # C8, C9: the categories at the left, the chosen one's tasks at the right
        res = render((SHARED / "patterns" / "irix-system-manager.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="irix", device="desktop", chrome="none"))
        self.assertEqual(re.findall(r'data-el="Link" data-selected="true"[^>]*>([^<]+)<', res.html),
                         ["Hardware and Devices"])
        # the System Manager's colours, read from the reference's About This System screenshot by hand
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            self.assertEqual({k: tokens.get(k, "").lower() for k in ("manager-bg", "page-bg", "bullet-on", "bullet-off")},
                             {"manager-bg": "#3e7188", "page-bg": "#ffffe7", "bullet-on": "#00aa55",
                              "bullet-off": "#555555"}, mode)
        for needle in ('[data-el="SystemManager"] > .mkd-card__body > :nth-child(1 of :not([data-el="MenuBar"]))',
                       '[data-el="SystemManager"] > .mkd-card__body > :nth-child(2 of :not([data-el="MenuBar"]))',
                       '.mkd-link[data-selected="true"]::before', "var(--mkd-bullet-on)"):
            self.assertIn(needle, self.css)

    def test_desktop_icons_line_up_unpositioned(self):  # C5: no .position on the desktop icons
        src = (SHARED / "patterns" / "irix-desktop.mockitdown").read_text(encoding="utf-8")
        for name in ("CameraIcon", "MicIcon", "HomeIcon", "DumpsterIcon", "CdromIcon"):
            line = next(ln for ln in src.splitlines() if ln.strip().startswith(name + "("))
            self.assertNotIn(".position(", line, name)
        self.assertNotIn('import "', src)

    def test_no_shared_example_is_left_out(self):  # C10: truecolor, so every shared example is shown as it is
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("irix", entry.get("omit", []))
                    self.assertNotIn("irix", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # C9, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "irix.md").read_text(encoding="utf-8")
        for pid in ("irix-desktop", "irix-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
