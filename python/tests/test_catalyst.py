"""The catalyst pack: Mac Catalyst in the Mac and the iPad idiom (R-PACK-041 TC-1 steps 1 and 2, and TC-2's examples).
Expected values are written by hand from the clauses; the browser half of TC-1 (steps 3 and 4) is
typescript/tests/browser/catalyst.spec.mjs."""

import json
import re
import unittest

from tests.helpers import ROOT
from tests.swiftui_css import swiftui_css
from tests.retro_helpers import SHARED, _pack_json, _patterns_for
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry
from pack_groups import DESKTOP, MODERN, PERIOD, TOOLKIT, _DESKTOP

PACK = "catalyst"

#: C4: UIKit's names and the role each stands on.
ROLES = {"UINavigationController": "navstack", "UINavigationBar": "appbar", "UISplitViewController": "split",
         "UITabBarController": "tabs", "UITableView": "list", "UITableViewCell": "listitem", "UICollectionView": "grid",
         "UICollectionViewCell": "card", "UIButton": "button", "UISwitch": "toggle", "UISlider": "slider",
         "UIStepper": "stepper", "UISegmentedControl": "segmented", "UIPageControl": "pagination",
         "UITextField": "textfield", "UITextView": "textfield", "UISearchBar": "textfield", "UILabel": "text",
         "UIImageView": "image", "UIStackView": "vstack", "UIProgressView": "progress",
         "UIActivityIndicatorView": "progress", "UIDatePicker": "datepicker", "UIPickerView": "select",
         "UIColorWell": "color", "UIAlertController": "dialog", "UIMenu": "menu", "UIToolbar": "toolbar",
         "NSToolbar": "hstack"}
#: C7: the new elements whose generic sample would show nothing of their job.
SAMPLED = ("UINavigationController", "UINavigationBar", "UISplitViewController", "UITabBarController", "UITableView",
           "UICollectionView", "UISegmentedControl", "UIPageControl", "UIPickerView", "UIAlertController", "UIMenu",
           "UIToolbar", "NSToolbar", "UIStackView", "UIColorWell")
SCREEN = '''import UIKit
UINavigationController {
  Form {
    UISwitch("Show nutrition facts", isOn: true)
    UIButton("Add to List")
  }
  .navigationTitle("Lemon Tart")
  .toolbar { UIBarButtonItem("Share", systemImage: "square.and.arrow.up") }
}
'''


def _frame(html: str) -> str:
    return re.search(r'<div class="mkd-frame"[^>]*>', html).group(0)


def _render(src: str, **options):
    res = render(src, RenderOptions(pack=PACK, **options))
    assert not res.diagnostics, [str(d) for d in res.diagnostics]
    return res.html


class CatalystPackTests(unittest.TestCase):
    """R-PACK-041 TC-1 step 1 (C1 to C5, C7) and step 2."""

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(PACK)
        cls.css = (SHARED / "packs" / PACK / "pack.css").read_text(encoding="utf-8")

    def test_identity_and_group(self):  # C1
        p = self.pack
        self.assertEqual((p["extends"], p["framework"], p["version"]),
                         ("swiftui", "Mac Catalyst · UIKit on macOS 26", "macOS 26"))
        self.assertEqual(p["modules"], ["MacCatalyst", "Catalyst", "UIKit"])
        self.assertEqual(_DESKTOP[PACK], TOOLKIT)  # not an operating system (R-PACK-008.C12)
        self.assertNotIn(PACK, MODERN + PERIOD)
        self.assertEqual(DESKTOP.index(PACK), DESKTOP.index("appkit-classic") + 1)
        for module in p["modules"]:
            res = render(f"import {module}\nText(\"x\")", RenderOptions(device="fit"))
            self.assertIn(f'data-pack="{PACK}"', res.html, module)
            self.assertEqual(res.diagnostics, [], module)

    def test_inherits_swiftui(self):  # C1, C7: its figures carry swiftui's class, so swiftui's rules apply
        html = _render('UILabel("x")', device="fit")
        self.assertIn('class="mkd-figure mkd-pack-swiftui mkd-pack-catalyst"', html)
        pack = PackRegistry().get(PACK)
        self.assertEqual([p.id for p in pack.lineage()], ["base", "swiftui", PACK])
        self.assertLessEqual(set(PackRegistry().get("swiftui").elements), set(pack.elements))
        self.assertEqual(pack.forms(), ["phone", "phone-landscape", "tablet", "tablet-portrait", "desktop", "wide"])

    def test_idioms(self):  # C2, C3, V1
        p = self.pack
        self.assertEqual((p["device"], p["chrome"]["desktop"]), ("desktop", "macos"))
        self.assertEqual((p["idioms"], p["idiom"]), ({"mac": "desktop", "pad": "tablet"}, "mac"))
        self.assertEqual(p["modifiers"]["userInterfaceIdiom"], {"attr": "idiom"})
        mac = _frame(_render(SCREEN))
        pad = _frame(_render(SCREEN + ".userInterfaceIdiom(.pad)\n"))
        self.assertIn('data-device="desktop" data-chrome="macos" data-idiom="mac"', mac)
        self.assertIn('data-device="tablet" data-chrome="macos" data-idiom="pad"', pad)
        self.assertIn("--mkd-w:1280;--mkd-h:800", pad)  # the device's window, not the iPad's
        self.assertIn('data-idiom="mac"', _frame(_render(SCREEN, device="fit")))  # the reference draws the Mac idiom
        self.assertIn('.mkd-frame[data-idiom="pad"] > .mkd-screen,', self.css)
        self.assertIn("{ zoom: 0.77; }", self.css)
        self.assertAlmostEqual(17 * 0.77, 13.09)
        # the Mac idiom's toggles are swiftui's check boxes, the iPad idiom's its switches
        swiftui = swiftui_css()
        self.assertRegex(swiftui, r'\.mkd-frame\[data-idiom="mac"\]\) \.mkd-toggle__thumb'
                                  r':not\(:where\([^{]*:not\(\[data-idiom="mac"\]\) [^{]*\) \{ display: none; \}')
        res = render(SCREEN + ".userInterfaceIdiom(.phone)\n", RenderOptions(pack=PACK))
        self.assertEqual([d.code for d in res.diagnostics], ["modifier"])
        self.assertIn('data-idiom="mac"', _frame(res.html))

    def test_elements_and_roles(self):  # C4
        for name, role in ROLES.items():
            with self.subTest(element=name):
                el = self.pack["elements"][name]
                self.assertEqual(el["role"], role)
                self.assertTrue(el.get("doc"))
        self.assertLessEqual({"plain", "grouped", "insetGrouped"}, set(self.pack["elements"]["UITableView"]["variants"]))
        self.assertLessEqual({"alert", "actionSheet"}, set(self.pack["elements"]["UIAlertController"]["variants"]))
        sheet = _render('UIAlertController("Delete?", preferredStyle: .actionSheet) { Button("Delete", role: .destructive) }',
                        device="fit")
        self.assertIn('data-variant="action-sheet"', sheet)  # UIKit's name, drawn as swiftui's action sheet
        self.assertIn('data-variant="borderedProminent"', _render('UIButton("Save").variant(.filled)', device="fit"))
        picker = self.pack["elements"]["UIPickerView"]["sample"]
        mac = _render(picker, device="fit")  # no wheel in the Mac idiom: a pop-up button
        self.assertIn('<div class="mkd-select mkd-field" data-el="UIPickerView"', mac)
        self.assertNotIn("mkd-wheel", mac)
        self.assertIn("mkd-wheel", _render(picker + "\n.userInterfaceIdiom(.pad)", device="fit"))

    def test_date_picker_per_idiom(self):  # C3: the Mac idiom has no wheels, its compact style is a date field
        for style in ("compact", "wheels", "automatic"):
            with self.subTest(style=style):
                mac = _render(f'UIDatePicker("Cook on", selection: "2026-12-18").variant(.{style})', device="fit")
                self.assertIn('data-kind="field"', mac)
                self.assertIn("12/18/2026, 9:41 AM", mac)
                self.assertNotIn("mkd-wheel", mac)
        pad = {s: _render(f'UIDatePicker("Cook on", selection: "2026-12-18").variant(.{s})\n.userInterfaceIdiom(.pad)',
                          device="fit") for s in ("compact", "wheels")}
        self.assertIn('data-kind="compact"', pad["compact"])
        self.assertIn('class="mkd-wheel"', pad["wheels"])
        self.assertIn("mkd-calendar", _render('UIDatePicker("Cook on").variant(.inline)', device="fit"))
        # SwiftUI's own name keeps swiftui's drawing in either pack
        self.assertIn("mkd-wheel", _render('DatePicker("Cook on").datePickerStyle(.wheel)', device="desktop"))

    def test_button_configurations(self):  # C4: .gray and .tinted keep their names, so each has its own fill
        for style, drawn in (("gray", "gray"), ("tinted", "tinted"), ("filled", "borderedProminent")):
            for idiom in ("", "\n.userInterfaceIdiom(.pad)"):
                with self.subTest(style=style, idiom=idiom):
                    self.assertIn(f'data-variant="{drawn}"',
                                  _render(f'UIButton("Save").variant(.{style}){idiom}', device="fit"))

    def test_samples(self):  # C7
        for name in SAMPLED:
            self.assertRegex(self.pack["elements"][name].get("sample", ""), rf"^{name}( \{{|\()", name)
        for name, el in self.pack["elements"].items():
            if "sample" in el:
                with self.subTest(element=name):
                    res = render(el["sample"], RenderOptions(pack=PACK, device="fit"))
                    self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_toolbar(self):  # C5
        with_toolbar = _render("import UIKit\nNSToolbar()\n" + SCREEN.split("\n", 1)[1])
        without = _render(SCREEN)
        self.assertIn('data-titlebar="unified"', _frame(with_toolbar))
        self.assertNotIn("data-titlebar", _frame(without))
        self.assertNotIn('data-el="NSToolbar"', with_toolbar)  # consumed by the title bar
        self.assertIn('class="mkd-navbar', without)  # the navigation bar inside the window
        res = render("import UIKit\nNSToolbar { UILabel(\"x\") }\n" + SCREEN.split("\n", 1)[1], RenderOptions(pack=PACK))
        self.assertEqual([d.code for d in res.diagnostics], ["chrome"])
        self.assertEqual(self.pack["windowToolbar"], "NSToolbar")

    def test_rules_and_notice(self):  # C7, R-PACK-018.C9, ADR-16
        self.assertNotIn("@import", self.css)
        for line in self.css.splitlines():
            if line.startswith(".mkd-"):
                self.assertTrue(line.startswith(".mkd-pack-catalyst "), line)
        swiftui = PackRegistry().get("swiftui").trademarks
        notice = self.pack["trademarks"]
        for mark in ("Mac Catalyst", "UIKit"):
            self.assertIn(mark, notice)
        for mark in re.findall(r"[A-Z][\w ]+?(?=, | and | are)", swiftui.split(" are ")[0]):
            self.assertIn(mark.strip(), notice)
        self.assertNotRegex(self.css, r"url\(\s*[\"']?https?:")
        for name, body in self.pack["glyphs"].items():
            self.assertNotIn("<image", body, name)

    def test_conformance_case(self):  # C7
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        names = {c["name"] for c in index["cases"]}
        self.assertLessEqual({"catalyst-mac-idiom", "catalyst-ipad-idiom", "pack-catalyst"}, names)
        for case in ("catalyst-mac-idiom", "catalyst-ipad-idiom"):
            body = (SHARED / "patterns" / f"{case}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, (SHARED / "conformance" / f"{case}.mockitdown").read_text(encoding="utf-8"))

    OWN = ("catalyst-mac-idiom", "catalyst-ipad-idiom", "catalyst-settings")

    def test_own_examples(self):  # C6, TC-2
        entries = _patterns_for(PACK)
        self.assertEqual([e["id"] for e in entries], list(self.OWN))
        srcs = {}
        for e in entries:
            src = (SHARED / "patterns" / e["file"]).read_text(encoding="utf-8")
            self.assertEqual(re.findall(r"^import (\w+)$", src, re.M), ["UIKit"], e["id"])
            self.assertNotRegex(src, r"https?://|@[a-z0-9-]+\.(com|org|net)\b")
            options = {k: e[k] for k in ("device", "chrome", "menubar", "app") if k in e}
            for appearance in ("light", "dark"):
                res = render(src, RenderOptions(pack=PACK, appearance=appearance, **options))
                self.assertEqual([str(d) for d in res.diagnostics], [], e["id"])
            srcs[e["id"]] = (src, res.html)
        mac, pad = srcs["catalyst-mac-idiom"], srcs["catalyst-ipad-idiom"]
        self.assertEqual(pad[0].split("\nimport UIKit", 1)[1],
                         mac[0].split("\nimport UIKit", 1)[1].rstrip("\n") + "\n.userInterfaceIdiom(.pad)\n")
        for part in ("UISplitViewController", "UITableView", "UITableViewCell", "UISwitch", "UIPickerView"):
            self.assertIn(f'data-el="{part}"', mac[1], part)
        self.assertIn('data-idiom="mac"', mac[1])
        self.assertIn('data-idiom="pad"', pad[1])
        self.assertIn('data-el="UISwitch"', srcs["catalyst-settings"][1])

    def test_site_page_nav_and_roadmap(self):  # TC-1 step 2, C6
        site = ROOT / "examples" / "site"
        page = (site / "docs" / "packs" / f"{PACK}.md").read_text(encoding="utf-8")
        at = []
        for pid in ("catalyst-mac-idiom", "catalyst-ipad-idiom"):  # one after the other
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
            at.append(page.index(body))
        self.assertLess(at[0], at[1])
        self.assertIn("77 %", page)
        nav = (site / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("        - AppKit (macOS 14): packs/appkit-classic.md\n        - Mac Catalyst: packs/catalyst.md\n", nav)
        self.assertNotIn("catalyst", (site / "docs" / "roadmap.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
