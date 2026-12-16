/**
 * What only a watch has (port of `mockitdown.render.roles.watch`, R-PACK-048.C4): the Now Playing view and a
 * notification's two looks, which the `card` role draws by name, and a date picker's wheels at `watch`. Functions over
 * the {@link Renderer}.
 */

import type { View } from "../../model.js";
import { pyRoundTo } from "../../pyformat.js";
import { PyFloat } from "../../values.js";
import { at, bool, fmt, monthLen, name, num, or, type PyDate } from "../util.js";
import type { Renderer } from "../html.js";
import { button } from "./windows.js";

/** The elements drawn as a whole display of the watch. */
export const WATCH_SCREENS: readonly string[] = ["NowPlayingView", "WKNotificationScene"];

export function watchScreen(r: Renderer, v: View): string {
  return v.name === "NowPlayingView" ? nowPlaying(r, v) : notification(r, v);
}

/**
 * The system's Now Playing interface: what plays, the transport keys with the progress as a ring around the middle one,
 * and a row with the output and more.
 */
function nowPlaying(r: Renderer, v: View): string {
  const title = r.textOrSlot(v, "title") || "Not Playing";
  const artist = r.textOrSlot(v, "subtitle");
  const played = Math.min(Math.max(num(at(v, "value"), 0) ?? 0, 0), 1);
  const [play, act] = bool(at(v, "isPlaying")) ? ["pause.fill", "Pause"] as const : ["play.fill", "Play"] as const;
  const key = (id: string, icon: string, label: string, style = ""): string =>
    `<span class="mkd-card__key" data-key="${id}" role="button" aria-label="${label}"${style}>${r.icon(icon)}</span>`;
  return r.open(v, "card") + `<div class="mkd-card__titles"><span class="mkd-card__title">${title}</span>`
    + (artist ? `<span class="mkd-card__subtitle">${artist}</span>` : "") + "</div>"
    + '<div class="mkd-card__transport">' + key("back", "backward.fill", "Back")
    + key("play", play, act, ` style="--mkd-played:${fmt(new PyFloat(pyRoundTo(played, 3)))}"`) + key("forward", "forward.fill", "Forward")
    + '</div><div class="mkd-card__keys">' + key("output", "speaker.wave.2.fill", "Output") + key("more", "ellipsis", "More") + "</div></div>";
}

/**
 * A notification: the long look (the app's icon on the sash, the title and the message, the app's own content, its
 * actions and the Dismiss button the system adds), or the short look (icon, title and message).
 */
function notification(r: Renderer, v: View): string {
  const icon = `<span class="mkd-card__appicon">${r.icon(or(at(v, "systemImage", "icon"), "bell.fill"), "mkd-icon", v)}</span>`;
  const title = r.textOrSlot(v, "title");
  const body = r.textOrSlot(v, "description");
  const text = (title ? `<span class="mkd-card__title">${title}</span>` : "")
    + (body ? `<span class="mkd-card__message">${body}</span>` : "");
  if (name(at(v, "variant")) === "shortLook") return r.open(v, "card") + icon + text + "</div>";
  const date = r.textOrSlot(v, "status") || "now";
  const own = v.children.filter((c) => c.role !== "button");
  const actions = v.children.filter((c) => c.role === "button");
  return r.open(v, "card") + icon + `<div class="mkd-card__platter"><span class="mkd-card__status">${date}</span>${text}`
    + (own.length ? `<div class="mkd-card__body">${r.views(own)}</div>` : "") + "</div>"
    + `<div class="mkd-card__actions">${r.slot(v, "actions")}${r.views(actions)}${button("Dismiss", "bordered")}</div></div>`;
}

const NEAR = [-2, -1, 0, 1, 2];
const two = (n: number): string => String(n).padStart(2, "0");
const mod = (n: number, m: number): number => ((n % m) + m) % m;

/**
 * A date picker's wheels: each part in its own frame, the focused one in green under its name. A picker for a date and
 * a time asks for the date first and goes on with Next.
 */
export function watchDates(r: Renderer, v: View, d: PyDate, time: readonly number[], parts: readonly string[]): string {
  const [hh, mm, ss] = time;
  const minutes: [string, string[], number] = ["Minutes", NEAR.map((k) => two(mod(mm + k, 60))), 2];
  const colon = '<span class="mkd-wheel__colon">:</span>';
  const date = parts.includes("date");
  let wheels: [string, string[], number][];
  let between = ["", ""];
  if (date) {
    const last = monthLen(d.year, d.month);
    wheels = [["Month", NEAR.map((k) => String(mod(d.month - 1 + k, 12) + 1)), 2],
      ["Day", NEAR.map((k) => two(mod(d.day - 1 + k, last) + 1)), 2], ["Year", NEAR.map((k) => String(d.year + k)), 2]];
  } else if (parts.includes("hourMinuteAndSecond")) {
    wheels = [["Hours", NEAR.map((k) => two(mod(hh + k, 24))), 2], minutes, ["Seconds", NEAR.map((k) => two(mod(ss + k, 60))), 2]];
    between = [colon, colon];
  } else {
    wheels = [["Hours", NEAR.map((k) => String(mod(hh - 1 + k, 12) + 1)), 2], minutes, ["AM/PM", ["AM", "PM"], hh < 12 ? 0 : 1]];
    between = [colon, ""];
  }
  const out = wheels.map(([part, items, sel], i) => {
    const cells = items.map((item, k) =>
      `<span class="mkd-wheel__item" data-offset="${k - sel}"${k === sel ? ' aria-selected="true"' : ""}>${item}</span>`).join("");
    return `<span class="mkd-wheel__part"${i === 1 ? ' data-focused="true"' : ""}>`
      + (i === 1 ? `<span class="mkd-wheel__label">${part}</span>` : "")
      + `<span class="mkd-wheel__column">${cells}</span></span>` + (between[i] ?? "");
  }).join("");
  const label = v.hasMod("labelsHidden") ? "" : r.textOrSlot(v, "label", "title");
  return r.open(v, "wheel", "div", { data: { parts: date ? "date" : "time" }, attrs: { role: "group" } })
    + (label ? `<span class="mkd-wheel__title">${label}</span>` : "")
    + `<span class="mkd-wheel__parts">${out}</span>`
    + (date && parts.length > 1 ? button("Next", "borderedProminent") : "") + "</div>";
}
