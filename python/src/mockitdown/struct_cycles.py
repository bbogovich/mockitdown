"""Struct self-embedding (R-EVAL-005.C10), decided statically over the loaded structs: which structs a struct
names, and the path by which a struct reaches itself. Pure functions of the
:class:`~mockitdown.libraries.Libraries`; the evaluator memoizes the answer per screen.
"""

from __future__ import annotations

from dataclasses import fields, is_dataclass

from .libraries import Libraries
from .syntax import ast as A

#: A struct as a node of the self-embedding search: its library (None for the block's own) and name.
StructKey = tuple[str | None, str]


def struct_uses(libraries: Libraries, key: StructKey) -> list[StructKey]:
    """The structs named in a struct's body, computed properties and property defaults, in source order,
    counting branches that may never run; a name resolves as it would inside that struct (R-IMP-007.C4,
    C5), so a struct calling another library's struct of its own name is no cycle."""
    library = key[0]
    decl = libraries.lookup(*key)
    props = {p.name for p in decl.properties}
    out: list[StructKey] = []

    def use(found: StructKey) -> None:
        if found not in out:
            out.append(found)

    def walk(node: object, callee: bool = False) -> None:
        if isinstance(node, A.Ident):
            # A bare name that is one of the struct's own properties is that property, not the struct.
            if callee or node.name not in props:
                r = libraries.resolve(node.name, library)
                if r.decl is not None:
                    use((r.library, node.name))
            return
        if isinstance(node, A.Member) and isinstance(node.base, A.Ident) and node.base.name not in props \
                and libraries.is_library(node.base.name):
            if libraries.qualified(node.base.name, node.name) is not None:
                use((node.base.name, node.name))
            return
        if isinstance(node, A.Call):
            walk(node.callee, True)
            walk(node.args)
            walk(node.trailing)
            return
        if isinstance(node, (list, tuple)):
            for item in node:
                walk(item)
            return
        if is_dataclass(node) and not isinstance(node, type):
            for f in fields(node):
                if f.name != "loc":
                    walk(getattr(node, f.name))

    for p in decl.properties:
        walk(p.default)
    walk(decl.body)
    return out


def struct_cycle(libraries: Libraries, name: StructKey) -> list[str] | None:
    """The path by which a struct reaches itself (``[S, T, S]``, by struct name), or None."""
    found: list[StructKey] | None = None
    path = [name]
    on_path = {name}
    visited: set[StructKey] = set()
    uses: dict[StructKey, list[StructKey]] = {}

    def edges(n: StructKey) -> list[StructKey]:
        if n not in uses:
            uses[n] = struct_uses(libraries, n)
        return uses[n]

    # Iterative depth-first search, so a long chain of structs cannot exhaust the stack.
    stack = [iter(edges(name))]
    while stack and found is None:
        nxt = next(stack[-1], None)
        if nxt is None:
            stack.pop()
            done = path.pop()
            on_path.discard(done)
            visited.add(done)
            continue
        if nxt == name:
            found = path + [name]
        elif nxt not in on_path and nxt not in visited:
            path.append(nxt)
            on_path.add(nxt)
            stack.append(iter(edges(nxt)))
    return [n for _, n in found] if found is not None else None
