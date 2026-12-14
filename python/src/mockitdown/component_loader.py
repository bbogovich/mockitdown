"""Loading imported component files into their libraries (R-IMP-003, R-IMP-004, R-IMP-007): each
``import "path"`` is resolved (:mod:`mockitdown.imports`), parsed once per mockup, its own imports loaded
depth first, and its structs joined to the library it is imported as. Owned by one
:class:`~mockitdown.evaluate.Evaluator` per screen.
"""

from __future__ import annotations

from pathlib import Path

from . import imports as importmap
from .diagnostics import Diagnostics, MockitdownSyntaxError
from .env import ImportContext
from .imports import Candidate
from .libraries import Libraries, is_identifier, library_name, not_identifier_message
from .syntax import ast as A
from .syntax import parse


class ImportCache:
    """Parsed component files keyed by resolved path and modification time."""

    def __init__(self) -> None:
        self._entries: dict[Path, tuple[float, A.Module]] = {}

    def load(self, path: Path) -> A.Module:
        mtime = path.stat().st_mtime
        hit = self._entries.get(path)
        if hit and hit[0] == mtime:
            return hit[1]
        mod = parse(path.read_text(encoding="utf-8"), source=str(path))
        self._entries[path] = (mtime, mod)
        return mod


IMPORT_CACHE = ImportCache()


class ComponentLoader:
    def __init__(self, libraries: Libraries, diagnostics: Diagnostics, context: ImportContext) -> None:
        self.libraries = libraries
        self.diags = diagnostics
        self._context = context
        #: Component files loaded in this mockup, by resolved location, and the libraries each joined.
        self._loaded: dict[Candidate, A.Module] = {}
        self._joined: set[tuple[Candidate, str]] = set()

    def _resolve_import(self, path: str, base_dir: Candidate | None) -> tuple[Candidate | None, str | None, str]:
        """The first existing candidate for ``import "path"`` and its text (None for a local file,
        read through the cache), or None and the message part listing what was tried (R-IMP-002)."""
        if importmap.is_page_library(path):  # a library block of the page, nothing else (R-IMP-008.C3)
            text = importmap.page_library(path, self._context.libraries)
            return (path, text, "") if text is not None else (None, None, "")
        tried: list[str] = []
        found, why = importmap.candidates(path, base_dir, self._context.imports)
        for c in found:
            for cand in (c, importmap.with_extension(c)):
                tried.append(str(cand))
                if isinstance(cand, Path):
                    if cand.is_file():
                        return cand.resolve(), None, ""
                else:
                    text = importmap.fetch(cand)  # OSError: an unreadable file (C9)
                    if text is not None:
                        return cand, text, ""
        return None, None, f"tried {', '.join(tried)}" if tried else f"tried nothing: {why}"

    def load(self, imports: list[A.Import], base_dir: Candidate | None, importing: str | None,
             block_source: str = "") -> None:
        """Load file imports depth first (R-IMP-003), each into its library (R-IMP-007.C1, C3); ``importing``
        is the importing component file's library, None for the block."""
        for imp in imports:
            if imp.path is None:
                continue
            try:
                resolved, text, tried = self._resolve_import(imp.path, base_dir)
            except OSError as e:
                self.diags.error(f"cannot read import {imp.path!r}: {e}", imp.loc, "import")
                continue
            if resolved is None:
                self.diags.error(importmap.missing_message(imp.path, tried), imp.loc, "import")
                continue
            library = library_name(imp.path, imp.alias, importing, block_source)
            if not is_identifier(library):  # reachable unqualified only (R-IMP-007.C2)
                self.diags.warning(not_identifier_message(imp.path), imp.loc, "import")
            name = resolved.name if isinstance(resolved, Path) else resolved.rsplit("/", 1)[-1]
            if resolved in self._loaded:
                # Loaded once (R-IMP-003.C2); imported again under another library name, it joins that one too.
                self._join(resolved, self._loaded[resolved], library, name)
                continue
            try:
                mod = IMPORT_CACHE.load(resolved) if text is None else parse(text, source=str(resolved))
            except MockitdownSyntaxError as e:
                self.diags.extend([e.diagnostic])
                continue
            except OSError as e:
                self.diags.error(f"cannot read import {imp.path!r}: {e}", imp.loc, "import")
                continue
            self._loaded[resolved] = mod
            self.libraries.open(library)
            self.load(mod.imports, importmap.nested_directory(resolved, base_dir), library)
            self._join(resolved, mod, library, name)
            if mod.statements:
                self.diags.warning(f"{name}: top-level views in an imported file are ignored",
                                   mod.statements[0].loc, "import")

    def _join(self, location: Candidate, mod: A.Module, library: str, name: str) -> None:
        """Add a loaded file's structs to ``library``, once per library (R-IMP-004.C1, C4)."""
        if (location, library) in self._joined:
            return
        self._joined.add((location, library))
        self.libraries.open(library)
        for s in mod.structs:
            if self.libraries.put(library, s):
                self.diags.warning(f"struct {s.name} from {name} replaces an earlier definition", s.loc, "import")
