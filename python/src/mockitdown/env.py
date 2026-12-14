"""The evaluator's scope and limits (A-EVAL-1): the :class:`Env` chain of variables, the import context, the
evaluation limits and how values are written into text. Re-exported by :mod:`mockitdown.evaluate`.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path

from .imports import ImportMap
from .model import EnumValue, ViewList

MAX_DEPTH = 48
MAX_ITERATIONS = 500

#: Annotation modifiers that mark only the first of several views.
ONCE_MODIFIERS = frozenset({"callout", "annotation", "pointer", "cursor", "marquee", "dragSelect", "highlight", "tap"})


class Env:
    __slots__ = ("vars", "parent", "derived", "library")

    def __init__(self, parent: Env | None = None, values: dict | None = None) -> None:
        self.vars: dict[str, object] = dict(values or {})
        self.parent = parent
        #: In edit mode, the ordinal of the innermost ForEach, if or struct call evaluating here (R-EDIT-004.C5).
        self.derived: str = parent.derived if parent is not None else ""
        #: The library of the struct whose body is evaluated here, None for the block (R-IMP-007.C5).
        self.library: str | None = parent.library if parent is not None else None

    def lookup(self, name: str) -> tuple[bool, object]:
        e: Env | None = self
        while e is not None:
            if name in e.vars:
                return True, e.vars[name]
            e = e.parent
        return False, None

    def child(self, values: dict | None = None) -> Env:
        return Env(self, values)

    def deriving(self, ordinal: str) -> Env:
        """A child environment whose views are derived from ``ordinal`` (unchanged when it is "")."""
        if not ordinal:
            return self
        env = Env(self)
        env.derived = ordinal
        return env


@dataclass
class ImportContext:
    """Where ``import "path"`` statements are resolved (R-IMP-002, :mod:`mockitdown.imports`)."""

    #: The import map, every target a tuple (:func:`mockitdown.imports.normalize_map`).
    imports: ImportMap = field(default_factory=dict)
    #: Directory of the file holding the block (for relative imports), if known.
    base_dir: Path | None = None
    #: The page's library blocks, name → source, for ``import "#name"`` (R-IMP-008.C3, C9).
    libraries: dict[str, str] = field(default_factory=dict)


def format_value(v: object) -> str:
    if v is None:
        return "nil"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, float):
        return str(int(v)) if v.is_integer() else f"{v:g}"
    if isinstance(v, (EnumValue,)):
        return v.name
    if isinstance(v, list):
        return "[" + ", ".join(format_value(x) for x in v) + "]"
    if isinstance(v, ViewList):
        return ""
    return str(v)


def truthy(v: object) -> bool:
    if isinstance(v, (list, dict, str, tuple)):
        return len(v) > 0
    return bool(v)
