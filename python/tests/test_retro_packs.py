"""The retro packs, one test class per pack, as their requirements' TC-1 step 1 names (R-PACK-020 …).

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

SHARED = ROOT.parent / "shared"


def _pack_json(pid: str) -> dict:
    return json.loads((SHARED / "packs" / pid / "pack.json").read_text(encoding="utf-8"))


def _patterns_for(pid: str) -> list[dict]:
    index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
    return [p for p in index["patterns"] if p.get("packs") == [pid]]


class Win1PackTests(unittest.TestCase):
    """R-PACK-020 TC-1: Windows 1.0 in its default EGA colours."""

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("win1")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "win1")
        self.assertEqual(self.pack["name"], "Windows 1.0")
        self.assertIn("EGA 16 colours, default colour scheme", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Windows 1.03")
        self.assertEqual(self.pack["modules"], ["Windows1", "Win1", "Windows101", "MSDOSExecutive1"])

    def test_device_sizes_and_chrome(self):  # C2
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 350])
        self.assertEqual(self.pack["chrome"]["desktop"], "window")

    def test_light_tokens(self):  # C3, C4, C5
        expected = {
            "menu-bg": "#fcfc54", "menu-fg": "#000000",
            "caption-bg": "#5454fc", "caption-fg": "#ffffff", "caption-title-bg": "#000000",
            "caption-inactive-bg": "#5454fc", "caption-inactive-fg": "#ffffff",
            "caption-dot-dark": "#000000", "caption-dot-light": "#ffffff",
            "frame-line": "#000000", "bg": "#fcfcfc", "frame": "#fcfcfc",
            "scroll-bg": "#fc5454", "box-bg": "#fcfcfc",
            "hilite-bg": "#000000", "hilite-fg": "#ffffff",
            "workspace": "#5454fc", "menu-popup-bg": "#fcfcfc",
            "desktop": "#5454fc", "desktop-dither": "#54fcfc",
            "icon-area": "#54fcfc", "icon-area-dither": "#54fc54",
        }
        got = {k: self.light.get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_tokens_stay_monochrome(self):  # C3
        for key in ("bg", "desktop", "desktop-dither", "icon-area", "icon-area-dither", "workspace",
                    "menu-bg", "menu-popup-bg", "box-bg", "caption-inactive-bg"):
            self.assertEqual(self.dark[key].lower(), "#000000", key)
        for key in ("fg", "caption-bg", "frame-line", "hilite-bg", "caption-title-bg"):
            self.assertEqual(self.dark[key].lower(), "#ffffff", key)
        allowed = {"#000000", "#555555", "#aaaaaa", "#ffffff"}
        colours = {v.lower() for v in self.dark.values() if isinstance(v, str) and v.startswith("#")}
        self.assertLessEqual(colours, allowed)

    def test_elements_kept(self):  # C8
        for name in ("MonthView", "CardStack", "IndexCard", "MenuBar", "VScrollBar", "IconArea", "Desktop",
                     "Window", "TiledArea", "TileColumn", "PopupMenu", "MenuItem", "IconicWindow"):
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(len(self.pack["elements"]), 53)

    def test_samples_declared(self):  # C9
        for name in ("Desktop", "TiledArea", "TileColumn", "Window", "MenuBar", "PopupMenu", "IconArea",
                     "CardStack", "IndexCard", "MonthView", "VScrollBar", "AppointmentList"):
            self.assertIn("sample", self.pack["elements"][name], name)
            self.assertTrue(self.pack["elements"][name]["sample"].startswith(name + "("), name)

    def test_samples_render_clean(self):  # C9
        for name, el in self.pack["elements"].items():
            if "sample" not in el:
                continue
            with self.subTest(element=name):
                res = render(el["sample"], RenderOptions(pack="win1", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_gallery_example(self):  # C9
        examples = _patterns_for("win1")
        self.assertTrue(examples)
        src = (SHARED / "patterns" / examples[0]["file"]).read_text(encoding="utf-8")
        for needle in ("Desktop", "TiledArea", "Window(", "MenuBar", "MonthView", "VScrollBar", "CardStack",
                       "IndexCard", "IconArea", ".variant(.inactive)"):
            self.assertIn(needle, src)
        for appearance in ("light", "dark"):
            res = render(src, RenderOptions(pack="win1", device=examples[0].get("device"),
                                            chrome=examples[0].get("chrome"), appearance=appearance))
            self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_conformance_case(self):  # C10
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "win1-screen" for c in index["cases"]), "no case win1-screen")
        options = json.loads((SHARED / "conformance" / "win1-screen.json").read_text(encoding="utf-8"))
        self.assertEqual(options.get("pack"), "win1")
        example = _patterns_for("win1")[0]
        body = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "win1-screen.mockitdown").read_text(encoding="utf-8"))

    def test_stylesheet_parts(self):  # C4, C5, C6, C7
        css = (SHARED / "packs" / "win1" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-desktop-dither)", "var(--mkd-icon-area-dither)", "var(--mkd-caption-dot-dark)",
                       "var(--mkd-caption-dot-light)", "var(--mkd-caption-title-bg)", "var(--mkd-menu-popup-bg)",
                       "var(--mkd-workspace)"):
            self.assertIn(needle, css)
        self.assertTrue(PackRegistry().get("win1"))


class GsosPackTests(unittest.TestCase):
    """R-PACK-021 TC-1: Apple IIgs GS/OS beyond the Finder window."""

    NEW = ("BootScreen", "ExtensionIcon", "Launcher", "AboutBox", "Disk525", "Disk35", "RamDisk", "AliasIcon",
           "Calculator", "KeyboardNDA", "FindFile", "ControlPanelItem", "TeachWindow", "FontMenu", "SizeMenu",
           "StyleMenu", "ShutDownScreen")
    KEPT = ("Desktop", "MenuBar", "AppleMenu", "MenuTitle", "MenuItem", "Window", "FinderWindow", "NDAWindow",
            "ModalDialog", "ControlPanel", "InfoBar", "FinderIcon", "Folder", "Disk", "HardDisk", "DocumentIcon",
            "ApplicationIcon", "TrashIcon", "FinderList", "ScrollArea", "ListControl", "ListItem")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("gsos")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "gsos")
        self.assertEqual(self.pack["name"], "GS/OS (Apple IIgs)")
        self.assertIn("GS/OS System 6", self.pack["framework"])
        self.assertEqual(self.pack["version"], "System 6.0.1")
        self.assertEqual(self.pack["modules"], ["GSOS", "AppleIIgs", "IIgs"])

    def test_device_sizes_and_chrome(self):  # C2
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["screen"], [640, 400])
        self.assertEqual(self.pack["chrome"]["screen"], "none")
        self.assertEqual(self.pack["chrome"]["desktop"], "window")

    def test_colour_menu_tokens(self):  # C3: the Finder's Color menu, the IIgs standard palette
        expected = {
            "gs-black": "#000000", "gs-dark-blue": "#000099", "gs-brown": "#885500", "gs-grey": "#555555",
            "gs-green": "#007722", "gs-blue": "#2222ff", "gs-orange": "#ff6600", "gs-light-grey": "#aaaaaa",
            "gs-red": "#dd0033", "gs-purple": "#dd22dd", "gs-yellow": "#ffff00", "gs-pink": "#ff9988",
            "gs-light-green": "#11dd00", "gs-light-blue": "#66aaff", "gs-white": "#ffffff", "gs-mid-grey": "#888888",
        }
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)
        # the colours of the Color menu are the same in both appearances
        for key in expected:
            self.assertNotIn(key, self.dark, key)

    def test_logo_stripe_tokens(self):  # C3: the six stripes, top to bottom
        expected = {"logo-1": "#00bb00", "logo-2": "#ffff00", "logo-3": "#ff8800", "logo-4": "#ee0000",
                    "logo-5": "#bb00bb", "logo-6": "#0000ee"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)

    def test_elements(self):  # C1, C9
        for name in self.NEW + self.KEPT:
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(len(self.pack["elements"]), 38 + len(self.NEW))

    def test_icon_color_modifier(self):  # C6, C9
        self.assertEqual(self.pack["modifiers"]["iconColor"], {"attr": "color"})
        res = render('Folder("Games").iconColor(.red)', RenderOptions(pack="gsos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-el="Folder" data-color="red"', res.html)

    def test_shut_down_and_about_defaults(self):  # C8
        res = render("ShutDownScreen()", RenderOptions(pack="gsos", device="screen"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        for needle in ('data-el="ShutDownScreen"', ">Restart<", ">Shut Down<", "turn off"):
            self.assertIn(needle, res.html)
        res = render("AboutBox()", RenderOptions(pack="gsos", device="fit"))
        self.assertIn("Version 6.0.1", res.html)

    def test_samples_declared(self):  # C10
        for name in self.NEW + ("Desktop", "ControlPanel", "Folder", "MenuBar", "AppleMenu"):
            self.assertIn("sample", self.pack["elements"][name], name)
            self.assertTrue(self.pack["elements"][name]["sample"].startswith(name + "("), name)

    def test_samples_render_clean(self):  # C10
        for name, el in self.pack["elements"].items():
            if "sample" not in el:
                continue
            with self.subTest(element=name):
                res = render(el["sample"], RenderOptions(pack="gsos", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_control_panel_items(self):  # C7
        sample = self.pack["elements"]["ControlPanel"]["sample"]
        for item in ("General", "Monitor", "Sound", "Mouse", "Keyboard", "Clock", "Printer", "Slots", "RAM"):
            self.assertIn(f'ControlPanelItem("{item}"', sample, item)

    def test_gallery_example(self):  # C10
        examples = _patterns_for("gsos")
        self.assertTrue(examples)
        example = examples[0]
        self.assertEqual(example.get("device"), "screen")
        self.assertEqual(example.get("chrome"), "none")
        src = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8")
        for needle in ("Desktop", "MenuBar", "AppleMenu", "FinderWindow", "Disk525", "Disk35", "RamDisk", "HardDisk",
                       "TrashIcon", "AliasIcon", ".iconColor(", "ControlPanel", "ControlPanelItem"):
            self.assertIn(needle, src)
        for appearance in ("light", "dark"):
            res = render(src, RenderOptions(pack="gsos", device=example["device"], chrome=example["chrome"],
                                            appearance=appearance))
            self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_conformance_case(self):  # C11
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "gsos-screen" for c in index["cases"]), "no case gsos-screen")
        options = json.loads((SHARED / "conformance" / "gsos-screen.json").read_text(encoding="utf-8"))
        self.assertEqual(options.get("pack"), "gsos")
        self.assertEqual(options.get("device"), "screen")
        example = _patterns_for("gsos")[0]
        body = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "gsos-screen.mockitdown").read_text(encoding="utf-8"))

    def test_stylesheet_parts(self):  # C3, C4, C6, C8
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-gs-red)", "var(--mkd-gs-dark-blue)", "var(--mkd-gs-mid-grey)", "var(--mkd-logo-1)",
                       "var(--mkd-logo-6)", '[data-el="AliasIcon"]', '[data-kind="floppy525"]', '[data-kind="ramdisk"]',
                       '[data-el="BootScreen"]', '[data-el="ShutDownScreen"]', '[data-el="TeachWindow"]'):
            self.assertIn(needle, css)
        self.assertTrue(PackRegistry().get("gsos"))


if __name__ == "__main__":
    unittest.main()
