"""Where ``import "path"`` finds its component file (R-IMP-002): the importing file's directory and the
import map.

An import map maps keys to targets (R-IMP-002.C7, C8)::

    {"": "docs/mockups", "shared/": "docs/mockups/shared/", "acme/": ["vendor/acme/", "https://x/acme/"]}

A key ending in ``/`` matches every path starting with it, the rest of the path joined to the target;
another non-empty key matches only the identical path, its target naming the file; ``""`` matches
every path. The longest matching key wins, and a shorter one is never tried after it. A target is a
directory or file path (relative to the working directory), an ``http:``, ``https:`` or ``file:``
URL, or a list of them.

A candidate is a :class:`~pathlib.Path` or an ``http(s)`` URL string; each is tried as written and
then with ``.mockitdown`` appended (C3). The TypeScript variant mirrors this in ``core/imports.ts``.

``import "#name"`` is different (R-IMP-008.C3): it names a library block of the page, given to the render
as the option ``libraries``, and is never looked up in the map or the file system. Its location is the
path itself (``#cards``), and the imports inside it resolve as the importing block's do.
"""

from __future__ import annotations

import urllib.error
import urllib.parse
import urllib.request
from collections.abc import Mapping
from pathlib import Path

#: Seconds an ``http(s)`` candidate may take (R-IMP-002.C9).
HTTP_TIMEOUT = 10

#: Why nothing was tried, when nothing was.
NO_IMPORTING_FILE = "no importing file is known"
NO_KEY = "no import map key matches"

Candidate = Path | str
#: An import map with every target a tuple: key → targets.
ImportMap = dict[str, tuple[str, ...]]


#: The first character of an import naming a library block of the page (R-IMP-008.C3).
PAGE_LIBRARY = "#"


def is_page_library(path: str) -> bool:
    """Whether ``import "path"`` names a library block of the page."""
    return path.startswith(PAGE_LIBRARY)


def page_library(path: str, libraries: Mapping[str, str]) -> str | None:
    """The source of the library block ``import "#name"`` names, or None when the page has none before it."""
    return libraries.get(path[len(PAGE_LIBRARY):])


def missing_message(path: str, tried: str) -> str:
    """The error of an import that found nothing (R-IMP-002.C4, R-IMP-008.C4)."""
    if is_page_library(path):
        return f"no library block {path!r} earlier on this page"
    return f"cannot find import {path!r} ({tried})"


def nested_directory(location: Candidate, base_dir: Candidate | None) -> Candidate | None:
    """Where the imports of a loaded file resolve: beside it, or for a library block of the page where the
    importing file's do (``base_dir``)."""
    if isinstance(location, str) and is_page_library(location):
        return base_dir
    return directory(location)


class ImportMapError(ValueError):
    """An import map that is not a mapping of strings to a string or a list of strings."""


def normalize_map(imports: Mapping | None) -> ImportMap:
    """``imports`` with every target a tuple; raises :class:`ImportMapError` when it is malformed."""
    if imports is None:
        return {}
    if not isinstance(imports, Mapping):
        raise ImportMapError("the import map must be a mapping")
    out: ImportMap = {}
    for key, target in imports.items():
        if not isinstance(key, str):
            raise ImportMapError(f"key {key!r} is not a string")
        targets = (target,) if isinstance(target, str) else target
        if not isinstance(targets, (list, tuple)) or not all(isinstance(t, str) for t in targets):
            raise ImportMapError(f"{key!r} must map to a path, a URL or a list of them")
        out[key] = tuple(targets)
    return out


def _scheme(text: str) -> str:
    return text.split(":", 1)[0].lower() if ":" in text else ""


def _local(target: str) -> Candidate:
    """A target as a candidate: an ``http(s)`` URL stays text, a ``file:`` URL and a path become a Path."""
    scheme = _scheme(target)
    if scheme == "file":
        return Path(urllib.request.url2pathname(urllib.parse.urlparse(target).path))
    if scheme in ("http", "https"):
        return target
    return Path(target)


def join(base: Candidate, rest: str) -> Candidate:
    """``rest`` under the directory ``base`` (a Path, or a URL ending in ``/``)."""
    if isinstance(base, Path):
        return base / rest
    return urllib.parse.urljoin(base if base.endswith("/") else base + "/", rest)


def directory(location: Candidate) -> Candidate:
    """The directory of a resolved component file (a Path, or a URL ending in ``/``)."""
    if isinstance(location, Path):
        return location.parent
    return urllib.parse.urljoin(location, ".")


def match(imports: ImportMap, path: str) -> tuple[str, str | None] | None:
    """The longest key matching ``path`` and the rest of the path (None for an exact key)."""
    best: tuple[str, str | None] | None = None
    for key in imports:
        if key == "":
            hit: tuple[str, str | None] | None = (key, path)
        elif key.endswith("/"):
            hit = (key, path[len(key):]) if path.startswith(key) else None
        else:
            hit = (key, None) if path == key else None
        if hit is not None and (best is None or len(key) > len(best[0])):
            best = hit
    return best


def candidates(path: str, importing_dir: Candidate | None, imports: ImportMap) -> tuple[list[Candidate], str]:
    """The candidates for ``import "path"`` in order (each before its ``.mockitdown`` form is added),
    and why there are none when there are none."""
    if Path(path).is_absolute():  # C1
        return [Path(path)], ""
    if path.startswith(("./", "../")):  # C2
        return ([join(importing_dir, path)], "") if importing_dir is not None else ([], NO_IMPORTING_FILE)
    out: list[Candidate] = [join(importing_dir, path)] if importing_dir is not None else []  # C6
    hit = match(imports, path)
    if hit is not None:
        key, rest = hit
        for target in imports[key]:
            local = _local(target)
            out.append(local if rest is None else join(local, rest))
    return out, ("" if out else NO_KEY)


def with_extension(c: Candidate) -> Candidate:
    if isinstance(c, Path):
        return c.with_name(c.name + ".mockitdown")
    return c + ".mockitdown"


def fetch(url: str) -> str | None:
    """The text at an ``http(s)`` URL, or None on a 404; any other failure raises OSError (C9)."""
    try:
        with urllib.request.urlopen(url, timeout=HTTP_TIMEOUT) as response:  # noqa: S310 (http(s) only)
            return response.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise OSError(f"HTTP {e.code} {e.reason}") from e
    except urllib.error.URLError as e:
        raise OSError(str(e.reason)) from e
    except TimeoutError as e:
        raise OSError("timed out") from e
