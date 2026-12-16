"""The appkit-classic pack: AppKit as macOS 14 Sonoma draws it, before Liquid Glass (R-PACK-040 TC-1 steps 1 and 2, and
TC-2's examples). Expected values are written by hand from the clauses; the browser half of TC-1 step 3
is typescript/tests/browser/appkit-classic.spec.mjs."""

import json
import re
import unittest

from tests.helpers import ROOT
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json, _patterns_for
from mockitdown import RenderOptions, render
from pack_groups import DESKTOP, MODERN, PERIOD

PACK = "appkit-classic"


def _blend(value: str, ground: tuple[float, float, float]) -> tuple[float, float, float]:
    """An `#rrggbb` or `rgb(r g b / a)` laid over an opaque ground."""
    if value.startswith("#"):
        return tuple(int(value[i:i + 2], 16) for i in (1, 3, 5))
    r, g, b, *a = (float(x) for x in re.findall(r"[\d.]+", value))
    alpha = a[0] if a else 1.0
    return tuple(c * alpha + o * (1 - alpha) for c, o in zip((r, g, b), ground))


def _contrast(ink: str, ground: str) -> float:
    base = _blend(ground, (255, 255, 255))
    def lum(c):
        r, g, b = ((v / 255) / 12.92 if v / 255 <= 0.04045 else ((v / 255 + 0.055) / 1.055) ** 2.4 for v in c)
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
    hi, lo = sorted((lum(_blend(ink, base)), lum(base)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def _fit(src: str, appearance: str = "light") -> str:
    res = render(src, RenderOptions(pack=PACK, device="fit", appearance=appearance))
    assert not res.diagnostics, [str(d) for d in res.diagnostics]
    return res.html


class AppKitClassicPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-040 TC-1 step 1 (C1 to C6, C8 to C10) and step 2."""

    PACK = PACK
    #: C10: the elements whose generic sample would show nothing of their job.
    SAMPLED = ("NSWindow", "NSToolbar", "NSSplitView", "NSSourceList", "NSOutlineView", "NSTableView", "NSBox",
               "NSTabView", "NSPopUpButton", "NSPullDownButton", "NSComboBox", "NSSegmentedControl", "NSTokenField",
               "NSPathControl", "NSRuleEditor", "NSBrowser", "NSPopover", "NSAlert", "NSSheet", "NSPanel", "NSInspector",
               "NSMenu", "NSLevelIndicator", "NSProgressIndicator", "NSColorWell", "NSDatePicker", "NSScroller",
               "NSVisualEffectView", "NSImageView", "NSStatusItem", "MenuBar", "AppleMenu", "Dock", "DockItem",
               "DesktopIcon", "FileIcon")
    EXAMPLE_NEEDLES = ("Desktop {", "MenuBar {", "AppleMenu()", 'AppMenu("Finder")', "MenuBarClock(", "Window(",
                       "NSSourceList(", "NSToolbar {", "NSTableView(sortColumn:", ".variant(.alternating)",
                       'DesktopIcon("Macintosh HD"', "Dock {", 'DockItem("Finder", systemImage: "appkit.finder").running()',
                       'DockItem("Trash", systemImage: "appkit.trash")')
    #: C4: AppKit's classes and the role each stands on.
    ROLES = {"NSWindow": "card", "NSToolbar": "hstack", "NSToolbarItem": "button", "NSSplitView": "hstack",
             "NSSourceList": "list", "NSOutlineView": "tree", "NSOutlineItem": "treeitem", "NSTableView": "table",
             "NSTableColumn": "tablecolumn", "NSTableRow": "tablerow", "NSBox": "card", "NSTabView": "tabs",
             "NSTabViewItem": "tab", "NSButton": "button", "NSSwitch": "toggle", "NSPopUpButton": "select",
             "NSPullDownButton": "menu", "NSComboBox": "select", "NSSegmentedControl": "segmented",
             "NSSearchField": "textfield", "NSTokenField": "hstack", "NSSecureTextField": "textfield",
             "NSTextField": "textfield", "NSTextView": "textfield", "NSStepper": "stepper", "NSSlider": "slider",
             "NSLevelIndicator": "progress", "NSProgressIndicator": "progress", "NSColorWell": "color",
             "NSDatePicker": "datepicker", "NSPathControl": "breadcrumb", "NSRuleEditor": "vstack", "NSBrowser": "hstack",
             "NSPopover": "dialog", "NSAlert": "dialog", "NSSheet": "dialog", "NSPanel": "card", "NSInspector": "card",
             "NSMenu": "menu", "NSMenuItem": "menuitem", "NSStatusItem": "icon", "NSImageView": "image",
             "NSVisualEffectView": "vstack", "NSScroller": "progress"}

    def test_samples_declared(self):  # C10; a container's sample starts with its name and a closure
        for name in self.SAMPLED:
            self.assertRegex(self.pack["elements"][name].get("sample", ""), rf"^{name}( \{{|\()", name)

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(PACK)
        cls.css = (SHARED / "packs" / PACK / "pack.css").read_text(encoding="utf-8")

    def test_identity_and_group(self):  # C1
        p = self.pack
        self.assertEqual((p["framework"], p["version"]), ("AppKit · macOS 13 to 15", "macOS 14"))
        self.assertEqual(p["modules"], ["AppKit", "Cocoa", "AppKitClassic"])
        self.assertNotIn("period", p)  # a system of today (R-PACK-031.C1)
        self.assertIn(PACK, MODERN)
        self.assertNotIn(PACK, PERIOD)
        self.assertEqual(DESKTOP.index(PACK), DESKTOP.index("fluent") + 1)
        for module in p["modules"]:
            res = render(f"import {module}\nText(\"x\")", RenderOptions(device="fit"))
            self.assertIn(f'data-pack="{PACK}"', res.html, module)

    def test_window(self):  # C2: Sonoma's window, its unified toolbar of plain icons, the menu bar, no Liquid Glass
        p = self.pack
        self.assertEqual((p["device"], p["chrome"]["desktop"], p["chrome"]["wide"]), ("desktop", "macos", "macos"))
        for tokens in p["tokens"].values():
            self.assertEqual(tokens["window-radius"], "10px")
            self.assertFalse([t for t in tokens if "glass" in t])
            self.assertIn("/ 0.", tokens["menubar-bg"])  # translucent
        self.assertNotIn("--mkd-glass", self.css)
        self.assertIn('[data-titlebar] > .mkd-chrome--titlebar[data-chrome="macos"] { height: 52px;', self.css)
        self.assertRegex(self.css, r'\.mkd-button\[data-el="NSToolbarItem"\] \{[^}]*background: none;[^}]*box-shadow: none;')
        self.assertRegex(self.css, r'NSToolbar"\], \[data-el="WindowToolbar"\]\) \{[^}]*border-bottom: 1px solid var\(--mkd-titlebar-line\)')
        res = render('import AppKit\nNSTextView(text: "Notes")', RenderOptions(menubar="File", app="TextEdit"))
        self.assertIn("mkd-menubar", res.html)
        self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_tokens(self):  # C3
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(set(light), set(dark))
        self.assertEqual((light["accent"], dark["accent"]), ("#007aff", "#0a84ff"))  # the system blue
        for tokens in (light, dark):
            self.assertEqual((tokens["control-h"], tokens["font-size"], tokens["fs-body"]), ("22px", "13px", "13px"))
            self.assertTrue(tokens["font"].startswith("-apple-system, BlinkMacSystemFont"))
            for material in ("sidebar-bg", "menu-bg", "popover-bg"):
                self.assertIn("/ 0.", tokens[material], material)
            # text on the content and the window backgrounds, the selection's white text
            for ink, ground in (("fg", "bg"), ("fg", "window-bg"), ("fg", "chrome-bg"), ("menu-fg", "menu-bg"),
                                ("on-sel", "sel-bg"), ("on-menu-sel", "menu-sel")):
                self.assertGreaterEqual(_contrast(tokens[ink], tokens[ground]), 4.5, (ink, ground))
            self.assertGreaterEqual(_contrast(tokens["fg-2"], tokens["bg"]), 3.0)  # macOS's secondary label
        self.assertEqual(self.pack["modifiers"]["inactive"], {"attr": "state", "value": "inactive"})
        html = _fit('NSButton("OK").variant(.default).inactive()')
        self.assertIn('data-state="inactive"', html)
        self.assertRegex(self.css, r'\.mkd-button:is\(\[data-state="inactive"\][^{]*\{ background: var\(--mkd-control-inactive\)')

    def test_elements_and_roles(self):  # C4
        for name, role in self.ROLES.items():
            with self.subTest(element=name):
                el = self.pack["elements"][name]
                self.assertEqual(el["role"], role)
                self.assertTrue(el.get("doc"))
        self.assertLessEqual({"push", "default", "help", "disclosure", "gradient", "bevel"},
                             set(self.pack["elements"]["NSButton"]["variants"]))
        self.assertIn("circular", self.pack["elements"]["NSSlider"]["variants"])
        html = _fit('NSSlider(value: 0.4, ticks: 5).frame(width: 160)')
        self.assertIn("mkd-slider__ticks", html)

    def test_table_outline_and_source_list(self):  # C5
        html = _fit(self.pack["elements"]["NSTableView"]["sample"])
        heads = re.findall(r"<th[^>]*>(.*?)</th>", html)
        self.assertIn("mkd-table__sort", heads[0])
        self.assertNotIn("mkd-table__sort", "".join(heads[1:]))
        self.assertIn('data-variant="alternating"', html)
        self.assertEqual(html.count('aria-selected="true"'), 1)
        self.assertIn('tbody tr:nth-child(even) td { background: var(--mkd-row-alt); }', self.css)
        self.assertRegex(self.css, r'\.mkd-table tr\[aria-selected="true"\] td,[^{]*\{ background: var\(--mkd-sel-bg\)')
        html = _fit(self.pack["elements"]["NSOutlineView"]["sample"])
        self.assertEqual(html.count("mkd-treeitem__children"), 2)  # two levels below the first
        self.assertIn('data-icon="chevron.down"', html)
        self.assertIn(".mkd-treeitem__children { padding-left: 16px; }", self.css)
        html = _fit(self.pack["elements"]["NSSourceList"]["sample"])
        self.assertIn('data-variant="sidebar"', html)
        self.assertEqual(html.count("mkd-section__header"), 2)
        self.assertRegex(self.css, r"\.mkd-section__header \{[^}]*color: var\(--mkd-sidebar-head\)")
        self.assertRegex(self.css, r"\.mkd-listitem\[data-selected=\"true\"\][^{]*\{ background: var\(--mkd-sidebar-sel\)")

    def test_sheet_alert_inspector(self):  # C6
        html = _fit(self.pack["elements"]["NSSheet"]["sample"])
        self.assertIn('data-kind="sheet"', html)
        self.assertRegex(self.css, r'\.mkd-layer\[data-kind="sheet"\] > \.mkd-dialog \{[^}]*border-radius: 10px;')
        html = _fit(self.pack["elements"]["NSAlert"]["sample"])
        self.assertIn('data-icon="appkit-classic:genericApp"', html)
        self.assertRegex(self.css, r'\.mkd-dialog\[data-variant="alert"\], \.mkd-alert\[data-el="NSAlert"\]\) \{[^}]*width: 260px;')
        self.assertIn('data-variant="inspector"', _fit(self.pack["elements"]["NSInspector"]["sample"]))
        self.assertRegex(self.css, r'\.mkd-card\[data-variant="inspector"\] \{[^}]*box-shadow: inset 1px 0 0 var\(--mkd-divider\)')

    def test_drawn_marks_and_notice(self):  # C8, ADR-16.D4
        self.assertEqual(self.pack["trademarks"],
                         "Apple, the Apple logo, AppKit, App Store, Finder, Launchpad, Mac, macOS, Safari, Sonoma, TextEdit "
                         "and Xcode are trademarks of Apple Inc.; the icons of Calendar, Mail, Messages, Music, Notes, "
                         "Photos and System Settings are drawn anew after Apple's designs.")
        self.assertIn('data-icon="appkit-classic:appleLogo"', _fit("AppleMenu()"))
        self.assertIn('data-icon="appkit-classic:appleLogo"', _fit('Image(systemName: "apple.logo")'))
        for name, body in self.pack["glyphs"].items():
            self.assertNotIn("http", body.replace("http://www.w3.org/2000/svg", ""), name)
            self.assertNotIn("<image", body, name)
        self.assertNotRegex(self.css, r"url\(\s*[\"']?https?:")
        for token in ("mac-wallpaper",):  # the desktop picture is drawn as SVG
            for tokens in self.pack["tokens"].values():
                self.assertTrue(tokens[token].startswith('url("data:image/svg+xml,'))

    def test_shared_rules_come_from_a_partial(self):  # C9, R-PACK-018.C9
        self.assertIn('@import "../_partials/mac-desktop.css";', self.css)
        swiftui = (SHARED / "packs" / "swiftui" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('@import "../_partials/mac-desktop.css";', swiftui)
        partial = (SHARED / "packs" / "_partials" / "mac-desktop.css").read_text(encoding="utf-8")
        for el in ("Desktop", "MenuBar", "Dock", "DockItem", "DesktopIcon", "FileIcon"):
            self.assertIn(f'[data-el="{el}"]', partial, el)

    def test_conformance_case(self):  # C10
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "appkit-desktop" for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / "appkit-desktop.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": PACK, "device": "desktop", "chrome": "none"})
        body = (SHARED / "patterns" / "appkit-desktop.mockitdown").read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / "appkit-desktop.mockitdown").read_text(encoding="utf-8"))

    def test_desktop_example(self):  # C7 (appkit-desktop), TC-2
        entries = _patterns_for(PACK)
        self.assertEqual(entries[0]["id"], "appkit-desktop")
        e = entries[0]
        self.assertEqual((e["file"], e["device"], e["chrome"]), ("appkit-desktop.mockitdown", "desktop", "none"))
        self.assertTrue(e["title"].startswith("macOS 14 Sonoma: "))
        src = (SHARED / "patterns" / e["file"]).read_text(encoding="utf-8")
        self.assertEqual(re.findall(r"^import (\w+)$", src, re.M), ["AppKit"])
        html = render(src, RenderOptions(pack=PACK, device="desktop", chrome="none")).html
        for glyph in ("appleLogo", "finderApp", "trashCan", "internalDisk", "downloadsFolder", "folder"):
            self.assertIn(f'data-icon="appkit-classic:{glyph}"', html, glyph)
        self.assertEqual(html.count('data-el="Window"'), 1)

    #: C7: the pack's own examples, in the gallery's order, and what each must hold.
    OWN = ("appkit-desktop", "appkit-running", "appkit-mail", "appkit-xcode", "appkit-settings")

    def _own(self):
        entries = _patterns_for(PACK)
        self.assertEqual([e["id"] for e in entries], list(self.OWN))
        out = {}
        for e in entries:
            self.assertEqual((e["file"], e["device"], e["chrome"]), (f"{e['id']}.mockitdown", "desktop", "none"))
            self.assertTrue(e["title"].startswith("macOS 14 Sonoma: "), e["title"])
            src = (SHARED / "patterns" / e["file"]).read_text(encoding="utf-8")
            self.assertEqual(re.findall(r"^import (\w+)$", src, re.M), ["AppKit"], e["id"])
            for appearance in ("light", "dark"):
                res = render(src, RenderOptions(pack=PACK, device="desktop", chrome="none", appearance=appearance))
                self.assertEqual([str(d) for d in res.diagnostics], [], e["id"])
            out[e["id"]] = (src, res.html)
        return out

    @staticmethod
    def _windows(html):
        """Each Window's state, "inactive" or None for the active one, in document order."""
        tags = re.findall(r'<div class="mkd-card[^"]*"[^>]*data-el="Window"[^>]*>', html)
        return ["inactive" if re.search(r'data-(state|variant)="inactive"', t) else None for t in tags]

    def test_own_examples(self):  # C7, TC-2: five examples, every one a Sonoma desktop with exactly one active window
        for pid, (src, html) in self._own().items():
            with self.subTest(example=pid):
                for part in ("MenuBar", "AppleMenu", "AppMenu", "MenuBarClock", "Dock"):
                    self.assertIn(f'data-el="{part}"', html, part)
                self.assertIn('data-icon="appkit-classic:appleLogo"', html)
                self.assertIn('data-icon="appkit-classic:trashCan"', html)
                windows = self._windows(html)
                self.assertGreaterEqual(len(windows), 1)
                self.assertEqual([v for v in windows if v != "inactive"], [None], windows)
                self.assertTrue(re.search(r'DockItem\("Finder", systemImage: "appkit.finder"\)\.running\(\)', src))
                self.assertNotRegex(src, r"https?://|@[a-z0-9-]+\.(com|org|net)\b")  # invented content, nothing fetched

    def test_running_example(self):  # C7: the same desktop with a text editor and a music library, one active
        src, html = self._own()["appkit-running"]
        self.assertIn('DesktopIcon("Macintosh HD"', src)
        self.assertGreaterEqual(len(self._windows(html)), 2)
        for app in ("TextEdit", "Music"):
            self.assertRegex(src, rf'DockItem\("{app}", systemImage: "[^"]+"\)\.running\(\)', app)
        self.assertIn('data-el="NSTextView"', html)  # the text editor's document
        self.assertIn('data-el="NSTableView"', html)  # the music library's songs

    def test_application_mimics(self):  # C7: Mail's three columns, Xcode's navigator, editor and inspector, System Settings' sidebar
        own = self._own()
        src, html = own["appkit-mail"]
        self.assertIn('AppMenu("Mail")', src)
        self.assertIn('data-el="NSToolbar"', html)
        self.assertIn('data-el="NSSourceList"', html)
        self.assertGreaterEqual(html.count('data-el="NSToolbar"'), 1)
        src, html = own["appkit-xcode"]
        self.assertIn('AppMenu("Xcode")', src)
        for part in ("NSOutlineView", "NSInspector", "NSToolbar"):
            self.assertIn(f'data-el="{part}"', html, part)
        src, html = own["appkit-settings"]
        self.assertIn('AppMenu("System Settings")', src)
        self.assertIn('data-el="NSSourceList"', html)

    def test_site_page_nav_and_roadmap(self):  # TC-1 step 2
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / f"{PACK}.md").read_text(encoding="utf-8")
        for pid in ("appkit-desktop", "appkit-running"):  # C7: the page shows the first two
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("        - SwiftUI for macOS: packs/swiftui-macos.md\n        - AppKit (macOS 14): packs/appkit-classic.md\n", nav)
        self.assertNotIn("appkit-classic", (site / "docs" / "roadmap.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
