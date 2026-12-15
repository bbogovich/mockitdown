"""watchOS, visionOS and tvOS forms of the swiftui pack (R-DEV-011): TC-1 and TC-2 in the Python variant.

Built in three issues, one per platform; this module holds what all three share (C1, C9, C11) and the watch
(C2, C5, C8 and C10 for `watch`). The geometry (the content box, the case outside it, platters and the
capsule measured, no overflow) is checked by the browser tests (typescript/tests/browser/devices.spec.mjs),
the look by TC-M1.
"""

import contextlib
import io
import json
import re
import unittest

from tests.helpers import ROOT, diags, html
from mockitdown import RenderOptions, cli, render, stylesheet
from mockitdown.options import DEVICES
from mockitdown.packs import registry
from mockitdown.render.chrome import CHROME_KINDS

SHARED = ROOT.parent / "shared"
PACK = json.loads((SHARED / "packs" / "swiftui" / "pack.json").read_text(encoding="utf-8"))
FORMS = {"watch": ((208, 248), "watchos"), "vision": ((1280, 720), "visionos"), "tv": ((1920, 1080), "tvos")}
WATCH_ELEMENTS = ("WatchFace", "Complication", "SmartStack")
PROBE = ('NavigationStack {\n  List {\n    Toggle("Wi-Fi", isOn: true)\n'
         '    Picker("Size", selection: "M") { Text("S"); Text("M"); Text("L") }\n'
         '    Button("Start") {}\n    Text("Plain row")\n  }\n  .navigationTitle("Timer")\n}')


def frame_tag(markup: str) -> str:
    return re.search(r'<div class="mkd-frame"[^>]*>', markup).group(0)


class FormsTests(unittest.TestCase):
    """TC-1.1, C1: the three forms' sizes and chrome kinds; a pack without them warns (R-DEV-002.C2)."""

    def test_swiftui_defines_the_three_forms(self):
        pack = registry().get("swiftui")
        for form, (size, chrome) in FORMS.items():
            with self.subTest(form=form):
                self.assertEqual(pack.sizes[form], size)
                self.assertEqual(pack.chrome_for(form), chrome)
                self.assertIn(chrome, CHROME_KINDS)
                tag = frame_tag(html('Text("x")', pack="swiftui", device=form))
                self.assertIn(f'data-device="{form}"', tag)
                self.assertIn(f'data-chrome="{chrome}"', tag)
                self.assertIn(f"--mkd-w:{size[0]};--mkd-h:{size[1]}", tag)
                self.assertEqual(diags('Text("x")', pack="swiftui", device=form), [])
        self.assertEqual(pack.forms(), [*DEVICES, "watch", "vision", "tv"])

    def test_a_pack_without_them_warns(self):
        for form in FORMS:
            with self.subTest(form=form):
                (msg,) = diags('Text("x")', pack="mui", device=form)
                self.assertEqual(msg, f"warning [device] at ?: unknown device '{form}'; using desktop "
                                      "(known: phone, phone-landscape, tablet, tablet-portrait, desktop, wide, fit)")
                self.assertIn('data-device="desktop"', frame_tag(html('Text("x")', pack="mui", device=form)))

    def test_the_known_forms_are_the_packs(self):
        (msg,) = diags('Text("x")', pack="swiftui", device="toaster")
        self.assertIn("(known: phone, phone-landscape, tablet, tablet-portrait, desktop, wide, watch, vision, tv, fit)", msg)

    def test_the_other_forms_are_unchanged(self):  # C9
        for form, size in DEVICES.items():
            with self.subTest(form=form):
                self.assertIn(f"--mkd-w:{size[0]};--mkd-h:{size[1]}", frame_tag(html('Text("x")', pack="swiftui", device=form)))
        self.assertEqual(PACK["chrome"]["phone"], "ios")
        self.assertEqual(PACK["chrome"]["tablet"], "ipados")
        self.assertEqual(PACK["chrome"]["desktop"], "macos")

    def test_the_corpus_holds_the_forms_cases(self):  # C9, TC-2.2
        cases = {c["name"] for c in json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))["cases"]}
        self.assertLessEqual({"chrome-watchos", "chrome-visionos", "chrome-tvos", "device-swiftui-watch",
                              "chrome-swiftui-watch-tabs", "chrome-swiftui-watch-face", "diag-unknown-device-pack"}, cases)
        options = json.loads((SHARED / "conformance" / "device-swiftui-watch.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": "swiftui", "device": "watch"})


class OfferedForms(unittest.TestCase):
    """TC-1.2, C11: every place listing a pack's forms takes them from the pack."""

    def _help(self) -> str:
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.suppress(SystemExit):
            cli.main(["render", "--help"])
        return " ".join(out.getvalue().split())

    def test_command_line_help(self):
        text = self._help()
        self.assertIn("swiftui: watch, vision, tv", text)
        self.assertNotRegex(text, r"\bmui:")
        self.assertIn("watchos", text)  # --chrome lists the chrome kinds

    def test_packs_json(self):
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            cli.main(["packs", "--json"])
        rows = {r["id"]: r for r in json.loads(out.getvalue())}
        self.assertEqual(rows["swiftui"]["devices"][-3:], ["watch", "vision", "tv"])
        self.assertEqual(rows["mui"]["devices"], list(DEVICES))

    def test_reference_json_and_page(self):
        swiftui = json.loads((SHARED / "reference" / "swiftui.json").read_text(encoding="utf-8"))
        mui = json.loads((SHARED / "reference" / "mui.json").read_text(encoding="utf-8"))
        self.assertEqual([d["name"] for d in swiftui["devices"]][-3:], ["watch", "vision", "tv"])
        self.assertEqual(swiftui["devices"][-3], {"name": "watch", "size": [208, 248], "chrome": "watchos"})
        self.assertNotIn("watch", [d["name"] for d in mui["devices"]])
        page = (ROOT / "examples" / "site" / "docs" / "reference" / "swiftui.md").read_text(encoding="utf-8")
        self.assertIn("`watch` (208 × 248, watchos chrome)", page)
        self.assertNotIn("`watch`", (ROOT / "examples" / "site" / "docs" / "reference" / "mui.md").read_text(encoding="utf-8"))

    def test_gallery_and_designer_read_the_pack(self):
        gallery = (ROOT.parent / "typescript" / "pages" / "packs.js").read_text(encoding="utf-8")
        self.assertIn("ref.devices", gallery)
        inspect = (ROOT.parent / "typescript" / "src" / "design" / "inspect.ts").read_text(encoding="utf-8")
        self.assertIn("packOf(pack)?.forms()", inspect)

    def test_attribute_documentation(self):
        for page in ("installation.md", "tour.md"):
            with self.subTest(page=page):
                text = (ROOT / "examples" / "site" / "docs" / page).read_text(encoding="utf-8")
                self.assertIn("reference/index.md", text.split("`device`", 1)[1][:600])


class WatchElements(unittest.TestCase):
    """TC-1.3, C8: the watch's own elements, each with a sample rendering without a diagnostic in every form."""

    def test_listed_with_a_sample(self):
        for name in WATCH_ELEMENTS:
            with self.subTest(element=name):
                self.assertIn(name, PACK["elements"])
                self.assertTrue(PACK["elements"][name]["sample"])
        self.assertEqual(PACK["elements"]["Complication"]["variants"], ["circular", "rectangular", "corner", "inline"])

    def test_samples_render_in_every_form(self):
        pack = registry().get("swiftui")
        for name in WATCH_ELEMENTS:
            for form in [*pack.forms(), "fit"]:
                with self.subTest(element=name, form=form):
                    self.assertEqual(diags("import SwiftUI\n" + PACK["elements"][name]["sample"], device=form), [])
        for variant in PACK["elements"]["Complication"]["variants"]:
            with self.subTest(variant=variant):
                out = html(f'Complication("UV") {{ Text("3") }}.variant(.{variant})', pack="swiftui", device="watch")
                self.assertIn(f'data-el="Complication" data-variant="{variant}"', out)


class WatchForm(unittest.TestCase):
    """TC-1.4 and TC-2.1 (markup), C2, C5: the watch's chrome and the shared elements in watchOS's forms."""

    def test_chrome_draws_the_title_time_case_and_crown(self):
        out = html(PROBE, pack="swiftui", device="watch")
        status = re.search(r'<div class="mkd-chrome mkd-chrome--status" data-chrome="watchos">.*?</div>', out).group(0)
        self.assertIn('<span class="mkd-chrome__title">Timer</span>', status)
        self.assertIn('<span class="mkd-chrome__time">10:09</span>', status)
        self.assertIn('<div class="mkd-chrome mkd-chrome--case" data-chrome="watchos" aria-hidden="true">'
                      '<span class="mkd-chrome__crown"></span><span class="mkd-chrome__button"></span></div>', out)
        self.assertNotIn("http", out)

    def test_title_of_a_root_tab_view(self):
        src = ('TabView { Tab("Now", systemImage: "heart") { NavigationStack { Text("72").navigationTitle("Heart") } }\n'
               '  Tab("Week", systemImage: "calendar") { Text("x") } }')
        self.assertIn('<span class="mkd-chrome__title">Heart</span>', html(src, pack="swiftui", device="watch"))
        self.assertIn('<span class="mkd-chrome__title"></span>', html('Text("x")', pack="swiftui", device="watch"))

    def test_the_picker_is_a_wheel_on_the_watch_only(self):
        watch = html(PROBE, pack="swiftui", device="watch")
        self.assertIn('<div class="mkd-wheel" data-el="Picker" data-variant="wheel" role="listbox">'
                      '<span class="mkd-wheel__label">Size</span>', watch)
        phone = html(PROBE, pack="swiftui", device="phone")
        self.assertNotIn("mkd-wheel", phone)
        self.assertIn('data-el="Picker" data-variant="menu"', phone)
        # a style the pack does not map stays as written
        seg = 'Picker("Size", selection: "M") { Text("S"); Text("M") }.pickerStyle(.segmented)'
        self.assertNotIn("mkd-wheel", html(seg, pack="swiftui", device="watch"))
        # a written wheel keeps its iOS markup (no label)
        wheel = 'Picker("Size", selection: "M") { Text("S"); Text("M") }.pickerStyle(.wheel)'
        self.assertNotIn("mkd-wheel__label", html(wheel, pack="swiftui", device="watch"))

    def test_the_watch_is_dark_in_both_appearances(self):
        css = stylesheet(["swiftui"], minify=False)
        rule = re.search(r'\.mkd-pack-swiftui \.mkd-frame\[data-device="watch"\]\{color-scheme:dark;([^}]*)\}', css)
        self.assertIsNotNone(rule)
        self.assertIn("--mkd-bg:#000000;", rule.group(1))
        self.assertEqual(registry().get("swiftui").dark_forms, ("watch",))
        self.assertNotIn('[data-device="watch"]{color-scheme', stylesheet(["mui"], minify=False))

    def test_watch_styles(self):
        css = (SHARED / "packs" / "swiftui" / "pack.css").read_text(encoding="utf-8")
        block = css[css.index("watchOS: the watch form (R-DEV-011.C5)"):]
        for needle in ("--mkd-fs-body: 17px", "--mkd-fs-largeTitle: 40px", "border-radius: 999px",
                       ".mkd-tabs > .mkd-tabs__bar", "flex-direction: column", ".mkd-wheel__band", "var(--mkd-cell-bg)"):
            with self.subTest(needle=needle):
                self.assertIn(needle, block)
        base = (SHARED / "packs" / "base" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('.mkd-frame:where([data-chrome="watchos"])', base)


class WatchExamples(unittest.TestCase):
    """TC-2.2, C10: the gallery's watch examples after the present ones; the example site shows one."""

    def test_gallery_examples(self):
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        ids = [p["id"] for p in index if "swiftui" in p.get("packs", [])]
        self.assertEqual(ids[-2:], ["swiftui-watch-face", "swiftui-watch-workout"])
        for entry in index:
            if entry["id"] in ids[-2:]:
                with self.subTest(example=entry["id"]):
                    self.assertEqual((entry["packs"], entry["device"]), (["swiftui"], "watch"))
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    for appearance in ("light", "dark"):
                        r = render(src, RenderOptions(pack="swiftui", device="watch", appearance=appearance))
                        self.assertEqual([str(d) for d in r.diagnostics], [])

    def test_example_site_page(self):
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "swiftui.md").read_text(encoding="utf-8")
        self.assertRegex(page, r'```mockitdown[^\n]*device="watch"')
        self.assertIn("## Apple Watch", page)


if __name__ == "__main__":
    unittest.main()
