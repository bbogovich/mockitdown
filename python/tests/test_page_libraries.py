"""Library blocks on a page (R-IMP-008): the fence's `library="name"`, `import "#name"`, the page registry
forgotten on reset, the redefinition warning, a library block's own diagnostics and the render option
`libraries`. The TypeScript unit tests (`typescript/tests/unit/page-libraries.test.ts`) and the browser test
of `mockitdown-library` (`typescript/tests/browser/library.spec.mjs`) use the same sources.

Each test names the test case (TC-n) and the clauses it verifies; expected values are written by hand.
"""

import json
import logging
import unittest
from pathlib import Path

from tests.helpers import ROOT  # noqa: F401  (puts src/ on sys.path)
from mockitdown import render

try:
    import markdown
    from pymdownx.superfences import SuperFencesException

    from tests.test_markdown_ext import Capture, block, make_md
except ImportError:  # pragma: no cover
    markdown = None

PILL = 'struct Pill: View {\n  var text: String\n  var body: some View { Text(text).padding(4) }\n}'
PILL_2 = 'struct Pill: View {\n  var text: String\n  var body: some View { Badge(text) }\n}'
USE = 'import "#cards"\nPill(text: "On")'
#: The library of the conformance cases import-page-library and diag-import-page-library.
CORPUS_PILL = ('struct Pill: View {\n  var text: String\n  var body: some View {\n'
               '    Text(text).font(.footnote).padding(.horizontal, 10).padding(.vertical, 4).border(.separator)\n  }\n}\n')
MISSING = "no library block '#cards' earlier on this page"


def diags(r):
    return [f"{d.severity.value} [{d.code}] {d.location.line}:{d.location.col} {d.message}" for d in r.diagnostics]


class LibrariesOptionTests(unittest.TestCase):
    """R-IMP-008 TC-1 (6) and the resolution rules it rests on."""

    def test_the_libraries_option_resolves_import_hash(self):  # TC-1 (6: C3, C9)
        r = render(USE, libraries={"cards": PILL})
        self.assertEqual(diags(r), [])
        self.assertIn(">On<", r.html)
        self.assertEqual(r.screen.components, ["Pill"])

    def test_a_missing_library_block(self):  # TC-1 (C4)
        r = render(USE)
        self.assertEqual(diags(r), [f"error [import] 1:1 {MISSING}",
                                    "error [unknown] 2:5 'Pill' is not an element of pack 'base' and no struct of that name "
                                    "is declared or imported"])

    def test_never_through_the_import_map(self):  # C3
        r = render(USE, imports={"": "/nonexistent"}, libraries={"other": PILL})
        self.assertEqual(diags(r)[0], f"error [import] 1:1 {MISSING}")

    def test_the_library_name_is_the_block_name(self):  # R-IMP-007.C1 (#name)
        both = {"cards": PILL, "tags": PILL_2}
        r = render('import "#cards"\nimport "#tags"\ncards.Pill(text: "A")', libraries=both)
        self.assertEqual(diags(r), [])
        self.assertIn(">A<", r.html)
        self.assertNotIn("mkd-badge", r.html)
        r = render('import "#cards"\nimport "#tags"\nPill(text: "A")', libraries=both)
        self.assertEqual(diags(r), ["error [import] 3:5 'Pill' is ambiguous: declared by libraries cards, tags; "
                                    "write cards.Pill or tags.Pill"])

    def test_a_library_block_importing_another(self):  # C3 (a library block's own imports)
        row = 'import "#cards"\nstruct Row: View {\n  var body: some View { HStack { Pill(text: "x"); Pill(text: "y") } }\n}'
        r = render('import "#rows"\nRow()', libraries={"cards": PILL, "rows": row})
        self.assertEqual(diags(r), [])
        self.assertIn(">x<", r.html)
        self.assertIn(">y<", r.html)

    def test_a_syntax_error_in_a_library_is_located_in_it(self):  # C7 (as imported)
        r = render(USE, libraries={"cards": "struct Pill: View {"})
        self.assertEqual(diags(r)[0][:20], "error [syntax] 1:20 ")
        self.assertEqual(r.diagnostics[0].location.source, "#cards")


class ConformanceCaseTests(unittest.TestCase):
    """R-IMP-008 TC-1 (C3, C4, C9) in the conformance corpus, values written by hand."""

    CONF = Path(__file__).resolve().parents[2] / "shared" / "conformance"

    def read(self, name):
        return (self.CONF / name).read_text(encoding="utf-8")

    def test_cases(self):
        names = [c["name"] for c in json.loads(self.read("index.json"))["cases"]]
        self.assertIn("import-page-library", names)
        self.assertIn("diag-import-page-library", names)
        self.assertEqual(json.loads(self.read("import-page-library.json"))["libraries"], {"cards": CORPUS_PILL})
        self.assertEqual(json.loads(self.read("import-page-library.diag.json"))["diagnostics"], [])
        html = self.read("import-page-library.html")
        self.assertIn(">On<", html)
        self.assertIn(">Off<", html)
        self.assertEqual(json.loads(self.read("diag-import-page-library.diag.json"))["diagnostics"], [
            {"severity": "warning", "code": "import", "message": "#cards: top-level views in an imported file are ignored",
             "line": 7, "col": 1, "source": "#cards"},
            {"severity": "error", "code": "import", "message": "no library block '#nope' earlier on this page",
             "line": 3, "col": 1, "source": ""},
        ])


@unittest.skipIf(markdown is None, "Markdown / pymdown-extensions not installed")
class LibraryBlockTests(unittest.TestCase):
    """R-IMP-008 TC-1 (1 to 5)."""

    def convert(self, md, *blocks):
        with Capture() as cap:
            out = md.convert("\n".join(blocks))
        return out, cap

    def test_a_library_block_and_its_user(self):  # TC-1 (1: C1, C2, C3)
        out, cap = self.convert(make_md(), block(PILL, 'library="cards"'), block(USE))
        self.assertEqual(cap.records, [])
        self.assertEqual(out.count('class="mkd-figure '), 1)
        self.assertIn(">On<", out)
        self.assertNotIn("<pre", out)
        self.assertNotIn("struct Pill", out)

    def test_a_library_block_with_source(self):  # TC-1 (1: C2)
        out, _ = self.convert(make_md(), block(PILL, 'library="cards" source="true"'), block(USE))
        self.assertEqual(out.count('class="mkd-figure '), 1)
        self.assertIn('<pre class="mkd-library" data-library="cards"><code class="language-swift">'
                      "struct Pill: View {\n  var text: String\n", out)
        self.assertLess(out.index('class="mkd-library"'), out.index('class="mkd-figure '))

    def test_a_block_before_the_library_block(self):  # TC-1 (2: C4)
        out, cap = self.convert(make_md(), block(USE), block(PILL, 'library="cards"'))
        errors = cap.messages(logging.ERROR)
        self.assertEqual(len(errors), 2)
        self.assertIn(f"error [import] at line 1:1: {MISSING}", errors[0])
        self.assertIn(MISSING.replace("'", "&#x27;"), out)

    def test_a_redefined_library_block(self):  # TC-1 (3: C5)
        out, cap = self.convert(make_md(), block(PILL, 'library="cards"'), block(PILL_2, 'library="cards"'),
                                block(USE))
        self.assertEqual(cap.messages(logging.WARNING),
                         ["mockitdown library block '#cards': warning [import] at line 1:1: "
                          "library block '#cards' redefined"])
        self.assertEqual(cap.messages(logging.ERROR), [])
        self.assertIn("mkd-badge", out)      # the second Pill

    def test_reset_forgets_the_library_blocks(self):  # TC-1 (4: C6)
        for md in (make_md(), make_md(extension=False)):
            with self.subTest(extension=hasattr(md, "mockitdown")):
                self.convert(md, block(PILL, 'library="cards"'), block(USE))
                md.reset()
                _, cap = self.convert(md, block(USE))
                self.assertIn(MISSING, cap.messages(logging.ERROR)[0])

    def test_pages_without_reset_keep_them(self):  # C6 (only a reset forgets)
        md = make_md()
        self.convert(md, block(PILL, 'library="cards"'))
        _, cap = self.convert(md, block(USE))
        self.assertEqual(cap.records, [])

    def test_a_library_blocks_diagnostics_are_its_own(self):  # TC-1 (5: C7)
        with Capture():
            with self.assertRaises(SuperFencesException) as cm:
                make_md(strict=True).convert(block("struct Pill: View {", 'library="cards"'))
        self.assertTrue(str(cm.exception).startswith("mockitdown library block '#cards': error [syntax] at line 1:20"),
                        str(cm.exception))
        out, cap = self.convert(make_md(), block('import "components/nope"\n' + PILL + '\nText("x")', 'library="cards"'))
        self.assertEqual(cap.messages(logging.ERROR),
                         ["mockitdown library block '#cards': error [import] at line 1:1: cannot find import "
                          "'components/nope' (tried docs/components/nope, docs/components/nope.mockitdown)"])
        self.assertEqual(cap.messages(logging.WARNING),
                         ["mockitdown library block '#cards': warning [import] at line 6:1: "
                          "top-level views in a library block are ignored"])
        self.assertEqual(out.strip(), "<!-- mockitdown library cards -->")   # nothing shown, no empty <p>

    def test_warnings_alone_do_not_fail_a_strict_build(self):  # C7
        with Capture():
            out = make_md(strict=True).convert(block(PILL + '\nText("x")', 'library="cards"') + block(USE))
        self.assertIn(">On<", out)


if __name__ == "__main__":
    unittest.main()
