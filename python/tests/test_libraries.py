"""Libraries of components (R-IMP-007, R-IMP-004, R-EVAL-003.C1): library names, `import … as`, qualified
references `L.Name`, unqualified resolution, ambiguity, precedence, and self-embedding through qualified
names. The TypeScript unit tests (`typescript/tests/unit/libraries.test.ts`) use the same sources.

Each test names the test case (TC-n) and the clauses it verifies; expected values are written by hand.
"""

import tempfile
import unittest
from pathlib import Path

from tests.helpers import ROOT  # noqa: F401  (puts src/ on sys.path)
from mockitdown import render


def struct(name, body):
    return f'struct {name}: View {{\n  var body: some View {{ {body} }}\n}}\n'


def text(name, content):
    return struct(name, f'Text("{content}")')


#: The libraries of R-IMP-007.TC-1, relative to the temporary directory.
FILES = {
    "acme/cards.mockitdown": text("Card", "acme card") + text("Row", "acme row") + struct("Panel", "VStack { Card() }"),
    "contoso/cards.mockitdown": text("Card", "contoso card"),
    "@vendor/kit.mockitdown": text("Chip", "chip"),
    "my-lib/x.mockitdown": text("Tag", "tag"),
    "acme/more.mockitdown": 'import "contoso/cards"\n' + text("Badge", "acme badge"),
    "contoso/wrap.mockitdown": struct("Card", 'VStack { Text("wrap"); acme.Card() }'),
    "acme/loop.mockitdown": struct("Loop", "VStack { acme.Loop() }"),
    "acme/ping.mockitdown": struct("Ping", "VStack { contoso.Pong() }"),
    "contoso/pong.mockitdown": struct("Pong", "VStack { acme.Ping() }"),
    "ui/a.mockitdown": text("Card", "ui a"),
    "ui/b.mockitdown": text("Card", "ui b"),
    "Badge/kit.mockitdown": text("Ribbon", "lib ribbon"),
    "Badge/other.mockitdown": text("Other", "other"),
    "Font/kit.mockitdown": text("Title", "font title"),
}


def walk(views):
    for v in views:
        yield v
        yield from walk(v.children)
        for slot in v.slots.values():
            yield from walk(slot)


class LibraryTest(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self._tmp.name).resolve()
        for name, src in FILES.items():
            p = self.dir / name
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_text(src, encoding="utf-8")

    def tearDown(self):
        self._tmp.cleanup()

    def render(self, src, **kw):
        return render(src, source_path=self.dir / "page.mockitdown", imports={"": str(self.dir)}, **kw)

    def texts(self, r):
        return [v.attrs.get("content") for v in walk(r.screen.views) if v.name == "Text"]

    def diags(self, r):
        return [f"{d.severity.value} [{d.code}] {d.location.line}:{d.location.col} {d.message}" for d in r.diagnostics]


class LibraryNameTests(LibraryTest):
    """R-IMP-007 TC-1."""

    def test_qualified_calls_render_their_own_bodies(self):  # TC-1 (1: C1, C4)
        r = self.render('import "acme/cards"\nimport "contoso/cards"\nimport "@vendor/kit"\n'
                        'VStack {\n  acme.Card()\n  contoso.Card()\n  vendor.Chip()\n}')
        self.assertEqual(self.diags(r), [])
        self.assertEqual(self.texts(r), ["acme card", "contoso card", "chip"])

    def test_an_alias_names_the_library(self):  # TC-1 (1: C1)
        r = self.render('import "acme/cards"\nimport "contoso/cards" as Co\nVStack {\n  Co.Card()\n  contoso.Card()\n}')
        self.assertEqual(self.texts(r), ["contoso card"])
        # `contoso` names no library now: an unknown name, as for any lower-case receiver.
        self.assertEqual(self.diags(r), ["error [unknown] 5:3 unknown view or variable 'contoso'",
                                         "warning [modifier] 5:11 unknown modifier .Card() is ignored"])

    def test_an_unqualified_name_declared_twice_is_ambiguous(self):  # TC-1 (2: C5, C6)
        r = self.render('import "acme/cards"\nimport "contoso/cards"\nVStack {\n  Card()\n  Row()\n  acme.Panel()\n}')
        self.assertEqual(self.diags(r), ["error [import] 4:7 'Card' is ambiguous: declared by libraries acme, contoso; "
                                         "write acme.Card or contoso.Card"])
        self.assertEqual(self.texts(r), ["acme row", "acme card"])  # Row is acme's; Panel uses acme's Card
        self.assertIn('<div class="mkd-unknown" data-el="Card">', r.html)

    def test_a_missing_qualified_component(self):  # TC-1 (3: C4)
        r = self.render('import "acme/cards"\nacme.Nope { Text("in") }')
        self.assertEqual(self.diags(r), ["error [unknown] 2:11 library 'acme' has no component 'Nope'"])
        self.assertIn('data-el="acme.Nope"', r.html)
        self.assertEqual(self.texts(r), ["in"])

    def test_a_library_name_that_is_not_an_identifier(self):  # TC-1 (3: C2)
        r = self.render('import "my-lib/x"\nTag()')
        self.assertEqual(self.diags(r), ["warning [import] 1:1 library name of 'my-lib/x' is not an identifier; "
                                         "import it with `as`"])
        self.assertEqual(self.texts(r), ["tag"])
        r = self.render('import "my-lib/x" as mine\nmine.Tag()')
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["tag"]))

    def test_nested_imports_keep_their_libraries(self):  # TC-1 (4: C3, C7)
        r = self.render('import "acme/cards"\nimport "acme/more"\n'
                        'VStack {\n  acme.Card()\n  acme.Badge()\n  contoso.Card()\n  Badge()\n  Card()\n}')
        self.assertEqual(self.texts(r), ["acme card", "acme badge", "contoso card", "acme badge"])
        self.assertEqual(self.diags(r), ["error [import] 8:7 'Card' is ambiguous: declared by libraries acme, contoso; "
                                         "write acme.Card or contoso.Card"])

    def test_used_components_record_qualified_names(self):  # TC-1 (5: C8)
        r = self.render('import "acme/cards"\nimport "contoso/cards"\nVStack {\n  acme.Card()\n  Row()\n  acme.Card()\n}')
        self.assertEqual(r.screen.components, ["acme.Card", "Row"])

    def test_library_names_by_rule(self):  # TC-1 (C1)
        from mockitdown.libraries import library_name
        self.assertEqual([library_name(p, None, None, "") for p in
                          ("acme/cards", "@acme/cards", "kpi", "kpi.mockitdown", "/abs/lib/x", "#cards")],
                         ["acme", "acme", "kpi", "kpi", "abs", "cards"])
        self.assertEqual(library_name("acme/cards", "Co", None, ""), "Co")
        self.assertEqual(library_name("./rows", None, "shared", "docs/page.md"), "shared")
        self.assertEqual(library_name("../rows", None, None, "docs/guide/page.md"), "page")

    def test_a_relative_import_of_a_block_takes_the_page_name(self):  # TC-1 (C1)
        r = self.render('import "./acme/cards"\nVStack {\n  page.Card()\n  acme.Card()\n}')
        self.assertEqual(self.texts(r), ["acme card"])
        self.assertEqual(self.diags(r)[0], "error [unknown] 4:3 unknown view or variable 'acme'")

    def test_a_variable_shadows_a_library(self):  # discovered: a variable in scope is not a library
        r = self.render('import "acme/cards"\nlet acme = "a"\nVStack {\n  Text(acme.uppercased())\n'
                        '  ForEach(["x"]) { acme in Text(acme) }\n}')
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["A", "x"]))

    def test_a_bare_qualified_name_where_views_are_expected(self):  # TC-1 (C4)
        r = self.render('import "acme/cards"\nVStack {\n  acme.Row\n  acme.Row.padding()\n}')
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["acme row", "acme row"]))


class PrecedenceTests(LibraryTest):
    """R-IMP-004 TC-1."""

    def test_same_library_later_replaces_earlier(self):  # TC-1 (C1)
        r = self.render('import "ui/a" as UI\nimport "ui/b" as UI\nVStack {\n  UI.Card()\n  Card()\n}')
        self.assertEqual(self.texts(r), ["ui b", "ui b"])
        self.assertEqual([(d.severity.value, d.code, d.message, d.location.line, d.location.source)
                          for d in r.diagnostics],
                         [("warning", "import", "struct Card from b.mockitdown replaces an earlier definition", 1,
                           str(self.dir / "ui/b.mockitdown"))])

    def test_different_libraries_load_silently(self):  # TC-1 (C4)
        r = self.render('import "acme/cards"\nimport "contoso/cards"\nRow()')
        self.assertEqual(self.diags(r), [])

    def test_a_block_struct_replaces_imported_ones_silently(self):  # TC-1 (C2)
        r = self.render('import "acme/cards"\nimport "contoso/cards"\n' + text("Card", "local card")
                        + 'VStack {\n  Card()\n  acme.Panel()\n}')
        self.assertEqual(self.diags(r), [])
        self.assertEqual(self.texts(r), ["local card", "local card"])  # C5: the block's struct comes first

    def test_a_struct_replaces_a_pack_element(self):  # TC-1 (C3)
        r = self.render('struct Text: View {\n  var s: String\n  var body: some View { Button(s) }\n}\n'
                        'VStack { Text("x") }')
        self.assertEqual(self.diags(r), [])
        self.assertEqual([v.name for v in walk(r.screen.views)], ["VStack", "Button"])


class QualifiedResolutionOrderTests(LibraryTest):
    """R-EVAL-003 TC-3."""

    def test_qualified_struct_before_a_pack_element(self):  # TC-3 (C1)
        r = self.render('import "acme/cards"\nVStack {\n  acme.Card()\n  Card()\n}', pack="antd")
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["acme card", "acme card"]))

    def test_a_block_struct_wins_only_unqualified(self):  # TC-3 (C1)
        r = self.render('import "acme/cards"\n' + text("Card", "local card") + 'VStack {\n  acme.Card()\n  Card()\n}',
                        pack="antd")
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["acme card", "local card"]))

    def test_a_library_named_like_a_dotted_element(self):  # TC-3 (C1) with R-EVAL-003.C9
        r = self.render('import "Badge/kit"\nBadge.Ribbon()', pack="antd")
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["lib ribbon"]))
        r = self.render('import "Badge/other"\nBadge.Ribbon("New")', pack="antd")
        self.assertEqual(self.diags(r), ["error [unknown] 2:13 library 'Badge' has no component 'Ribbon'"])
        r = self.render('Badge.Ribbon("New")', pack="antd")
        self.assertEqual(self.diags(r), [])
        self.assertIn('data-el="Badge.Ribbon"', r.html)

    def test_a_library_named_like_an_enum_namespace(self):  # TC-3 (C1) with R-IMP-007.C4
        r = self.render('import "Font/kit"\nVStack {\n  Font.Title()\n  Text("x").font(Font.title)\n}')
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["font title", "x"]))  # a value stays an enum case


class QualifiedSelfEmbeddingTests(LibraryTest):
    """R-EVAL-005.C10 through qualified names."""

    def test_a_struct_calling_itself_qualified(self):
        r = self.render('import "acme/loop"\nVStack {\n  Text("kept")\n  acme.Loop()\n}')
        self.assertEqual(self.diags(r), ["error [recursion] 4:12 struct Loop uses itself (Loop → Loop)"])
        self.assertEqual(self.texts(r), ["kept"])

    def test_a_cycle_across_libraries(self):
        r = self.render('import "acme/ping"\nimport "contoso/pong"\nVStack {\n  acme.Ping()\n}')
        self.assertEqual(self.diags(r), ["error [recursion] 4:12 struct Ping uses itself (Ping → Pong → Ping)"])

    def test_a_struct_wrapping_another_librarys_struct_of_its_name_is_no_cycle(self):
        r = self.render('import "acme/cards"\nimport "contoso/wrap"\ncontoso.Card()')
        self.assertEqual((self.diags(r), self.texts(r)), ([], ["wrap", "acme card"]))


class ConformanceCaseTests(unittest.TestCase):
    """R-IMP-007 TC-1: the conformance cases covering steps 1 and 2, values written by hand."""

    CONF = Path(__file__).resolve().parents[2] / "shared" / "conformance"

    def read(self, name):
        return (self.CONF / name).read_text(encoding="utf-8")

    def test_cases(self):
        import json
        names = [c["name"] for c in json.loads(self.read("index.json"))["cases"]]
        for name in ("import-libraries", "import-library-alias", "diag-import-libraries"):
            self.assertIn(name, names)
        self.assertEqual(json.loads(self.read("import-libraries.diag.json"))["diagnostics"], [])
        self.assertEqual(json.loads(self.read("import-library-alias.diag.json"))["diagnostics"], [])
        html = self.read("import-libraries.html")
        for text in ("Vendor", "by Acme", "Ours", "by Contoso", "Acme row", "Panel", "In panel"):
            self.assertIn(f">{text}<", html)
        self.assertIn(">by Contoso<", self.read("import-library-alias.html"))
        # A call's diagnostics sit at its opening parenthesis (as diag-errors-shown's do).
        expected = [
            {"severity": "warning", "code": "import",
             "message": "library name of 'my-lib/tags' is not an identifier; import it with `as`",
             "line": 4, "col": 1, "source": ""},
            {"severity": "error", "code": "import",
             "message": "'Card' is ambiguous: declared by libraries acme, contoso; write acme.Card or contoso.Card",
             "line": 6, "col": 7, "source": ""},
            {"severity": "error", "code": "unknown", "message": "library 'acme' has no component 'Nope'",
             "line": 7, "col": 12, "source": ""},
        ]
        self.assertEqual(json.loads(self.read("diag-import-libraries.diag.json"))["diagnostics"], expected)


if __name__ == "__main__":
    unittest.main()
