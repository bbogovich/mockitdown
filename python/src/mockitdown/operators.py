"""The evaluator's pure value helpers (A-EVAL-1): binary operators, dotted view names and the ``Text`` call a
literal used as a view becomes. None reports a diagnostic; the evaluator turns an operator's error into one.
"""

from __future__ import annotations

from .diagnostics import Location
from .env import Env, format_value
from .syntax import ast as A


def binary_op(op: str, a: object, b: object) -> object:
    """A binary operator other than ``&&`` and ``||`` applied to two values; None for an unknown operator.
    Raises ``TypeError`` or ``ZeroDivisionError`` for operands it cannot combine."""
    if op == "==":
        return a == b
    if op == "!=":
        return a != b
    if op == "+":
        if isinstance(a, str) or isinstance(b, str):
            return format_value(a) + format_value(b)
        return a + b  # type: ignore[operator]
    if op == "-":
        return a - b  # type: ignore[operator]
    if op == "*":
        return a * b  # type: ignore[operator]
    if op == "/":
        return a / b if isinstance(a, float) or isinstance(b, float) else a // b  # type: ignore[operator]
    if op == "<":
        return a < b  # type: ignore[operator]
    if op == ">":
        return a > b  # type: ignore[operator]
    if op == "<=":
        return a <= b  # type: ignore[operator]
    if op == ">=":
        return a >= b  # type: ignore[operator]
    return None


def dotted_name(callee: A.Node, env: Env) -> str | None:
    """R-EVAL-003.C9: the dotted name a callee writes (``Badge.Ribbon``), when every part begins with an
    uppercase letter and the first is neither a variable in scope nor ``Color``; else None."""
    parts: list[str] = []
    while isinstance(callee, A.Member):
        parts.append(callee.name)
        callee = callee.base
    if not parts or not isinstance(callee, A.Ident) or callee.binding:
        return None
    parts.append(callee.name)
    parts.reverse()
    if not all(p[:1].isupper() for p in parts) or parts[0] == "Color" or env.lookup(parts[0])[0]:
        return None
    return ".".join(parts)


def text_call(text: object, loc: Location) -> A.Call:
    """The ``Text(text)`` call a literal or a text value used as a view stands for."""
    return A.Call(A.Ident("Text", loc), [A.Arg(None, A.Literal(text))], [], loc)
