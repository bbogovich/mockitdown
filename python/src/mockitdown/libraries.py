"""Libraries of components (R-IMP-007, R-IMP-004): which library an import belongs to, and which struct a
name or a qualified name ``L.Name`` resolves to.

Every file import belongs to a library: its ``as`` alias, the name of ``import "#name"``, the importing
file's library for a ``./`` or ``../`` path (a block's: its source file's base name), else the first
segment of the path without a leading ``@``. Structs of one library replace one another in load order;
structs of different libraries never do. An unqualified name resolves to a struct of the block, then,
inside a library's struct, that library's own, then the one library declaring it; when several do, it
is ambiguous. The evaluator keeps one :class:`Libraries` per mockup; ``typescript/src/core/libraries.ts``
mirrors this module.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import PurePath

from .syntax import ast as A

_EXTENSION = ".mockitdown"


def is_identifier(name: str) -> bool:
    """A name of the lexer's identifier form (a letter or ``_``, then letters, digits or ``_``)."""
    return bool(name) and (name[0].isalpha() or name[0] == "_") and all(c.isalnum() or c == "_" for c in name)


def _stem(source: str) -> str:
    """A file's base name without its extension (``docs/guide/page.md`` → ``page``)."""
    name = PurePath(source).name if source else ""
    dot = name.rfind(".")
    return name[:dot] if dot > 0 else name


def library_name(path: str, alias: str | None, importing: str | None, block_source: str) -> str:
    """R-IMP-007.C1: the library of ``import "path" [as alias]``; ``importing`` is the library of the
    importing component file (None for the block), ``block_source`` the block's source file."""
    if alias:
        return alias
    if path.startswith("#"):
        return path[1:]
    if path.startswith(("./", "../")):
        return importing if importing is not None else _stem(block_source)
    segments = [s for s in path.split("/") if s]
    first = segments[0] if segments else ""
    if len(segments) == 1 and first.endswith(_EXTENSION):  # `kpi.mockitdown` names the file `kpi` does
        first = first[: -len(_EXTENSION)]
    return first[1:] if first.startswith("@") else first


@dataclass
class Resolution:
    """What an unqualified name resolves to: a struct and the library it was found in (None for the
    block's own), or, when it is ambiguous, the libraries declaring it in load order."""

    decl: A.StructDecl | None = None
    library: str | None = None
    ambiguous: list[str] = field(default_factory=list)


class Libraries:
    """The structs of one mockup: the block's own and those of each loaded library, in load order."""

    def __init__(self) -> None:
        self.local: dict[str, A.StructDecl] = {}
        self.libraries: dict[str, dict[str, A.StructDecl]] = {}

    def declare(self, decl: A.StructDecl) -> None:
        """A struct declared in the block (R-IMP-004.C2)."""
        self.local[decl.name] = decl

    def open(self, library: str) -> None:
        """Register a library on its first import, so that load order is import order."""
        self.libraries.setdefault(library, {})

    def put(self, library: str, decl: A.StructDecl) -> bool:
        """Add ``decl`` to ``library``; True when it replaces another file's struct of that name (R-IMP-004.C1)."""
        structs = self.libraries.setdefault(library, {})
        prev = structs.get(decl.name)
        structs[decl.name] = decl
        return prev is not None and prev.source != decl.source

    def is_library(self, name: str) -> bool:
        return name in self.libraries

    def known(self, name: str) -> bool:
        """Whether any struct of the mockup has this name (so a call or a bare name of it is a view)."""
        return name in self.local or any(name in s for s in self.libraries.values())

    def qualified(self, library: str, name: str) -> A.StructDecl | None:
        """R-IMP-007.C4: the struct ``name`` of ``library``."""
        return self.libraries.get(library, {}).get(name)

    def resolve(self, name: str, library: str | None) -> Resolution:
        """R-IMP-007.C5, C6: ``name`` as written inside a struct of ``library`` (None: the block or one of its
        structs)."""
        if name in self.local:
            return Resolution(self.local[name])
        if library is not None and name in self.libraries.get(library, {}):
            return Resolution(self.libraries[library][name], library)
        hits = [(lib, structs[name]) for lib, structs in self.libraries.items() if name in structs]
        if not hits:
            return Resolution()
        if len({id(decl) for _, decl in hits}) == 1:  # one file joined to several libraries
            return Resolution(hits[0][1], hits[0][0])
        return Resolution(ambiguous=[lib for lib, _ in hits])

    def lookup(self, library: str | None, name: str) -> A.StructDecl:
        """The struct a resolution named (``library`` None: the block's own)."""
        return self.local[name] if library is None else self.libraries[library][name]

    def names(self) -> list[str]:
        """Every struct name, the libraries' in load order, then the block's."""
        out: dict[str, None] = {}
        for structs in self.libraries.values():
            out.update(dict.fromkeys(structs))
        out.update(dict.fromkeys(self.local))
        return list(out)


def ambiguous_message(name: str, libraries: list[str]) -> str:
    """R-IMP-007.C6."""
    return (f"{name!r} is ambiguous: declared by libraries {', '.join(libraries)}; "
            f"write {' or '.join(f'{lib}.{name}' for lib in libraries)}")


def missing_message(library: str, name: str) -> str:
    """R-IMP-007.C4."""
    return f"library {library!r} has no component {name!r}"


def not_identifier_message(path: str) -> str:
    """R-IMP-007.C2."""
    return f"library name of {path!r} is not an identifier; import it with `as`"
