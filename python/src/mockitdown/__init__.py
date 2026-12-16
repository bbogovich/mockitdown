"""mockitdown — UI mockups written in SwiftUI syntax inside Markdown, rendered as HTML styled
after a real UI framework (SwiftUI, Fluent, Material UI, Angular Material, SAPUI5, Bootstrap, …).

Library use::

    from mockitdown import render, stylesheet
    result = render('import SwiftUI\\nText("Hello")', device="phone")
    page = f"<style>{stylesheet(result.packs)}</style>{result.html}"

In a MkDocs or Zensical site, add the ``mockitdown`` Markdown extension and the superfences fence
(``mockitdown.fence.format`` / ``mockitdown.fence.validate``); see the documentation.
"""

from __future__ import annotations

from .api import RenderResult, check, evaluate, render, stylesheet
from .diagnostics import Diagnostic, MockitdownError, MockitdownSyntaxError, Severity
from .options import RenderOptions


def _package_version() -> str:
    """The package version, whose one source is ``version`` in ``pyproject.toml`` (R-REPO-003.C11).

    Imported from a source tree (``python/src/``, installed editable or not, or an unpacked sdist),
    the ``pyproject.toml`` two folders above this package is read, so a version changed there is seen
    without reinstalling. Installed from a wheel or an sdist, no such file exists and the installed
    distribution's metadata, which the build wrote from ``pyproject.toml``, gives it. Neither found:
    ``0+unknown``.
    """
    from pathlib import Path

    pyproject = Path(__file__).resolve().parent.parent.parent / "pyproject.toml"
    if pyproject.is_file():
        import tomllib

        try:
            with pyproject.open("rb") as f:
                project = tomllib.load(f).get("project", {})
        except (OSError, ValueError):
            project = {}
        if project.get("name") == "mockitdown" and isinstance(project.get("version"), str):
            return project["version"]
    from importlib.metadata import PackageNotFoundError, version

    try:
        return version("mockitdown")
    except PackageNotFoundError:
        return "0+unknown"


__version__ = _package_version()

__all__ = [
    "render", "check", "evaluate", "stylesheet", "RenderOptions", "RenderResult", "Diagnostic", "Severity",
    "MockitdownError", "MockitdownSyntaxError", "makeExtension", "__version__",
]


def makeExtension(**kwargs):  # noqa: N802 - Python-Markdown's required name
    """Python-Markdown entry point, so ``markdown_extensions: [mockitdown]`` works."""
    from .extension import MockitdownExtension

    return MockitdownExtension(**kwargs)
