import re
import tempfile
import unittest
from pathlib import Path

from tests.helpers import diags, html
from mockitdown import RenderOptions, render, stylesheet


class EvaluateRenderTests(unittest.TestCase):
    def test_struct_component_with_slot_and_defaults(self):
        out = html('struct Card2: View {\n var title: String\n var note: String = "n/a"\n'
                   ' @ViewBuilder var content: Content\n var body: some View {\n'
                   '  VStack { Text(title); Text(note); content } } }\n'
                   'Card2(title: "Hello") { Button("Go") }')
        self.assertIn('data-component="Card2"', out)
        self.assertIn("Hello", out)
        self.assertIn("n/a", out)
        self.assertIn("mkd-button", out)

    def test_foreach_tuples_and_interpolation(self):
        out = html('VStack { ForEach([("a", 1), ("b", 2)]) { n, c in Text("\\(n)=\\(c)") } }')
        self.assertIn("a=1", out)
        self.assertIn("b=2", out)

    def test_if_and_ternary(self):
        out = html('let on = true\nVStack { if on { Text("yes") } else { Text("no") }; Text(on ? "T" : "F") }')
        self.assertIn("yes", out)
        self.assertNotIn(">no<", out)
        self.assertIn(">T<", out)

    def test_modifiers_become_style_and_data(self):
        out = html('Text("x").font(.title).foregroundStyle(.red).padding(.horizontal, 8).id("t").ref("UC-1")')
        self.assertIn('data-font="title"', out)
        self.assertIn("var(--mkd-color-red)", out)
        self.assertIn("padding-left:calc(8 * var(--u))", out)
        self.assertIn('data-mkd-id="t"', out)
        self.assertIn('data-ref="UC-1"', out)

    def test_navigation_title_and_toolbar(self):
        out = html('NavigationStack { List { Text("a") }.navigationTitle("Inbox")'
                   '.toolbar { ToolbarItem(placement: .topBarLeading) { Button("Edit") } } }')
        self.assertIn('mkd-navbar__large">Inbox', out)
        self.assertIn('mkd-navbar__leading"><span class="mkd-button"', out)

    def test_tabview_with_tabitems(self):
        out = html('TabView { Text("A").tabItem { Label("Home", systemImage: "house") }\n'
                   'Text("B").tabItem { Label("Me", systemImage: "person") } }')
        self.assertEqual(out.count("mkd-tabs__tab"), 2)
        self.assertIn('aria-selected="true"><span class="mkd-tabs__icon">', out)

    def test_alert_modifier_becomes_overlay(self):
        out = html('Text("x").alert("Delete?", isPresented: true) { Button("Cancel") } message: { Text("Gone") }')
        self.assertIn('mkd-layer" data-kind="alert"', out)
        self.assertIn("Delete?", out)

    def test_unknown_element_is_an_error_but_renders(self):
        r = render('VStack { Bogus("x") }')
        self.assertFalse(r.ok)
        self.assertIn("mkd-unknown", r.html)
        self.assertIn("mkd-error", r.html)

    def test_unknown_modifier_is_a_warning(self):
        self.assertTrue(any("unknown modifier" in d for d in diags('Text("x").sparkle()')))

    def test_syntax_error_renders_error_block(self):
        r = render('VStack {')
        self.assertFalse(r.ok)
        self.assertTrue(r.html.startswith('<div class="mkd-error"'))

    def test_options_and_screen_directive(self):
        out = html('@Screen(title: "Inbox", id: "S-1", device: .phone, appearance: .both)\nText("x")')
        self.assertEqual(out.count('class="mkd-frame"'), 2)
        self.assertIn("S-1 · Inbox", out)
        out = html('@Screen(device: .phone)\nText("x")', device="desktop", appearance="dark")
        self.assertIn('data-device="desktop"', out)
        self.assertIn('data-appearance="dark"', out)

    def test_spec_deviations_fixed(self):
        out = html('let p = ("a", "b")\nText(p.1).onTapGesture { undefinedThing.toggle() }')
        self.assertIn(">b<", out)
        out = html('@Screen(device: .phone)\nText("x")', default_device="desktop")
        self.assertIn('data-device="phone"', out)

    def test_elements_table(self):
        out = html('Button("Go").id("go").ref("UC-1")', elements=True)
        self.assertIn('<table class="mkd-elements">', out)
        self.assertIn("UC-1", out)

    def test_imports_and_assets(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d)
            (p / "lib").mkdir()
            (p / "lib" / "rows.mockitdown").write_text('struct Hello: View { var body: some View { Text("hi") } }')
            (p / "pic.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"/>')
            out = html('import "lib/rows"\nVStack { Hello(); Image("pic.svg") }',
                       imports={"": str(p)}, asset_paths=(p,))
            self.assertIn(">hi<", out)
            self.assertIn('src="data:image/svg+xml;base64,', out)
            r = render('import "nope"\nText("x")', RenderOptions(imports={"": str(p)}))
            self.assertTrue(any("cannot find import" in str(e) for e in r.errors))
            r = render('Image("../../etc/passwd")', RenderOptions(asset_paths=(p,)))
            self.assertNotIn("data:", r.html)

    def test_text_is_escaped(self):
        out = html('Text("<script>alert(1)</script>")')
        self.assertNotIn("<script>", out)
        out = html('Text("x").foregroundStyle("red;background:url(x)")')
        self.assertNotIn("url(x)", out)

    def test_stylesheet_scales_and_scopes(self):
        css = stylesheet(["base"])
        self.assertIn("calc(16 * var(--u))", css)
        self.assertIn('[data-md-color-scheme="slate"] .mkd-pack-base .mkd-frame[data-appearance="auto"]', css)

    def test_a_grid_names_the_columns_its_mockup_fixes(self):  # R-PACK-008 C46: the sheet cannot count them otherwise
        def columns(grid: str) -> list[str]:
            return re.findall(r'class="mkd-grid"[^>]*? data-columns="(\d+)"', html(grid + ' { Text("a") }'))
        self.assertEqual(columns("Grid(columns: 3)"), ["3"])
        self.assertEqual(columns("Grid(columns: [GridItem(.flexible()), GridItem(.fixed(80))])"), ["2"])
        self.assertEqual(columns("Grid(columns: [GridItem(.adaptive(minimum: 80))])"), [])
        self.assertEqual(columns("Grid"), [])
        self.assertIn('data-columns="2"', html('Grid { GridRow { Text("a"); Text("b") }; GridRow { Text("c") } }'))


class CollectionMethodTests(unittest.TestCase):
    def test_contains_and_prefix(self):
        out = html('let xs = ["a", "b"]\nVStack { if xs.contains("b") { Text("has-b") }; '
                   'if xs.contains("z") { Text("has-z") }; if "hello".hasPrefix("he") { Text("pre") } }')
        self.assertIn("has-b", out)
        self.assertNotIn("has-z", out)
        self.assertIn("pre", out)

    def test_table_sees_rows_inside_groups(self):
        out = html('Table { Group { TableColumn("Name") }; Group { TableRow { Text("Ana") } } }')
        self.assertIn("Name", out)
        self.assertIn("Ana", out)

    def test_badge_count_one_is_not_a_dot(self):
        out = html("Badge(count: 1)")
        self.assertIn('mkd-badge__label">1<', out)
        self.assertNotIn('data-dot="true"', out)

    def test_chart_top_tick_covers_the_maximum(self):
        from mockitdown.render.charts import nice_ticks
        self.assertGreaterEqual(nice_ticks(0, 23600)[-1], 23600)
        self.assertEqual(nice_ticks(0, 100), [0, 25, 50, 75, 100])

    def test_empty_text_keeps_a_line(self):
        self.assertIn("&#160;", html('VStack { Text("a"); Text(""); Text("b") }'))



# R-IMP-009 TC-1: a layout template with slots (C1-C5). The expected values are written by hand.
APP_SHELL = (
    'struct AppShell: View {\n'
    '  var title = "App"\n'
    '  @ViewBuilder var sidebar: some View = Text("Nav")\n'
    '  @ViewBuilder var toolbar: (some View)?\n'
    '  @ViewBuilder var content: some View\n'
    '  var body: some View { HStack { sidebar; VStack { Text(title); toolbar; content } } }\n'
    '}\n')


def _texts(out: str) -> list[str]:
    import re
    return re.findall(r'data-el="Text"[^>]*>([^<]*)<', out)


class TemplateSlotTests(unittest.TestCase):
    """R-IMP-009 TC-1: components as templates (C1-C5)."""

    def test_labelled_view_argument_fills_a_slot(self):  # TC-1 step 1 (C3, C4)
        r = render(APP_SHELL + 'AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }')
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertEqual(_texts(r.html), ["Nav", "Orders", "Table"])
        self.assertEqual(r.html.count('data-el="Button"'), 1)
        self.assertLess(r.html.index("Orders"), r.html.index('data-el="Button"'))
        self.assertLess(r.html.index('data-el="Button"'), r.html.index("Table"))

    def test_labelled_closure_and_trailing_closure_replace_a_default(self):  # TC-1 step 2 (C4)
        for call in ('AppShell(sidebar: { Text("Mine") }) { Text("Table") }',
                     'AppShell { Text("Table") } sidebar: { Text("Mine") }'):
            with self.subTest(call=call):
                r = render(APP_SHELL + call)
                self.assertEqual([str(d) for d in r.diagnostics], [])
                self.assertEqual(_texts(r.html), ["Mine", "App", "Table"])

    def test_unfilled_slots_show_their_default_or_nothing(self):  # TC-1 step 3 (C1, C2)
        for src in (APP_SHELL + 'AppShell { Text("Table") }',
                    APP_SHELL + 'VStack { AppShell { Text("Table") } }'):
            with self.subTest(src=src[-40:]):
                r = render(src)
                self.assertEqual([str(d) for d in r.diagnostics], [])
                self.assertEqual(_texts(r.html), ["Nav", "App", "Table"])
                self.assertNotIn('data-el="Button"', r.html)

    def test_optional_slot_in_a_nested_struct(self):  # TC-1 step 3 (C2: outside a preview)
        src = APP_SHELL + ('struct Page: View {\n  var body: some View { AppShell { Text("Inner") } }\n}\n'
                           'Page()')
        r = render(src)
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertEqual(_texts(r.html), ["Nav", "App", "Inner"])

    def test_default_slot_reads_the_bound_title(self):  # TC-1 step 4 (C1: struct scope)
        src = ('struct Shell: View {\n  var title = "App"\n'
               '  @ViewBuilder var sidebar: some View = Text("Menu of \\(title)")\n'
               '  @ViewBuilder var content: some View\n'
               '  var body: some View { VStack { sidebar; content } }\n}\n'
               'let title = "caller"\nShell(title: "Orders") { Text(title) }')
        r = render(src)
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertEqual(_texts(r.html), ["Menu of Orders", "caller"])

    def test_labelled_view_arguments_take_any_view_expression(self):  # TC-1 (C3)
        src = APP_SHELL + ('let label = "Go"\n'
                           'VStack {\n'
                           '  AppShell(toolbar: "Plain") { Text("a") }\n'
                           '  AppShell(toolbar: Text(label).bold()) { Text("b") }\n'
                           '  AppShell(toolbar: true ? Text("yes") : Text("no")) { Text("c") }\n'
                           '}')
        r = render(src)
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertEqual(_texts(r.html), ["Nav", "App", "Plain", "a", "Nav", "App", "Go", "b",
                                          "Nav", "App", "yes", "c"])

    def test_forwarded_slot_through_another_template(self):  # TC-1 (C3, C4)
        src = APP_SHELL + ('struct Orders: View {\n  @ViewBuilder var actions: (some View)?\n'
                           '  var body: some View { AppShell(title: "Orders", toolbar: actions) { Text("Table") } }\n}\n'
                           'VStack { Orders(actions: Button("New")); Orders() }')
        r = render(src)
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertEqual(_texts(r.html), ["Nav", "Orders", "Table", "Nav", "Orders", "Table"])
        self.assertEqual(r.html.count('data-el="Button"'), 1)

    def test_slots_do_not_open_a_path_around_self_embedding(self):  # R-EVAL-005.C10 with slots
        for decl, cycle in (
                ('struct A: View {\n  @ViewBuilder var content: some View\n'
                 '  var body: some View { VStack { content; A { Text("x") } } }\n}', "A → A"),
                ('struct A: View {\n  @ViewBuilder var side: some View = B()\n'
                 '  @ViewBuilder var content: some View\n  var body: some View { side }\n}\n'
                 'struct B: View {\n  var body: some View { A { Text("x") } }\n}', "A → B → A"),
                ('struct A: View {\n  @ViewBuilder var content: some View\n  var body: some View { content }\n}\n'
                 'struct B: View {\n  var body: some View { A(content: B()) }\n}', "B → B"),
        ):
            with self.subTest(cycle=cycle):
                first = cycle.split(" → ")[0]
                call = f'{first} {{ Text("x") }}' if first == "A" else f"{first}()"
                r = render(decl + f'\nVStack {{ {call}; Text("after") }}')
                self.assertEqual([d.message for d in r.diagnostics if d.code == "recursion"],
                                 [f"struct {first} uses itself ({cycle})"])
                self.assertEqual(_texts(r.html), ["after"])

    def test_a_slot_filled_with_the_struct_itself_is_finite(self):  # R-EVAL-005.C10: caller-side nesting
        src = ('struct Box: View {\n  @ViewBuilder var content: some View\n'
               '  var body: some View { VStack { content } }\n}\n'
               'Box { Box { Text("deep") } }')
        r = render(src)
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertEqual(_texts(r.html), ["deep"])

    def test_conformance_case(self):  # TC-1 step 5 (C5)
        import json
        conf = Path(__file__).resolve().parents[2] / "shared" / "conformance"
        names = [c["name"] for c in json.loads((conf / "index.json").read_text(encoding="utf-8"))["cases"]]
        self.assertIn("template-slots", names)
        self.assertIn("diag-template-slots", names)
        source = (conf / "template-slots.mockitdown").read_text(encoding="utf-8")
        self.assertIn('AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }', source)
        self.assertIn('AppShell { Text("Table") }', source)
        self.assertEqual(json.loads((conf / "template-slots.diag.json").read_text(encoding="utf-8"))["diagnostics"],
                         [])
        out = (conf / "template-slots.html").read_text(encoding="utf-8")
        self.assertEqual(_texts(out), ["Nav", "Orders", "Table", "Nav", "App", "Table"])
        self.assertEqual(out.count('data-el="Button"'), 1)
        # A call's diagnostics sit at its opening parenthesis or brace (as diag-errors-shown's do).
        expected = [
            {"severity": "error", "code": "argument", "message": "missing argument 'content' for struct Panel",
             "line": 12, "col": 8, "source": ""},
            {"severity": "warning", "code": "argument", "message": "struct Panel has no property 'footer'",
             "line": 13, "col": 9, "source": ""},
            {"severity": "warning", "code": "argument",
             "message": "struct Caption has no view property for a trailing closure",
             "line": 14, "col": 10, "source": ""},
        ]
        got = json.loads((conf / "diag-template-slots.diag.json").read_text(encoding="utf-8"))["diagnostics"]
        self.assertEqual(got, expected)


if __name__ == "__main__":
    unittest.main()
