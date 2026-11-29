"""Components as templates (R-IMP-009, R-EVAL-005.C2): which property a call's content fills.

A struct's view-typed properties are its content slots. The evaluator binds arguments to them; this module
decides where the unlabelled trailing closure goes and which labelled arguments are view expressions, so
the binding rules stay in one place, the same as ``typescript/src/core/slots.ts``.
"""

from __future__ import annotations

from collections.abc import Container, Sequence

from .syntax import ast as A


def is_slot(prop: A.Property) -> bool:
    """A content slot: a view-typed, stored (non-computed) property."""
    return prop.is_view and "computed" not in prop.attributes


def trailing_slot(props: Sequence[A.Property], bound: Container[str]) -> A.Property | None:
    """R-EVAL-005.C2: the slot the unlabelled trailing closure fills among those no labelled argument bound:
    the one named ``content``, else the first in declaration order without a default, else the first."""
    open_slots = [p for p in props if is_slot(p) and p.name not in bound]
    for p in open_slots:
        if p.name == "content":
            return p
    for p in open_slots:
        if p.default is None:
            return p
    return open_slots[0] if open_slots else None


def is_view_argument(prop: A.Property | None, value: A.Node) -> bool:
    """R-IMP-009.C3: a labelled argument that is not a closure, binding a slot, is a view expression."""
    return prop is not None and is_slot(prop) and not isinstance(value, A.Closure)
