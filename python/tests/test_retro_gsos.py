"""The retro pack gsos, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json, _patterns_for
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class GsosPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-021 TC-1: Apple IIgs GS/OS beyond the Finder window."""

    PACK = "gsos"

    NEW = ("BootScreen", "ExtensionIcon", "Launcher", "AboutBox", "Disk525", "Disk35", "RamDisk", "AliasIcon",
           "Calculator", "KeyboardNDA", "FindFile", "ControlPanelItem", "TeachWindow", "FontMenu", "SizeMenu",
           "StyleMenu", "ShutDownScreen")
    KEPT = ("Desktop", "MenuBar", "AppleMenu", "MenuTitle", "MenuItem", "Window", "FinderWindow", "NDAWindow",
            "ModalDialog", "ControlPanel", "InfoBar", "FinderIcon", "Folder", "Disk", "HardDisk", "DocumentIcon",
            "ApplicationIcon", "TrashIcon", "FinderList", "ScrollArea", "ListControl", "ListItem")

    #: C12: the parts the application mimics need that neither the core vocabulary nor C9 draws.
    MIMIC_PARTS = ("Ruler", "TabStop", "Palette", "ToolButton")

    SAMPLED = NEW + MIMIC_PARTS + ("Desktop", "ControlPanel", "Folder", "MenuBar", "AppleMenu")  # C10, C12
    EXAMPLE_NEEDLES = ("Desktop", "MenuBar", "AppleMenu", "FinderWindow", "Disk525", "Disk35", "RamDisk",  # C10
                       "HardDisk", "TrashIcon", "AliasIcon", ".iconColor(", "ControlPanel", "ControlPanelItem",
                       'FinderList(columns: ["Name", "Size", "Kind"]')  # C12

    #: C12: the application mimics and what each must show.
    MIMICS = {
        "gsos-word-processor": ("MenuBar", "AppleMenu", 'MenuTitle("Format")', "Window(", "Ruler", "TabStop(",
                                ".bold()", ".italic()", ".underline()"),
        "gsos-card-stack": ("MenuBar", "AppleMenu", 'MenuTitle("Go")', "LineEdit(", "TextEdit(", "Button(", "IconButton(",
                            'Palette("Tools")', 'Palette("Navigation")', "ToolButton("),
        "gsos-paint": ("MenuBar", "Canvas", "ColorSwatches(", "ToolButton("),
    }
    #: C12: the paint program's palette bar, the sixteen colours of C3 in the Color menu's order.
    PAINT_COLOURS = ("gs-black", "gs-dark-blue", "gs-brown", "gs-grey", "gs-green", "gs-blue", "gs-orange",
                     "gs-light-grey", "gs-red", "gs-purple", "gs-yellow", "gs-pink", "gs-light-green",
                     "gs-light-blue", "gs-white", "gs-mid-grey")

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

    def test_logo_stripe_tokens(self):  # C3: the Apple logo's six stripes, top to bottom, in Color-menu colours
        expected = {"logo-1": "#11dd00", "logo-2": "#ffff00", "logo-3": "#ff6600", "logo-4": "#dd0033",
                    "logo-5": "#dd22dd", "logo-6": "#2222ff"}
        self.assertEqual({k: self.light.get(k, "").lower() for k in expected}, expected)

    def test_elements(self):  # C1, C9
        for name in self.NEW + self.KEPT:
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(len(self.pack["elements"]), 38 + len(self.NEW) + len(self.MIMIC_PARTS))

    def test_mimic_parts(self):  # C12
        elements = self.pack["elements"]
        self.assertEqual(elements["Ruler"]["role"], "canvas")
        self.assertEqual(elements["TabStop"]["variants"], ["left", "center", "right", "decimal", "margin"])
        self.assertEqual(elements["TabStop"]["defaults"]["variant"], "left")
        self.assertEqual(elements["Palette"]["role"], "card")
        self.assertEqual(elements["Palette"]["defaults"]["variant"], "palette")
        self.assertEqual(elements["ToolButton"]["role"], "button")
        self.assertEqual(elements["ToolButton"]["params"], ["label"])
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        for needle in ('[data-el="Ruler"]', '[data-el="TabStop"]', '[data-variant="palette"]', '[data-el="ToolButton"]'):
            self.assertIn(needle, css)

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

    def test_control_panel_items(self):  # C7
        sample = self.pack["elements"]["ControlPanel"]["sample"]
        for item in ("General", "Monitor", "Sound", "Mouse", "Keyboard", "Clock", "Printer", "Slots", "RAM"):
            self.assertIn(f'ControlPanelItem("{item}"', sample, item)

    def test_example_on_the_screen_device(self):  # C10, C11
        example = _patterns_for("gsos")[0]
        self.assertEqual(example["id"], "gsos-desktop")
        self.assertEqual(example.get("device"), "screen")
        self.assertEqual(example.get("chrome"), "none")

    def test_desktop_has_a_list_window_over_the_first(self):  # C12
        src = (SHARED / "patterns" / "gsos-desktop.mockitdown").read_text(encoding="utf-8")
        res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertEqual(res.html.count('data-el="FinderWindow"'), 2)
        # the list window comes after the icon window, so it is drawn over it
        self.assertLess(res.html.index('data-el="ScrollArea"'), res.html.index('data-el="FinderList"'))
        for column in ("Name", "Size", "Kind"):
            self.assertRegex(res.html, rf'<th class="mkd-table__head">{column}(<|</th>)')

    def test_application_mimics(self):  # C12, R-PACK-008.C10
        index = {p["id"]: p for p in json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]}
        for pid, needles in self.MIMICS.items():
            with self.subTest(pattern=pid):
                entry = index[pid]
                self.assertEqual(entry["packs"], ["gsos"])
                self.assertEqual(entry["device"], "screen")
                self.assertEqual(entry["chrome"], "none")
                self.assertEqual(entry["file"], pid + ".mockitdown")
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in needles:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)
        self.assertIn("AppleWorks GS", index["gsos-word-processor"]["title"])
        self.assertIn("HyperCard IIgs", index["gsos-card-stack"]["title"])
        self.assertIn("Deluxe Paint II", index["gsos-paint"]["title"])

    def test_paint_palette_bar(self):  # C12: the 16-colour palette bar
        src = (SHARED / "patterns" / "gsos-paint.mockitdown").read_text(encoding="utf-8")
        res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
        swatches = res.html[res.html.index('data-el="ColorSwatches"'):]
        got = re.findall(r"--mkd-swatch:var\(--mkd-(gs-[a-z-]+),", swatches)
        self.assertEqual(tuple(got), self.PAINT_COLOURS)

    def test_stylesheet_parts(self):  # C3, C4, C6, C8
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-gs-red)", "var(--mkd-gs-dark-blue)", "var(--mkd-gs-mid-grey)", "var(--mkd-logo-1)",
                       "var(--mkd-logo-6)", '[data-el="AliasIcon"]', '[data-kind="floppy525"]', '[data-kind="ramdisk"]',
                       '[data-el="BootScreen"]', '[data-el="ShutDownScreen"]', '[data-design="serif"]'):
            self.assertIn(needle, css)
        self.assertTrue(PackRegistry().get("gsos"))

    # ---------- faithful system examples (#114): R-PACK-021 C15, C16; R-PACK-008.C10, C11; R-PACK-031 ----------

    #: C16, R-PACK-031.C1: the sixteen colours of the Finder's Color menu (C3), in both appearances.
    PALETTE = {"#000000", "#000099", "#885500", "#555555", "#007722", "#2222ff", "#ff6600", "#aaaaaa",
               "#dd0033", "#dd22dd", "#ffff00", "#ff9988", "#11dd00", "#66aaff", "#ffffff", "#888888"}
    NOTICE = "Apple, the Apple logo, Apple IIGS and GS/OS are trademarks of Apple Inc."
    #: C15, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("gsos-desktop", "gsos-running", "gsos-word-processor", "gsos-card-stack", "gsos-paint")
    #: C16: core icon → the pack's own icon.
    PERIOD_ICONS = {"doc": "document", "doc.text": "document", "folder": "folder", "trash": "trash",
                    "printer": "printer", "clock": "clock", "number": "calculator", "gear": "general",
                    "speaker": "sound", "archivebox": "disk", "checkmark": "check", "apple.logo": "appleLogo",
                    "house": "home", "arrow.left": "left", "arrow.right": "right", "pencil": "pencil",
                    "app": "application"}
    #: C15: the pack's own icons the Control Panel, the palettes and the paint program's tools draw.
    OWN_GLYPHS = ("appleLogo", "application", "document", "folder", "trash", "printer", "clock", "calculator", "general", "monitor",
                  "sound", "mouse", "keyboard", "slots", "ram", "disk", "check", "pencil", "spray", "bucket",
                  "zoom", "grid", "undo", "home", "left", "right", "first", "last", "buttonTool", "fieldTool")
    #: What each example must show (C15).
    RUNNING_NEEDLES = ("AppleMenu()", 'MenuTitle("File")', 'MenuTitle("Edit")', "FontMenu()", "StyleMenu()",
                       "SizeMenu()", 'TeachWindow("Harbour.Notes")', ".inactive()", "Calculator()",
                       'FindFile()')
    DESKTOP_MENUS = ("File", "Edit", "Windows", "View", "Disk", "Special", "Colors", "Extras")
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"gsos-running": ("Teach", "Calculator", "Find File"), "gsos-word-processor": ("AppleWorks GS",),
                    "gsos-card-stack": ("HyperCard IIgs",), "gsos-paint": ("Deluxe Paint II",)}

    def test_period(self):  # C16, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(len(period["palette"]), 16)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in self.PERIOD_ICONS.items():
            self.assertEqual(period["icons"].get(core), own, core)
        # the search field's magnifier is not mapped, so a search field shows none (R-PACK-031.C5)
        self.assertNotIn("magnifyingglass", period["icons"])
        self.assertNotIn("search", period["icons"])
        for name in self.OWN_GLYPHS:
            self.assertIn(name, self.pack["glyphs"], name)
        # the glyphs replace the former icon aliases
        self.assertNotIn("icons", self.pack)

    def test_tokens_are_color_menu_colours(self):  # C16, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for v in tokens.values() if isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            for v in tokens.values():
                self.assertNotRegex(str(v), r"#[0-9a-fA-F]{3}\b|rgb\(", mode)
        # every colour token base sets in an appearance is set by the pack, so none of base's shows through
        base = _pack_json("base")["tokens"]
        for mode in ("light", "dark"):
            for key, value in base[mode].items():
                if re.search(r"#[0-9a-fA-F]{3,8}\b|rgba?\(", str(value)) and key not in ("scrim", "shadow-1"):
                    with self.subTest(mode=mode, token=key):
                        self.assertIn(key, self.pack["tokens"][mode])
        # the dither desktop: blue and light blue in light, black and dark blue in dark
        self.assertEqual((self.light["desktop"].lower(), self.light["desktop-2"].lower()), ("#2222ff", "#66aaff"))
        self.assertEqual((self.dark["desktop"].lower(), self.dark["desktop-2"].lower()), ("#000000", "#000099"))
        # the dither filter comes from the partial gsos shares with apple2-desktop (R-PACK-018.C9)
        css = "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                         for path in ("gsos/pack.css", "_partials/apple2-1bit.css"))
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_apple_logo_and_trademarks(self):  # C3, C4, C8, R-PACK-008.C11, ADR-16.D1: the real rainbow Apple logo
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="gsos", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="gsos:appleLogo"', res.html)
        self.assertEqual(self.pack["elements"]["AppleMenu"]["defaults"]["icon"], "appleLogo")
        for name in ("AppleMenu", "BootScreen"):
            self.assertNotIn("neutral", self.pack["elements"][name]["doc"], name)
            self.assertNotIn("striped glyph", self.pack["elements"][name]["doc"], name)
        css = (SHARED / "packs" / "gsos" / "pack.css").read_text(encoding="utf-8")
        self.assertNotIn("neutral", css)
        # the Apple menu, the boot screen and the About box draw the stripes through the logo's SVG mask
        for selector in (r'\.mkd-menu\[data-el="AppleMenu"\] \.mkd-button__icon::before',
                         r'\.mkd-card\[data-el="BootScreen"\] > \.mkd-card__header::before',
                         r'\.mkd-dialog\[data-el="AboutBox"\] \.mkd-dialog__header::before'):
            with self.subTest(selector=selector):
                self.assertRegex(css, selector + r' \{[^}]*var\(--mkd-logo-stripes\)[^}]*mask: var\(--mkd-apple-logo\)')
        self.assertRegex(css, r'--mkd-apple-logo: url\("data:image/svg\+xml')

    def test_system_examples(self):  # C15, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "gsos" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        self.assertFalse((SHARED / "patterns" / "gsos-finder-desktop.mockitdown").exists())
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["gsos"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("GS/OS: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                self.assertRegex(src, r"MenuBar \{\s*AppleMenu\(")
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_desktop_menus(self):  # C15: the System 6.0.1 Finder's menus
        src = (SHARED / "patterns" / "gsos-desktop.mockitdown").read_text(encoding="utf-8")
        self.assertEqual(tuple(re.findall(r'MenuTitle\("([^"]+)"', src)), self.DESKTOP_MENUS)

    def test_running_applications(self):  # C15: Teach running with desk accessories open, no Finder icons
        src = (SHARED / "patterns" / "gsos-running.mockitdown").read_text(encoding="utf-8")
        for needle in self.RUNNING_NEEDLES:
            self.assertIn(needle, src)
        # the Finder quits when an application starts, so its volumes and Trash are not on the desktop
        for finder in ("HardDisk", "Disk35", "Disk525", "RamDisk", "TrashIcon", "FinderWindow"):
            self.assertNotIn(finder, src)
        res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
        # one active window: the front desk accessory; Teach and the other accessory behind it are inactive
        cards = re.findall(r'<div class="mkd-card"[^>]*data-el="(TeachWindow|Calculator|FindFile)"[^>]*>', res.html)
        self.assertEqual(len(cards), 3)
        self.assertEqual(len(re.findall(r'data-el="(?:TeachWindow|Calculator|FindFile)"[^>]*data-state="inactive"',
                                        res.html)), 2)

    def test_examples_name_only_color_menu_colours(self):  # C15, C16
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"paper", "ink", "black", "white"} | {
                    "gs" + "".join(w.title() for w in k[3:].split("-")) for k in self.PAINT_COLOURS})

    def test_tools_draw_own_icons(self):  # C15: tool cells draw the pack's icons or a character, never words
        for pid in ("gsos-card-stack", "gsos-paint"):
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                for icon in re.findall(r'(?:ToolButton\(icon:|IconButton\() *"([^"]+)"', src):
                    self.assertIn(icon, self.pack["glyphs"], icon)
                res = render(src, RenderOptions(pack="gsos", device="screen", chrome="none"))
                self.assertNotIn("mkd-icon--text", res.html)

    def test_no_shared_example_is_left_out(self):  # C16: every shared example is drawn in GS/OS's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("gsos", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("gsos"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "gsos.md").read_text(encoding="utf-8")
        for pid in ("gsos-desktop", "gsos-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
