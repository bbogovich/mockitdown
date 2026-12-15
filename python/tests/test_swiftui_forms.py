"""watchOS, visionOS and tvOS forms of the swiftui pack (R-DEV-011): TC-1 and TC-2 in the Python variant.

Built in three issues, one per platform; this module holds what all three share (C1, C9, C11), the watch
(C2, C5, C8 and C10 for `watch`), visionOS (C3, C6, C8 and C10 for `vision`) and tvOS (C4, C7, C8 and C10 for `tv`). The geometry (the content box, the case outside it, platters and the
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
VISION_ELEMENTS = ("Ornament", "VolumeView")
TV_ELEMENTS = ("Shelf", "PosterCard", "TopShelf")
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
                              "chrome-swiftui-watch-tabs", "chrome-swiftui-watch-face", "diag-unknown-device-pack",
                              "device-swiftui-vision", "chrome-swiftui-vision-split", "chrome-swiftui-vision-home",
                              "chrome-swiftui-vision-ornaments"}, cases)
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
        self.assertIn("watch", registry().get("swiftui").dark_forms)
        self.assertNotIn('[data-device="watch"]{color-scheme', stylesheet(["mui"], minify=False))

    def test_the_title_and_background_of_the_page_shown(self):
        """C2, C26, C28: a NavigationSplitView shows its sidebar, a TabView its selected page."""
        split = ('NavigationSplitView { List { Text("Heron") }.navigationTitle("Fleet")'
                 '.containerBackground(.blue.gradient, for: .navigation) } detail: { Text("x").navigationTitle("Heron") }')
        out = html(split, pack="swiftui", device="watch")
        self.assertIn('<span class="mkd-chrome__title">Fleet</span>', out)
        self.assertIn('style="--mkd-w:208;--mkd-h:248;--mkd-container-bg:var(--mkd-color-blue)"', frame_tag(out))
        self.assertEqual(diags(split, pack="swiftui", device="watch"), [])
        self.assertNotIn("--mkd-container-bg", html(split, pack="swiftui", device="phone"))
        tabs = ('TabView(selection: "B") { Tab("A", systemImage: "heart") { NavigationStack { Text("a").navigationTitle("One") } }\n'
                '  Tab("B", systemImage: "heart") { NavigationStack { Text("b").navigationTitle("Two") } } }')
        self.assertIn('<span class="mkd-chrome__title">Two</span>', html(tabs, pack="swiftui", device="watch"))
        self.assertNotIn("--mkd-container-bg", html(tabs, pack="swiftui", device="watch"))

    def test_gauges_and_hands_only_at_watch(self):
        """C29: a gauge's value, its Gradient's colours and the infograph's hands reach the watch's stylesheet alone."""
        src = ('WatchFace("3:40") { Complication("AQI") { Gauge(value: 0.25, label: "AQI").gaugeStyle(.accessoryCircular)'
               '.tint(Gradient(colors: [.green, .red])) } }.variant(.infograph)')
        out = html(src, pack="swiftui", device="watch")
        self.assertIn("--mkd-hour:110.0deg;--mkd-minute:240deg", out)
        self.assertIn("--mkd-gauge:0.2500;--mkd-accent:var(--mkd-color-green);--mkd-gauge-stops:"
                      "var(--mkd-color-green) calc(var(--mkd-g0) + 0.0000 * var(--mkd-gs)), "
                      "var(--mkd-color-red) calc(var(--mkd-g0) + 1.0000 * var(--mkd-gs))", out)
        self.assertEqual(PACK["elements"]["WatchFace"]["variants"], ["modular", "infograph"])
        for form in ("phone", "tablet", "desktop", "vision", "tv"):
            other = html(src, pack="swiftui", device=form)
            self.assertNotIn("--mkd-gauge", other)
            self.assertNotIn("--mkd-hour", other)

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
        at = ids.index("swiftui-watch-face")
        self.assertEqual(ids[at:at + 2], ["swiftui-watch-face", "swiftui-watch-workout"])
        self.assertLess(ids.index("swiftui-ipad-desktop"), at)
        for entry in index:
            if entry["id"] in ids[at:at + 2]:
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



class VisionElements(unittest.TestCase):
    """TC-1.3, C8: visionOS's own elements, each with a sample rendering without a diagnostic in every form."""

    def test_listed_with_a_sample(self):
        for name in VISION_ELEMENTS:
            with self.subTest(element=name):
                self.assertIn(name, PACK["elements"])
                self.assertTrue(PACK["elements"][name]["sample"])
        self.assertEqual(PACK["elements"]["Ornament"]["variants"], ["bottom", "top", "leading", "trailing"])

    def test_samples_render_in_every_form(self):
        pack = registry().get("swiftui")
        for name in VISION_ELEMENTS:
            for form in [*pack.forms(), "fit"]:
                with self.subTest(element=name, form=form):
                    self.assertEqual(diags("import SwiftUI\n" + PACK["elements"][name]["sample"], device=form), [])
        out = html('Ornament { Button("Play", systemImage: "play.fill") {} }', pack="swiftui", device="vision")
        self.assertIn('<div class="mkd-hstack" data-el="Ornament" data-variant="bottom">', out)


VISION_PROBE = ('TabView {\n  Tab("Library", systemImage: "photo") {\n    NavigationStack {\n      List {\n'
                '        Toggle("Wi-Fi", isOn: true)\n        Button("Start") {}\n        TextField("Search", text: "")\n'
                '      }\n      .navigationTitle("Photos")\n      .toolbar {\n'
                '        ToolbarItem(placement: .bottomOrnament) { Button("Years") {} }\n      }\n    }\n  }\n'
                '  Tab("Albums", systemImage: "rectangle.stack") { Text("Albums") }\n}')


class VisionForm(unittest.TestCase):
    """TC-1.4 and TC-2.1 (markup), C3, C6: visionOS chrome and the shared elements in visionOS's forms."""

    def test_chrome_draws_the_room_and_the_window_bar(self):
        out = html(VISION_PROBE, pack="swiftui", device="vision")
        frame = out[out.index('<div class="mkd-frame"'):]
        room = '<div class="mkd-chrome mkd-chrome--room" data-chrome="visionos" aria-hidden="true"></div>'
        bar = ('<div class="mkd-chrome mkd-chrome--windowbar" data-chrome="visionos" aria-hidden="true">'
               '<span class="mkd-chrome__close"></span><span class="mkd-chrome__grabber"></span></div>')
        self.assertLess(frame.index(room), frame.index('<div class="mkd-screen">'))   # behind the window
        self.assertGreater(frame.index(bar), frame.index('<div class="mkd-screen">'))  # below it
        self.assertNotIn("http", out)
        self.assertNotIn("mkd-chrome--status", out)

    def test_bottom_ornament_is_the_bottom_toolbar(self):
        out = html(VISION_PROBE, pack="swiftui", device="vision")
        self.assertRegex(out, r'<div class="mkd-bottombar"><span class="mkd-button" data-el="Button" role="button">'
                              r'<span class="mkd-button__label">Years</span>')
        self.assertNotRegex(out, r'mkd-navbar__trailing"><span class="mkd-button"')

    def test_the_window_is_glass_in_both_appearances(self):
        css = stylesheet(["swiftui"], minify=False)
        rule = re.search(r'\.mkd-pack-swiftui \.mkd-frame\[data-device="vision"\]\{color-scheme:dark;([^}]*)\}', css)
        self.assertIsNotNone(rule)
        self.assertIn("--mkd-fg:#ffffff;", rule.group(1))
        self.assertEqual(registry().get("swiftui").dark_forms, ("watch", "vision"))

    def test_vision_styles(self):
        css = (SHARED / "packs" / "swiftui" / "pack.css").read_text(encoding="utf-8")
        block = css[css.index("visionOS: the vision form (R-DEV-011.C6)"):]
        for needle in (".mkd-tabs > .mkd-tabs__bar", ".mkd-bottombar", "backdrop-filter", '[data-col="sidebar"]',
                       ".mkd-textfield", "--mkd-fs-largeTitle: 29px"):
            with self.subTest(needle=needle):
                self.assertIn(needle, block)
        base = (SHARED / "packs" / "base" / "pack.css").read_text(encoding="utf-8")
        for needle in ('.mkd-frame:where([data-chrome="visionos"])', ".mkd-chrome--room", ".mkd-chrome--windowbar"):
            with self.subTest(needle=needle):
                self.assertIn(needle, base)
        self.assertNotIn("url(http", base)


class VisionExamples(unittest.TestCase):
    """TC-2.2, C10: the gallery's visionOS examples after the watch's; the example site shows one."""

    def test_gallery_examples(self):
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        ids = [p["id"] for p in index if "swiftui" in p.get("packs", [])]
        at = ids.index("swiftui-vision-browser")
        self.assertEqual(ids[at:at + 2], ["swiftui-vision-browser", "swiftui-vision-home"])
        self.assertLess(ids.index("swiftui-watch-workout"), at)
        for entry in index:
            if entry["id"] in ids[at:at + 2]:
                with self.subTest(example=entry["id"]):
                    self.assertEqual((entry["packs"], entry["device"]), (["swiftui"], "vision"))
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    for appearance in ("light", "dark"):
                        r = render(src, RenderOptions(pack="swiftui", device="vision", appearance=appearance))
                        self.assertEqual([str(d) for d in r.diagnostics], [])
        browser = (SHARED / "patterns" / "swiftui-vision-browser.mockitdown").read_text(encoding="utf-8")
        self.assertIn("TabView", browser)
        self.assertIn(".bottomOrnament", browser)
        self.assertIn("HomeGrid", (SHARED / "patterns" / "swiftui-vision-home.mockitdown").read_text(encoding="utf-8"))

    def test_example_site_page(self):
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "swiftui.md").read_text(encoding="utf-8")
        self.assertRegex(page, r'```mockitdown[^\n]*device="vision"')
        self.assertIn("## Apple Vision Pro", page)


class TvElements(unittest.TestCase):
    """TC-1.3, C8: tvOS's own elements, each with a sample rendering without a diagnostic in every form."""

    def test_listed_with_a_sample(self):
        for name in TV_ELEMENTS:
            with self.subTest(element=name):
                self.assertIn(name, PACK["elements"])
                self.assertTrue(PACK["elements"][name]["sample"])
        self.assertEqual(PACK["elements"]["PosterCard"]["variants"], ["poster", "landscape"])

    def test_samples_render_in_every_form(self):
        pack = registry().get("swiftui")
        for name in TV_ELEMENTS:
            for form in [*pack.forms(), "fit"]:
                with self.subTest(element=name, form=form):
                    self.assertEqual(diags("import SwiftUI\n" + PACK["elements"][name]["sample"], device=form), [])
        out = html('PosterCard("Dune") { Image(systemName: "moon") }', pack="swiftui", device="tv")
        self.assertIn('<div class="mkd-card" data-el="PosterCard" data-variant="poster">', out)


TV_PROBE = ('TabView {\n  Tab("Watch Now", systemImage: "play") {\n    VStack {\n      HStack(spacing: 40) {\n'
            '        PosterCard("One") { Image(systemName: "moon") }\n'
            '        PosterCard("Two") { Image(systemName: "star") }.focused()\n'
            '        PosterCard("Three") { Image(systemName: "sun.max") }\n      }\n'
            '      List { Toggle("Subtitles", isOn: true); Button("Sign In") {} }\n    }\n  }\n'
            '  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }\n}')


class TvForm(unittest.TestCase):
    """TC-1.4 (markup and styles), C4, C7: tvOS chrome is the full screen in its safe area; .focused() marks
    exactly the view carrying it."""

    def test_chrome_draws_no_window_or_status_bar(self):
        out = html(TV_PROBE, pack="swiftui", device="tv")
        self.assertNotIn("mkd-chrome", out)
        self.assertIn('data-device="tv" data-chrome="tvos"', out)
        self.assertNotIn("http", out)

    def test_focused_marks_exactly_its_view(self):
        out = html(TV_PROBE, pack="swiftui", device="tv")
        self.assertEqual(out.count('data-state="focused"'), 1)
        self.assertIn('data-el="PosterCard" data-variant="poster" data-state="focused"', out)
        self.assertEqual(PACK["modifiers"]["focused"], {"attr": "state", "value": "focused"})
        # the same markup on a phone: the state is the view's, the look the form's
        self.assertIn('data-state="focused"', html(TV_PROBE, pack="swiftui", device="phone"))

    def test_the_tv_follows_the_appearance(self):
        self.assertNotIn("tv", registry().get("swiftui").dark_forms)
        css = stylesheet(["swiftui"], minify=False)
        self.assertNotRegex(css, r'\[data-device="tv"\]\{color-scheme:dark')

    def test_tv_styles(self):
        css = (SHARED / "packs" / "swiftui" / "pack.css").read_text(encoding="utf-8")
        block = css[css.index("tvOS: the tv form (R-DEV-011.C7)"):]
        for needle in ("--mkd-fs-body: 29px", "--mkd-fs-title: 76px", "--mkd-fs-title2: 57px", "--mkd-fs-title3: 48px",
                       "--mkd-fs-headline: 38px", '[data-state="focused"]', "transform: scale(var(--tv-scale))",
                       "box-shadow: var(--tv-focus-shadow)", ".mkd-tabs__bar", "top: calc(46px - var(--mkd-safe-y))",
                       "height: 68px", '.mkd-scroll[data-axis="horizontal"]',
                       # as Apple's pictures show it (#191): the words of a Toggle from the source, the focus's light
                       ".mkd-toggle:has(> .mkd-toggle__state)::after { display: none; }", "--tv-focus-light: linear-gradient("):
            with self.subTest(needle=needle):
                self.assertIn(needle, block)
        self.assertNotIn(".mkd-tabs__icon { display: none; }", block)
        light, dark = PACK["tokens"]["light"], PACK["tokens"]["dark"]
        for token in ("tv-wallpaper", "tv-home-fg", "tv-home-dock", "tv-home-edge", "tv-home-shadow"):   # C30
            with self.subTest(token=token):
                self.assertNotEqual(light[token], dark[token])
        base = (SHARED / "packs" / "base" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('.mkd-frame:where([data-chrome="tvos"])', base)
        self.assertIn("--mkd-safe-y: 60px; --mkd-safe-x: 80px;", base)
        self.assertIn('.mkd-frame:where([data-chrome="tvos"]) > .mkd-screen { padding: var(--mkd-safe-y) var(--mkd-safe-x); }', base)
        system = (SHARED / "packs" / "_partials" / "apple-system.css").read_text(encoding="utf-8")
        for name in TV_ELEMENTS:
            with self.subTest(element=name):
                self.assertIn(f'[data-el="{name}"]', system)
        self.assertNotIn("url(http", system)


class TvExamples(unittest.TestCase):
    """TC-2.2, C10: the gallery's tvOS examples after the visionOS ones; the example site shows one; the roadmap's
    row for the forms is gone."""

    def test_gallery_examples(self):
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        ids = [p["id"] for p in index if "swiftui" in p.get("packs", [])]
        at = ids.index("swiftui-tv-home")
        self.assertEqual(ids[at:at + 2], ["swiftui-tv-home", "swiftui-tv-player-library"])
        self.assertLess(ids.index("swiftui-vision-home"), at)
        for entry in index:
            if entry["id"] in ids[at:at + 2]:
                with self.subTest(example=entry["id"]):
                    self.assertEqual((entry["packs"], entry["device"]), (["swiftui"], "tv"))
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    self.assertEqual(src.count(".focused()"), 1)
                    for appearance in ("light", "dark"):
                        r = render(src, RenderOptions(pack="swiftui", device="tv", appearance=appearance))
                        self.assertEqual([str(d) for d in r.diagnostics], [])
        home = (SHARED / "patterns" / "swiftui-tv-home.mockitdown").read_text(encoding="utf-8")
        self.assertIn("TopShelf", home)
        self.assertIn("HomeGrid", home)
        library = (SHARED / "patterns" / "swiftui-tv-player-library.mockitdown").read_text(encoding="utf-8")
        self.assertIn("Shelf(", library)
        self.assertIn("PosterCard", library)

    def test_corpus_cases(self):
        cases = {c["name"] for c in json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))["cases"]}
        self.assertLessEqual({"device-swiftui-tv", "chrome-swiftui-tv-shelf", "chrome-swiftui-tv-home"}, cases)

    def test_example_site_page_and_roadmap(self):
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "swiftui.md").read_text(encoding="utf-8")
        self.assertRegex(page, r'```mockitdown[^\n]*device="tv"')
        self.assertIn("## Apple TV", page)
        roadmap = (ROOT / "examples" / "site" / "docs" / "roadmap.md").read_text(encoding="utf-8")
        self.assertNotIn("tvOS", roadmap)
        self.assertNotIn("visionOS", roadmap)


if __name__ == "__main__":
    unittest.main()
