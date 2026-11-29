"""Syntax tree of a mockitdown source.

Views and values share one expression grammar, exactly as in Swift: ``Text("x").bold()`` is a call
on a member of a call. The evaluator decides from context whether an expression produces views
or a value.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from ..diagnostics import Location


class Node:
    loc: Location


# --- expressions ---------------------------------------------------------------------------------

@dataclass
class Literal(Node):
    value: object  # str | int | float | bool | None
    loc: Location = field(default_factory=Location)


@dataclass
class StringLit(Node):
    parts: list  # list[str | Expr]
    loc: Location = field(default_factory=Location)


@dataclass
class Ident(Node):
    name: str
    loc: Location = field(default_factory=Location)
    #: Written as a binding (`$name`); it evaluates to the bound value (R-EVAL-004.C9 exempts it).
    binding: bool = False


@dataclass
class EnumCase(Node):
    """Implicit member expression: ``.red``, ``.title``, ``.system(size: 12)``."""

    name: str
    loc: Location = field(default_factory=Location)


@dataclass
class Member(Node):
    base: Node
    name: str
    loc: Location = field(default_factory=Location)


@dataclass
class Arg:
    label: str | None
    value: Node
    #: Where the label was written (None for a positional argument).
    loc: Location | None = None


@dataclass
class Closure(Node):
    params: list[str]
    body: list[Node]  # statements
    loc: Location = field(default_factory=Location)


@dataclass
class Call(Node):
    callee: Node
    args: list[Arg]
    #: Trailing closures in order; the first is unlabeled (label None), the rest labeled.
    trailing: list[tuple[str | None, Closure]] = field(default_factory=list)
    loc: Location = field(default_factory=Location)


@dataclass
class ArrayLit(Node):
    items: list[Node]
    loc: Location = field(default_factory=Location)


@dataclass
class DictLit(Node):
    items: list[tuple[Node, Node]]
    loc: Location = field(default_factory=Location)


@dataclass
class TupleLit(Node):
    items: list[Arg]
    loc: Location = field(default_factory=Location)


@dataclass
class RangeExpr(Node):
    lo: Node
    hi: Node
    inclusive: bool
    loc: Location = field(default_factory=Location)


@dataclass
class Unary(Node):
    op: str
    operand: Node
    loc: Location = field(default_factory=Location)


@dataclass
class Binary(Node):
    op: str
    left: Node
    right: Node
    loc: Location = field(default_factory=Location)


@dataclass
class Ternary(Node):
    cond: Node
    then: Node
    other: Node
    loc: Location = field(default_factory=Location)


@dataclass
class Subscript(Node):
    base: Node
    index: Node
    loc: Location = field(default_factory=Location)


@dataclass
class KeyPath(Node):
    """``\\.self`` / ``\\.id`` — accepted (for ``ForEach(id:)``) and otherwise ignored."""

    path: str
    loc: Location = field(default_factory=Location)


# --- statements ----------------------------------------------------------------------------------

@dataclass
class ExprStmt(Node):
    expr: Node
    loc: Location = field(default_factory=Location)


@dataclass
class IfStmt(Node):
    cond: Node
    then: list[Node]
    other: list[Node]
    loc: Location = field(default_factory=Location)


@dataclass
class LetStmt(Node):
    name: str
    value: Node
    loc: Location = field(default_factory=Location)


# --- declarations --------------------------------------------------------------------------------

@dataclass
class Import(Node):
    """``import SwiftUI`` (a pack module) or ``import "path/to/file.mockitdown"`` (components), the
    latter optionally renamed: ``import "acme/cards" as Acme`` (R-LANG-003.C8)."""

    module: str | None = None
    path: str | None = None
    #: The library name given with ``as`` (R-IMP-007.C1), or None.
    alias: str | None = None
    loc: Location = field(default_factory=Location)


@dataclass
class Attribute(Node):
    """A top-level ``@Screen(...)`` directive (other attributes are parsed and dropped)."""

    name: str
    args: list[Arg]
    loc: Location = field(default_factory=Location)


@dataclass
class Property:
    name: str
    type: str  # the type as written, e.g. "String", "some View", "[String]"
    default: Node | None
    is_let: bool
    attributes: list[str]
    loc: Location = field(default_factory=Location)

    @property
    def is_view(self) -> bool:
        """R-LANG-004.C6: ``@ViewBuilder``, or a view type with one trailing ``?`` and enclosing parentheses
        ignored."""
        t = _bare_type(self.type)
        return ("ViewBuilder" in self.attributes or t in {"someView", "View", "Content", "AnyView"}
                or t.endswith("->someView") or t.endswith("->Content"))

    @property
    def is_optional_view(self) -> bool:
        """R-LANG-004.C6: a view-typed property whose type ends in ``?`` (``(some View)?``, ``Content?``)."""
        return self.is_view and self.type.replace(" ", "").endswith("?")


def _bare_type(written: str) -> str:
    """A type with spaces removed, one trailing ``?`` dropped and enclosing parentheses removed."""
    t = written.replace(" ", "")
    if t.endswith("?"):
        t = t[:-1]
    while t.startswith("(") and t.endswith(")") and _closes_at_end(t):
        t = t[1:-1]
    return t


def _closes_at_end(t: str) -> bool:
    """Whether the parenthesis opening ``t`` is the one closing it."""
    depth = 0
    for i, ch in enumerate(t):
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
            if depth == 0:
                return i == len(t) - 1
    return False


@dataclass
class StructDecl(Node):
    name: str
    conformances: list[str]
    properties: list[Property]
    body: list[Node] | None  # statements of `var body: some View { ... }`
    source: str = ""
    loc: Location = field(default_factory=Location)


@dataclass
class Module:
    """A parsed source: imports, directives, struct declarations and top-level view statements."""

    imports: list[Import] = field(default_factory=list)
    attributes: list[Attribute] = field(default_factory=list)
    structs: list[StructDecl] = field(default_factory=list)
    statements: list[Node] = field(default_factory=list)
    source: str = ""
