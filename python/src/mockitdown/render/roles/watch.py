"""What only a watch has (R-PACK-048.C4): the Now Playing view and a notification's two looks, which the ``card`` role
draws by name, and a date picker's wheels at ``watch``.

A mixin of :class:`mockitdown.render.html.Renderer`, called by ``r_card`` and ``_date_style``.
"""

from __future__ import annotations

import calendar
import datetime as _dt

from ...model import View
from .._util import _bool, _fmt, _name, _num

#: The elements drawn as a whole display of the watch.
WATCH_SCREENS = ("NowPlayingView", "WKNotificationScene")


class WatchRoles:
    """The watch's own screens and date wheels."""

    def watch_screen(self, v: View) -> str:
        return self._now_playing(v) if v.name == "NowPlayingView" else self._notification(v)

    def _now_playing(self, v: View) -> str:
        """The system's Now Playing interface: what plays, the transport keys with the progress as a ring around the
        middle one, and a row with the output and more."""
        title = self.text_or_slot(v, "title") or "Not Playing"
        artist = self.text_or_slot(v, "subtitle")
        played = min(max(_num(v.attr("value"), 0) or 0, 0), 1)
        play, act = ("pause.fill", "Pause") if _bool(v.attr("isPlaying")) else ("play.fill", "Play")

        def key(name: str, icon: str, label: str, style: str = "") -> str:
            return (f'<span class="mkd-card__key" data-key="{name}" role="button" aria-label="{label}"{style}>'
                    f"{self.icon(icon)}</span>")

        return (self.open(v, "card") + f'<div class="mkd-card__titles"><span class="mkd-card__title">{title}</span>'
                + (f'<span class="mkd-card__subtitle">{artist}</span>' if artist else "") + "</div>"
                '<div class="mkd-card__transport">' + key("back", "backward.fill", "Back")
                + key("play", play, act, f' style="--mkd-played:{_fmt(round(played, 3))}"') + key("forward", "forward.fill", "Forward")
                + '</div><div class="mkd-card__keys">' + key("output", "speaker.wave.2.fill", "Output") + key("more", "ellipsis", "More")
                + "</div></div>")

    def _notification(self, v: View) -> str:
        """A notification: the long look (the app's icon on the sash, the title and the message, the app's own content,
        its actions and the Dismiss button the system adds), or the short look (icon, title and message)."""
        icon = f'<span class="mkd-card__appicon">{self.icon(v.attr("systemImage", "icon") or "bell.fill", v=v)}</span>'
        title, body = self.text_or_slot(v, "title"), self.text_or_slot(v, "description")
        text = (f'<span class="mkd-card__title">{title}</span>' if title else "") \
            + (f'<span class="mkd-card__message">{body}</span>' if body else "")
        if _name(v.attr("variant")) == "shortLook":
            return self.open(v, "card") + icon + text + "</div>"
        date = self.text_or_slot(v, "status") or "now"
        own = [c for c in v.children if c.role != "button"]
        actions = [c for c in v.children if c.role == "button"]
        return (self.open(v, "card") + icon + f'<div class="mkd-card__platter"><span class="mkd-card__status">{date}</span>'
                + text + (f'<div class="mkd-card__body">{self.views(own)}</div>' if own else "") + "</div>"
                + f'<div class="mkd-card__actions">{self.slot(v, "actions")}{self.views(actions)}'
                + self._panel_button("Dismiss", "bordered") + "</div></div>")

    def _watch_dates(self, v: View, d: _dt.date, time: tuple[int, int, int], parts: list[str]) -> str:
        """A date picker's wheels: each part in its own frame, the focused one in green under its name. A picker for a
        date and a time asks for the date first and goes on with Next."""
        hh, mm, ss = time
        two = "{:02d}".format
        last = calendar.monthrange(d.year, d.month)[1]
        near = range(-2, 3)
        minutes = ("Minutes", [two((mm + k) % 60) for k in near], 2)
        colon = '<span class="mkd-wheel__colon">:</span>'
        if "date" in parts:
            wheels = [("Month", [str((d.month - 1 + k) % 12 + 1) for k in near], 2),
                      ("Day", [two((d.day - 1 + k) % last + 1) for k in near], 2),
                      ("Year", [str(d.year + k) for k in near], 2)]
            between = ("", "")
        elif "hourMinuteAndSecond" in parts:
            wheels = [("Hours", [two((hh + k) % 24) for k in near], 2), minutes,
                      ("Seconds", [two((ss + k) % 60) for k in near], 2)]
            between = (colon, colon)
        else:
            wheels = [("Hours", [str((hh - 1 + k) % 12 + 1) for k in near], 2), minutes,
                      ("AM/PM", ["AM", "PM"], 0 if hh < 12 else 1)]
            between = (colon, "")
        out, focused = [], ' data-focused="true"'
        for i, (name, items, sel) in enumerate(wheels):
            cells = "".join(
                f'<span class="mkd-wheel__item" data-offset="{k - sel}"' + (' aria-selected="true"' if k == sel else "")
                + f">{item}</span>" for k, item in enumerate(items))
            out.append(f'<span class="mkd-wheel__part"{focused if i == 1 else ""}>'
                       + (f'<span class="mkd-wheel__label">{name}</span>' if i == 1 else "")
                       + f'<span class="mkd-wheel__column">{cells}</span></span>' + (between[i] if i < 2 else ""))
        label = "" if v.has_mod("labelsHidden") else self.text_or_slot(v, "label", "title")
        both = "date" in parts and len(parts) > 1
        return (self.open(v, "wheel", data={"parts": "date" if "date" in parts else "time"}, attrs={"role": "group"})
                + (f'<span class="mkd-wheel__title">{label}</span>' if label else "")
                + f'<span class="mkd-wheel__parts">{"".join(out)}</span>'
                + (self._panel_button("Next", "borderedProminent") if both else "") + "</div>")
