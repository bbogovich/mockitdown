"""The macOS windows the ``card`` role draws by name: the open and the save panel, and a Settings window's title
(R-PACK-048.C9, C10).

A mixin of :class:`mockitdown.render.html.Renderer`, called by ``r_card``.
"""

from __future__ import annotations

from ...model import View
from .._util import _bool, _fmt, esc

#: The elements drawn as a panel that chooses files: NSOpenPanel and NSSavePanel, what `fileImporter` and
#: `fileExporter` show.
FILE_PANELS = ("OpenPanel", "SavePanel")
#: The sidebar of a file panel: the folders every Mac has.
PLACES = (("Applications", "square.grid.2x2"), ("Desktop", "desktopSymbol"), ("Documents", "doc"),
          ("Downloads", "arrow.down.to.line"))


class WindowRoles:
    """The macOS windows of the ``card`` role: file panels and the Settings window's title."""

    def settings_title(self, v: View) -> str:
        """The title of a ``Settings`` window without one: its visible pane's, as in a Mac app."""
        tabs = next((c for c in v.children if c.role == "tabs"), None)
        panes = [c for c in tabs.children if c.role == "tab"] if tabs else []
        if not panes:
            return ""
        chosen = tabs.attr("selection", "selected", "value", "active")
        pane = panes[0]
        if isinstance(chosen, (int, float)) and not isinstance(chosen, bool):
            pane = panes[int(chosen)] if 0 <= int(chosen) < len(panes) else pane
        elif chosen is not None:
            pane = next((c for c in panes if _fmt(c.attr("label", "title", "text")) == _fmt(chosen)), pane)
        pane = next((c for c in panes if _bool(c.attr("selected"))), pane)
        label = pane.attr("label", "title", "text")
        return self.content(label) if label is not None else ""

    def file_panel(self, v: View) -> str:
        """``OpenPanel`` and ``SavePanel``: the message, the name field (save), the browser, the accessory view, the
        buttons. A save panel without contents is the compact one: no browser, its folder in a pop-up button."""
        save = v.name == "SavePanel"
        location = _fmt(v.attr("subtitle") if save else v.attr("title", "subtitle")) or "Documents"
        message = self.text_or_slot(v, "description")
        accessory = self.slot(v, "footer")
        browser = bool(v.children) or not save
        parts = [f'<div class="mkd-card__message">{message}</div>'] if message else []
        if save:
            name = self.text_or_slot(v, "title") or "Untitled"
            rows = [("Save As:", f'<span class="mkd-card__input" data-selected="true"><span>{name}</span></span>'),
                    ("Tags:", '<span class="mkd-card__input"></span>')]
            if not browser:
                rows.append(("Where:", self._location(location)))
            parts.append('<div class="mkd-card__fields">' + "".join(
                f'<span class="mkd-card__label">{label}</span>{control}' for label, control in rows) + "</div>")
        if browser:
            parts.append(self._browser(v, location))
        if accessory:
            parts.append(f'<div class="mkd-card__accessory">{accessory}</div>')
        buttons = self.slot(v, "actions") or (
            self._panel_button("Cancel", "bordered")
            + self._panel_button(_fmt(v.attr("action")) or ("Save" if save else "Open"), "borderedProminent"))
        folder = self._panel_button("New Folder", "bordered") if save and browser else ""
        parts.append(f'<div class="mkd-card__actions">{folder}<span class="mkd-card__gap"></span>{buttons}</div>')
        return self.open(v, "card", data={"panel": "save" if save else "open"}) + "".join(parts) + "</div>"

    def _browser(self, v: View, location: str) -> str:
        places = "".join(
            f'<span class="mkd-card__place" data-selected="{"true" if name == location else "false"}">'
            f'{self.icon(icon)}<span>{name}</span></span>' for name, icon in PLACES)
        bar = (f'<span class="mkd-card__history">{self.icon("chevron.left")}{self.icon("chevron.right")}</span>'
               + self._location(location)
               + f'<span class="mkd-card__search">{self.icon("magnifyingglass")}<span>Search</span></span>')
        return ('<div class="mkd-card__browser"><div class="mkd-card__sidebar">'
                f'<span class="mkd-card__group">Favorites</span>{places}</div>'
                f'<div class="mkd-card__files"><div class="mkd-card__toolbar">{bar}</div>'
                f'<div class="mkd-card__body">{self.views(v.children)}</div></div></div>')

    def _location(self, location: str) -> str:
        return (f'<span class="mkd-card__location" role="button">{self.icon("folder")}<span>{esc(location)}</span>'
                f'{self.icon("chevron.up.down")}</span>')

    @staticmethod
    def _panel_button(label: str, variant: str) -> str:
        return (f'<span class="mkd-button" data-el="Button" data-variant="{variant}" role="button">'
                f'<span class="mkd-button__label">{esc(label)}</span></span>')
