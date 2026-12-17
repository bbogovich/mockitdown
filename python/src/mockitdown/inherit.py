"""A style modifier on a container reaches the controls inside it (R-PACK-014).

`.datePickerStyle(.graphical)` written on a Form or a VStack styles every DatePicker inside it, as in
SwiftUI, unless the picker, or a container nearer to it, names its own style. Modifier specs that list
``roles`` apply this way; the evaluator applies inner modifiers first, so the nearest style wins.
"""

from __future__ import annotations

from .model import View


def descendants(view: View):
    """Every view inside ``view`` (children, slots and the content of its modifiers), depth first."""
    stack = list(reversed(_inside(view)))
    while stack:
        v = stack.pop()
        yield v
        stack.extend(reversed(_inside(v)))


def _inside(view: View) -> list[View]:
    out = list(view.children)
    for views in view.slots.values():
        out.extend(views)
    for m in view.modifiers:
        if m.content:
            out.extend(m.content)
        for views in m.slots.values():
            out.extend(views)
    return out


def apply_style(view: View, roles: list, attr: str, value: object, styled: dict) -> None:
    """Sets ``attr`` on ``view`` if its role is listed or nothing is inside it (a pack's own picker of another
    role keeps the style written on it), else on each listed view inside it not yet styled.

    ``styled`` maps (id(view), attr) to the views a style was set on, by themselves or by a container (it
    holds them, so no id is reused while it lasts).
    """
    if view.role in roles or not _inside(view):
        view.attrs[attr] = value
        styled[(id(view), attr)] = view
        return
    for v in descendants(view):
        if v.role in roles and (id(v), attr) not in styled:
            v.attrs[attr] = value
            styled[(id(v), attr)] = v
