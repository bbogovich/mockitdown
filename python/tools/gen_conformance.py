#!/usr/bin/env python3
"""Generate the conformance corpus in ``shared/conformance/`` (R-REPO-004).

    python tools/gen_conformance.py            # (re)write every case from the Python renderer
    python tools/gen_conformance.py --check    # exit 1 if any corpus file is missing, stale or stray
    python tools/gen_conformance.py --list     # print the case names, one per line

The corpus defines "the same rendering" for every variant (ADR-18): the TypeScript renderer must
produce, for each case, exactly the HTML the Python renderer produced here. Regenerate it on purpose
after a change to rendering, never to make a failing port test pass.

Layout of ``shared/conformance/``::

    index.json                 {"cases": [{"name", "area"}, ...]} in generation order
    <name>.mockitdown          the mockup source (its first line is a `//` comment saying what it tests)
    <name>.json                the render options (see OPTION_KEYS; absent keys take their defaults)
    <name>.html                the expected HTML: RenderResult.html followed by one line feed
    <name>.diag.json           the expected result: {"packs": [...], "diagnostics": [...]}
    components/*.mockitdown    component libraries the import-* cases import
    acme/, contoso/, my-lib/   the libraries of the library cases (R-IMP-007)

A case's options may hold ``libraries`` (name → source), the library blocks of its page (R-IMP-008.C9).
    edit/                      the edit corpus (R-EDIT-002), hand-written; never read or written here

How a case is rendered (the harness every variant reproduces): no source path and no asset or pack
paths; the import map ``{"": "."}``, ``.`` resolved against ``shared/conformance/``. So imports name
files relative to the corpus, a missing import reports ``(tried <path>, <path>.mockitdown)``, a local
image reports ``(no asset paths)``, and no output carries a machine path. Diagnostics located inside an imported file carry
that file's resolved path as their source, so the corpus has none (the generator refuses them). Each diagnostic is
``{"severity", "code", "message", "line", "col", "source"}`` (``source`` is "" for the block itself).

Areas (the name prefix): role-* (every base element, by render role), pack-* (every shipped pack,
plus its own elements in chunks), <pack>-screen (a pack's complete example, its gallery pattern), appearance-*, device-*, chrome-*, option-*, import-*,
annotate-*, overlay-*, chart-*, shape-*, control-* (SwiftUI control styles), present-* (SwiftUI
presentations and navigation), image-*, period-* (a pack's period rules, R-PACK-031), lang-*, eval-* (name resolution and argument binding, R-EVAL-003, R-EVAL-004), edit-* (edit-mode rendering, ``edit: true``, R-EDIT-004),
diag-*. The cases are defined in ``conformance_cases/`` beside this file, one module per topic.
"""

from __future__ import annotations

import argparse
import contextlib
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / "src"), str(ROOT / "tools")]

from conformance_cases import COMPONENTS, OPTION_KEYS, Case, build_cases  # noqa: E402, F401
from conformance_cases.model import CONF, REFERENCE  # noqa: E402, F401
from mockitdown import RenderOptions, render  # noqa: E402
from mockitdown.options import DEVICES  # noqa: E402, F401
from mockitdown.packs import registry  # noqa: E402, F401


# --- rendering ------------------------------------------------------------------------------------

@contextlib.contextmanager
def _in_corpus(directory: Path):
    old = Path.cwd()
    os.chdir(directory)
    try:
        yield
    finally:
        os.chdir(old)


def render_case(source: str, options: dict, directory: Path = CONF):
    """Render one case the way every variant must: the import map `{"": "."}`, `.` the corpus directory."""
    with _in_corpus(directory):
        return render(source, RenderOptions(**options, imports={"": "."}))


def result_json(result) -> dict:
    return {
        "packs": list(result.packs),
        "diagnostics": [{"severity": d.severity.value, "code": d.code, "message": d.message,
                         "line": d.location.line, "col": d.location.col, "source": d.location.source}
                        for d in result.diagnostics],
    }


def _dump(obj) -> str:
    return json.dumps(obj, indent=2, ensure_ascii=False) + "\n"


def expected_files(cases: list[Case]) -> dict[str, str]:
    """Every corpus file (relative path → content)."""
    files: dict[str, str] = dict(COMPONENTS)
    machine = str(ROOT.parent)
    problems = []
    for c in cases:
        result = render_case(c.source, c.options)
        if bool(result.diagnostics) != c.diagnostics:
            got = "; ".join(str(d) for d in result.diagnostics) or "none"
            problems.append(f"{c.name}: expected {'diagnostics' if c.diagnostics else 'no diagnostics'}, got {got}")
        html = result.html + "\n"
        res = _dump(result_json(result))
        if machine in html or machine in res:
            problems.append(f"{c.name}: output contains a machine path ({machine})")
        files[f"{c.name}.mockitdown"] = c.source
        files[f"{c.name}.json"] = _dump(c.options)
        files[f"{c.name}.html"] = html
        files[f"{c.name}.diag.json"] = res
    if problems:
        raise SystemExit("\n".join(problems))
    files["index.json"] = _dump({"cases": [{"name": c.name, "area": c.area} for c in cases]})
    return files


#: The edit corpus (R-EDIT-002.C15) shares the folder but holds no render cases; it is never read or
#: written here (R-REPO-004.C15).
EDIT_CORPUS = "edit"


def _existing() -> set[str]:
    if not CONF.is_dir():
        return set()
    files = (p.relative_to(CONF) for p in CONF.rglob("*") if p.is_file())
    return {p.as_posix() for p in files if p.parts[0] != EDIT_CORPUS}


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--check", action="store_true", help="fail when a corpus file is missing, stale or stray")
    ap.add_argument("--list", action="store_true", help="print the case names")
    args = ap.parse_args(argv)
    cases = build_cases()
    if args.list:
        print("\n".join(c.name for c in cases))
        return 0
    CONF.mkdir(parents=True, exist_ok=True)
    for rel, text in COMPONENTS.items():  # imports must exist before the cases render
        path = CONF / rel
        if not args.check and (not path.is_file() or path.read_text(encoding="utf-8") != text):
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
    files = expected_files(cases)
    existing = _existing()
    stray = sorted(existing - set(files))
    if args.check:
        problems = [f"missing: {r}" for r in sorted(set(files) - existing)]
        problems += [f"stale: {r}" for r in sorted(set(files) & existing)
                     if (CONF / r).read_text(encoding="utf-8") != files[r]]
        problems += [f"stray: {r}" for r in stray]
        if problems:
            print("conformance corpus out of date (run python tools/gen_conformance.py):", file=sys.stderr)
            for p in problems[:50]:
                print("  " + p, file=sys.stderr)
            if len(problems) > 50:
                print(f"  … and {len(problems) - 50} more", file=sys.stderr)
            return 1
        print(f"conformance corpus current: {len(cases)} cases")
        return 0
    written = 0
    for rel, text in files.items():
        path = CONF / rel
        if not path.is_file() or path.read_text(encoding="utf-8") != text:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8")
            written += 1
    for rel in stray:
        (CONF / rel).unlink()
    print(f"{len(cases)} cases; {written} files written, {len(stray)} stray removed in {CONF}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
