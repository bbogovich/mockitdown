"""pymdownx.superfences custom fence for ```` ```mockitdown ```` blocks.

``validate`` accepts every fence attribute (unknown ones are reported by ``format`` as a
diagnostic, so a typo is visible instead of silently turning the block into code). ``format``
renders the block with the site options from the ``mockitdown`` extension when it is loaded, or
the defaults otherwise.

A block with ``library="name"`` is a library block (R-IMP-008): it renders no mockup (a code listing
with ``source="true"``), and the blocks after it on the page import it as ``import "#name"``. The page's
library blocks are kept per ``Markdown`` instance and forgotten by ``Markdown.reset()``.
"""

from __future__ import annotations

import logging

from .api import check_library, error_html, library_html, render
from .diagnostics import Diagnostic, Location, Severity
from .libraries import is_identifier
from .options import RenderOptions, coerce_fence_options

log = logging.getLogger("mkdocs.extensions.mockitdown")

_DEFAULT = None


def _session(md):
    global _DEFAULT
    s = getattr(md, "mockitdown", None)
    if s is not None:
        return s
    if _DEFAULT is None:
        from .extension import MockitdownSession

        _DEFAULT = MockitdownSession(RenderOptions(), css="none")
    return _DEFAULT


class _PageLibraries:
    """The library blocks of the page being converted, name → source in page order; registered with the
    ``Markdown`` instance as an extension so that its ``reset()`` forgets them (R-IMP-008.C6)."""

    def __init__(self) -> None:
        self.blocks: dict[str, str] = {}

    def reset(self) -> None:
        self.blocks = {}


def _page_libraries(md) -> _PageLibraries:
    if md is None:
        return _PageLibraries()
    page = getattr(md, "_mockitdown_libraries", None)
    if page is None:
        page = _PageLibraries()
        md._mockitdown_libraries = page
        md.registerExtension(page)
    return page


def validate(language, inputs, options, attrs, md):  # noqa: ANN001 - superfences signature
    options.update(inputs)
    return True


def _label(source: str, opts: RenderOptions) -> str:
    if opts.title:
        return repr(opts.title)
    first = next((ln.strip() for ln in source.splitlines() if ln.strip()), "")
    return repr(first[:48])


def format(source, language, css_class, options, md, **kwargs):  # noqa: A001, ANN001 - superfences signature
    session = _session(md)
    raw = {k: str(v) for k, v in (options or {}).items()}
    library = raw.pop("library", None)
    typed, problems = coerce_fence_options(raw)
    if library is not None and not is_identifier(library):  # R-MDX-003.C6: rendered as a mockup
        problems.append(f"fence option library={library!r} is not an identifier")
        library = None
    page = _page_libraries(md)
    opts = session.options.with_overrides(**typed, libraries=dict(page.blocks))
    fence_diags = [Diagnostic(Severity.ERROR, p, Location(), "fence") for p in problems]
    if library is not None:
        return _library_block(library, source, opts, fence_diags, page, session)
    result = render(source, opts)
    diags = list(result.diagnostics) + fence_diags
    _report(f"block {_label(source, opts)}", diags, session)
    for pid in result.packs:
        if pid not in session.used:
            session.used.append(pid)
    html = result.html
    if problems:
        html = error_html([d for d in diags if d.code == "fence"]) + html
    return html


def _library_block(name: str, source: str, opts: RenderOptions, fence_diags: list[Diagnostic],
                   page: _PageLibraries, session) -> str:  # noqa: ANN001
    """R-IMP-008.C1, C2, C5, C7: check and register a library block; its listing or nothing."""
    diags = check_library(name, source, opts)
    if name in page.blocks:
        diags.append(Diagnostic(Severity.WARNING, f"library block {'#' + name!r} redefined", Location(1, 1), "import"))
    page.blocks[name] = source
    _report(f"library block {'#' + name!r}", diags + fence_diags, session)
    html = error_html(fence_diags) if fence_diags else ""
    # Nothing to show: a comment, since an empty result would leave an empty paragraph in the page.
    return html + (library_html(name, source) if opts.source else f"<!-- mockitdown library {name} -->")


def _report(label: str, diags: list[Diagnostic], session) -> None:  # noqa: ANN001
    """Log a block's diagnostics and, under ``strict``, fail on its errors (R-MDX-005)."""
    for d in diags:
        (log.error if d.severity is Severity.ERROR else log.warning)("mockitdown %s: %s", label, d)
    errors = [d for d in diags if d.severity is Severity.ERROR]
    if errors and session.strict:
        message = f"mockitdown {label}: " + "; ".join(str(d) for d in errors)
        try:
            from pymdownx.superfences import SuperFencesException
        except ImportError:  # pragma: no cover
            raise RuntimeError(message) from None
        raise SuperFencesException(message)
