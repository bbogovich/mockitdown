"""Component imports (R-IMP-001, R-IMP-002, R-IMP-003, R-IMP-006): loading component files, the import
map, nested imports and cycles, and module imports that load no file.

Each test names the test case (TC-n) and the clauses it verifies. R-IMP-004.TC-1 and R-IMP-007.TC-1
(libraries) are in test_libraries.py; R-IMP-005.TC-1 is in test_render.py.
"""

import contextlib
import functools
import http.server
import io
import os
import tempfile
import threading
import unittest
from pathlib import Path

from tests.helpers import ROOT  # noqa: F401  (puts src/ on sys.path)
from mockitdown import cli, render


def struct(name, text):
    return f'struct {name}: View {{\n  var body: some View {{ Text("{text}") }}\n}}\n'


class TempDirTest(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self._tmp.name).resolve()
        self.page = self.dir / "page.mockitdown"

    def tearDown(self):
        self._tmp.cleanup()

    def write(self, name, text):
        p = self.dir / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
        return p

    def render(self, src, **kw):
        return render(src, source_path=self.page, **kw)


class FileImportTests(TempDirTest):
    """R-IMP-001 TC-1."""

    def test_structs_load_before_the_block(self):  # TC-1 (C1)
        self.write("kpi.mockitdown", struct("KPI", "kpi-text"))
        r = self.render('import SwiftUI\nimport "kpi"\nstruct Card: View {\n  var body: some View { KPI() }\n}\nCard()')
        self.assertEqual(r.diagnostics, [])
        self.assertIn("kpi-text", r.html)
        self.assertEqual(r.screen.pack.id, "swiftui")

    def test_only_imports_and_structs_take_effect(self):  # TC-1 (C2, C3, V1)
        self.write("kpi.mockitdown", struct("KPI", "kpi-text") + 'Text("demo")\nText("demo2")\n')
        r = self.render('import SwiftUI\nimport "kpi"\nKPI()')
        self.assertIn("kpi-text", r.html)
        self.assertNotIn("demo", r.html)
        (d,) = r.diagnostics
        self.assertEqual((d.severity.value, d.code, d.message),
                         ("warning", "import", "kpi.mockitdown: top-level views in an imported file are ignored"))
        self.assertEqual((d.location.line, d.location.source), (4, str(self.dir / "kpi.mockitdown")))

    def test_module_imports_in_a_component_file_select_no_pack(self):  # TC-1 (C2)
        self.write("kpi.mockitdown", "import Fluent\n" + struct("KPI", "kpi-text"))
        r = self.render('import SwiftUI\nimport "kpi"\nKPI()')
        self.assertEqual(r.diagnostics, [])
        self.assertEqual(r.screen.pack.id, "swiftui")

    def test_directives_are_ignored(self):  # TC-1 (C4)
        self.write("kpi.mockitdown", '@Screen(device: "tablet", appearance: "dark")\n@Foo\n' + struct("KPI", "k"))
        r = self.render('import SwiftUI\nimport "kpi"\nKPI()')
        self.assertEqual(r.diagnostics, [])
        self.assertIn('data-device="phone"', r.html)
        self.assertIn('data-appearance="light"', r.html)


class NestedImportTests(TempDirTest):
    """R-IMP-003 TC-1."""

    def test_nested_imports_depth_first(self):  # TC-1 (C1)
        # `./b` keeps b in a's library `lib` (R-IMP-007.C1), so a's `Same` replaces b's (R-IMP-004.C1).
        self.write("lib/a.mockitdown", 'import "./b"\n' + struct("A", "from-a") + struct("Same", "same-a"))
        self.write("lib/b.mockitdown", struct("B", "from-b") + struct("Same", "same-b"))
        r = self.render('import SwiftUI\nimport "lib/a"\nVStack {\n  A()\n  B()\n  Same()\n}')
        self.assertIn("from-a", r.html)
        self.assertIn("from-b", r.html)  # b resolved beside a, not beside the page
        self.assertIn("same-a", r.html)  # b's structs are taken first, a's replace them
        self.assertNotIn("same-b", r.html)
        self.assertEqual([d.message for d in r.diagnostics],
                         ["struct Same from a.mockitdown replaces an earlier definition"])

    def test_cycles_load_once_silently(self):  # TC-1 (C2, V1)
        self.write("a.mockitdown", 'import "b"\n' + struct("A", "from-a"))
        self.write("b.mockitdown", 'import "a"\n' + struct("B", "from-b"))
        r = self.render('import SwiftUI\nimport "a"\nVStack {\n  A()\n  B()\n}')
        self.assertEqual(r.diagnostics, [])
        self.assertIn("from-a", r.html)
        self.assertIn("from-b", r.html)

    def test_each_file_once_per_mockup(self):  # TC-1 (C2)
        self.write("kpi.mockitdown", struct("KPI", "kpi-text") + 'Text("ignored")\n')
        self.write("rows.mockitdown", 'import "kpi"\nimport "./kpi.mockitdown"\n' + struct("Rows", "rows"))
        r = self.render('import SwiftUI\nimport "kpi"\nimport "rows"\nimport "kpi.mockitdown"\nVStack {\n  KPI()\n  Rows()\n}')
        self.assertEqual([d.message for d in r.diagnostics],
                         ["kpi.mockitdown: top-level views in an imported file are ignored"])  # loaded once
        again = self.render('import SwiftUI\nimport "kpi"\nKPI()')  # a new mockup loads it again
        self.assertEqual(len(again.diagnostics), 1)


class ModuleImportTests(TempDirTest):
    """R-IMP-006 TC-1."""

    def test_module_import_loads_no_file(self):  # TC-1 (C1, V1)
        self.write("Charts.mockitdown", struct("FromFile", "x"))
        self.write("Kpi.mockitdown", struct("FromFile", "x"))
        r = self.render('import SwiftUI\nimport Charts\nText("a")')
        self.assertEqual(r.diagnostics, [])
        r = self.render('import SwiftUI\nimport Kpi\nFromFile()')
        self.assertEqual([(d.severity.value, d.code, d.message) for d in r.diagnostics],
                         [("warning", "pack", "import Kpi names no known pack"),
                          ("error", "unknown", r.diagnostics[1].message)])
        self.assertIn("FromFile", r.diagnostics[1].message)

    def test_module_import_selects_a_pack(self):  # TC-1 (C1)
        self.write("Fluent.mockitdown", struct("FromFile", "x"))
        r = self.render('import Fluent\nText("a")')
        self.assertEqual((r.diagnostics, r.screen.pack.id), ([], "fluent"))

    def test_libraries_need_a_quoted_path(self):  # TC-1 (C2)
        self.write("Kpi.mockitdown", struct("KPI", "kpi-text"))
        r = self.render('import SwiftUI\nimport "Kpi"\nKPI()')
        self.assertEqual(r.diagnostics, [])
        self.assertIn("kpi-text", r.html)


class ImportMapTests(TempDirTest):
    """R-IMP-002 TC-1: resolution through the import map, the working directory holding the files."""

    def setUp(self):
        super().setUp()
        self._cwd = os.getcwd()
        os.chdir(self.dir)
        self.write("docs/mockups/shared/kpi.mockitdown", 'import "rows"\nimport "./rows"\n' + struct("KPI", "kpi-shared"))
        self.write("docs/mockups/shared/rows.mockitdown", struct("Rows", "rows-shared"))
        self.write("docs/shared/kpi.mockitdown", struct("KPI", "kpi-root"))
        self.write("vendor/acme/cards.mockitdown", struct("Cards", "cards-vendor"))
        self.write("alt/one.mockitdown", struct("One", "one-alt"))
        self.write("remote/acme/extra.mockitdown", struct("Extra", "extra-remote"))
        self.write("remote/acme/nested.mockitdown", 'import "./extra"\nimport "deep/more"\n' + struct("Nested", "nested"))
        self.write("remote/acme/deep/more.mockitdown", struct("More", "more-remote"))
        handler = functools.partial(_QuietHandler, directory=str(self.dir))
        self.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.url = f"http://127.0.0.1:{self.server.server_address[1]}/remote/acme/"
        self.imports = {"shared/": "docs/mockups/shared/", "acme/": ["vendor/acme/", self.url],
                        "one": "alt/one.mockitdown", "": "docs"}

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        os.chdir(self._cwd)
        super().tearDown()

    def mapped(self, src, **kw):
        return render("import SwiftUI\n" + src, imports=self.imports, **kw)

    def messages(self, r):
        return [d.message for d in r.diagnostics]

    def test_absolute_and_relative_paths(self):  # TC-1 (C1, C2, C4)
        r = self.mapped(f'import "{self.dir / "alt" / "one"}"\nOne()')
        self.assertEqual((self.messages(r), "one-alt" in r.html), ([], True))
        r = self.mapped('import "./one"\nText("x")')
        self.assertEqual(self.messages(r), ["cannot find import './one' (tried nothing: no importing file is known)"])
        self.assertEqual(r.diagnostics[0].code, "import")
        r = self.mapped('import "./one"\nOne()', source_path=self.dir / "alt" / "page.mockitdown")
        self.assertEqual((self.messages(r), "one-alt" in r.html), ([], True))

    def test_namespace_with_nested_imports(self):  # TC-1 (C3, C5, C6, C7)
        r = self.mapped('import "shared/kpi"\nVStack {\n  KPI()\n  Rows()\n}')
        self.assertEqual(self.messages(r), [])  # rows and ./rows are one file, loaded once
        self.assertIn("kpi-shared", r.html)  # shared/ is longer than "", so docs/shared/kpi is not used
        self.assertIn("rows-shared", r.html)
        self.assertNotIn("kpi-root", r.html)

    def test_list_targets_without_fallback(self):  # TC-1 (C8, C9)
        r = self.mapped('import "acme/cards"\nCards()')
        self.assertEqual((self.messages(r), "cards-vendor" in r.html), ([], True))
        r = self.mapped('import "acme/extra"\nExtra()')
        self.assertEqual((self.messages(r), "extra-remote" in r.html), ([], True))
        r = self.mapped('import "acme/none"\nText("x")')
        self.assertEqual(self.messages(r), [
            "cannot find import 'acme/none' (tried vendor/acme/none, vendor/acme/none.mockitdown, "
            f"{self.url}none, {self.url}none.mockitdown)"])
        self.server.shutdown()
        self.server.server_close()
        r = self.mapped('import "acme/extra"\nText("x")')
        (d,) = r.diagnostics
        self.assertEqual(d.code, "import")
        self.assertTrue(d.message.startswith("cannot read import 'acme/extra': "), d.message)

    def test_imports_inside_a_fetched_file(self):  # TC-1 (C11)
        r = self.mapped('import "acme/nested"\nVStack {\n  Nested()\n  Extra()\n  More()\n}')
        self.assertEqual(self.messages(r), [])
        for text in ("nested", "extra-remote", "more-remote"):
            self.assertIn(text, r.html)
        r = render('import "f/one"\nOne()', imports={"f/": (self.dir / "alt").as_uri() + "/"})
        self.assertEqual((self.messages(r), "one-alt" in r.html), ([], True))

    def test_exact_key(self):  # TC-1 (C7)
        r = self.mapped('import "one"\nOne()')
        self.assertEqual((self.messages(r), "one-alt" in r.html), ([], True))
        r = self.mapped('import "one/x"\nText("x")')
        self.assertEqual(self.messages(r), ["cannot find import 'one/x' (tried docs/one/x, docs/one/x.mockitdown)"])

    def test_empty_map_by_default(self):  # TC-1 (C10)
        self.write("kpi.mockitdown", struct("KPI", "kpi-cwd"))
        self.write("screens/kpi.mockitdown", struct("KPI", "kpi-beside"))
        r = render('import "kpi"\nText("x")')
        self.assertEqual(self.messages(r), ["cannot find import 'kpi' (tried nothing: no import map key matches)"])
        r = render('import "kpi"\nKPI()', source_path=self.dir / "screens" / "a.mockitdown")
        self.assertEqual((self.messages(r), "kpi-beside" in r.html), ([], True))
        page = self.write("screens/a.mockitdown", 'import "kpi"\nKPI()')
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            self.assertEqual(cli.main(["render", str(page)]), 0)
        self.assertIn("kpi-beside", out.getvalue())


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


if __name__ == "__main__":
    unittest.main()
