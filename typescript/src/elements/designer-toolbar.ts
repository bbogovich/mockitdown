/**
 * The toolbar and the status bar of `<mockitdown-designer>` (R-TOOL-003, A-WEB-5): what they show of
 * the session, drawn as functions of the parts and the session. The toolbar's mockup name, pack and
 * device (C10), Undo and Redo (R-EDIT-007.C10), the zoom control (R-TOOL-011.C3), Preview mode's list
 * of mockups, its appearance toggle (C9) and the Help link (C18); the status bar's diagnostic count,
 * the first parse error (R-TOOL-009.C3) and the breadcrumb of the selection (C12). They change nothing
 * in the session (A-WEB-5.K2). Imports nothing from designer.ts.
 */

import { mockupOptions, mockupPack } from "../design/document.js";
import { mockupDevice, mockupPlatform } from "../design/platforms.js";
import { ZOOM_STEPS } from "../design/canvas.js";
import type { DesignSession } from "../design/session.js";

/** The parts {@link drawStatus} writes. */
export interface StatusParts {
  name: HTMLElement;
  pack: HTMLElement;
  device: HTMLElement;
  diagnostics: HTMLElement;
  statusMessage: HTMLElement;
  breadcrumb: HTMLElement;
}

/** A zoom factor as the zoom control shows it: `10%`, `150%`. */
export function zoomLabel(zoom: number): string {
  return `${Math.round(zoom * 100)}%`;
}

/**
 * The active mockup's name, pack and device (C10), its diagnostic count, its first error while the
 * code does not parse (R-TOOL-009.C3) and the breadcrumb of the selection (C12).
 */
export function drawStatus(el: StatusParts, session: DesignSession): void {
  const name = session.active;
  el.name.textContent = name ?? "";
  const pack = name === null ? null : mockupPack(session.document, name);
  const options = name === null ? null : mockupOptions(session.document, name);
  const named = typeof options?.device === "string" ? options.device : null;
  const device = named ?? (name === null ? null : mockupDevice(session, name));
  // A pack with platforms is called by the mockup's platform (R-PACK-047.C9).
  el.pack.textContent = (name === null ? null : mockupPlatform(session, name)?.name) ?? pack ?? "";
  // A narrow toolbar cuts the name short; the tooltip has it whole.
  el.pack.title = `Pack: ${el.pack.textContent}`;
  el.device.textContent = device ?? "";
  el.pack.hidden = pack === null;
  el.device.hidden = device === null;
  const count = name === null ? 0 : session.diagnostics(name).length;
  el.diagnostics.textContent = `${count} diagnostic${count === 1 ? "" : "s"}`;
  const error = name !== null && !session.parses(name) ? session.diagnostics(name).find((d) => d.severity === "error") : undefined;
  const line = error?.location?.line;
  el.statusMessage.textContent = error ? `${line ? `Line ${line}: ` : ""}${error.message}` : "";
  el.breadcrumb.replaceChildren(...breadcrumb(session));
}

/** The breadcrumb's crumbs: the path to the first selected node, then `+n` for the others. */
function breadcrumb(session: DesignSession): Node[] {
  const name = session.active;
  const crumbs: Node[] = [];
  const tree = name === null ? null : session.tree(name);
  const sel = session.selection;
  const first = sel.length && tree ? tree.byId(sel[0]!) : null;
  const path = [];
  for (let n = first; n; n = n.parent) path.unshift(n);
  path.forEach((n, i) => {
    if (i) {
      const sep = document.createElement("span");
      sep.className = "mkd-designer__sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "›";
      crumbs.push(sep);
    }
    const b = document.createElement("button");
    b.type = "button";
    b.className = "mkd-designer__crumb";
    b.setAttribute("part", "crumb");
    b.dataset.node = n.id;
    b.textContent = n.name;
    if (i === path.length - 1) b.setAttribute("aria-current", "true");
    crumbs.push(b);
  });
  if (sel.length > 1) {
    const more = document.createElement("span");
    more.className = "mkd-designer__sep";
    more.textContent = `+${sel.length - 1}`;
    crumbs.push(more);
  }
  return crumbs;
}

/** Undo and Redo follow `canUndo` and `canRedo` (R-EDIT-007.C10); disabled in Preview mode. */
export function drawHistory(undo: HTMLButtonElement, redo: HTMLButtonElement, session: DesignSession, preview: boolean): void {
  undo.disabled = preview || !session.canUndo;
  redo.disabled = preview || !session.canRedo;
}

/** The zoom control shows the canvas's zoom: its step, else the zoom itself in the hidden first option. */
export function drawZoom(select: HTMLSelectElement, zoom: number): void {
  const step = ZOOM_STEPS.find((z) => Math.abs(z - zoom) < 1e-9);
  const current = select.options[0]!;
  if (step !== undefined) {
    select.value = String(step);
  } else {
    current.textContent = zoomLabel(zoom);
    select.value = "current";
  }
}

/** Preview mode's list of the mockups by name (C9), the active one current. */
export function drawPreviewList(list: HTMLElement, session: DesignSession): void {
  list.replaceChildren();
  for (const m of session.document.mockups) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.mockup = m.name;
    b.textContent = m.name;
    if (m.name === session.active) b.setAttribute("aria-current", "true");
    list.append(b);
  }
}

/** Mark the preview list's button for `name` current, and no other. */
export function markPreview(list: HTMLElement, name: string): void {
  for (const b of list.querySelectorAll<HTMLElement>("button")) {
    if (b.dataset.mockup === name) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  }
}

/**
 * The appearance toggle (C9): its buttons pressed by `appearance`, which the canvas is given as its
 * `appearance` attribute in Preview mode only.
 */
export function drawAppearance(group: HTMLElement, canvas: HTMLElement, appearance: string | null, preview: boolean): void {
  for (const b of group.querySelectorAll<HTMLElement>("button")) {
    b.setAttribute("aria-pressed", String(b.dataset.appearance === appearance));
  }
  const value = preview ? appearance : null;
  if (value) canvas.setAttribute("appearance", value);
  else canvas.removeAttribute("appearance");
}

/**
 * The toolbar's Help link (R-TOOL-003.C18): with a non-empty `href`, a link (part `help`, text Help) to
 * it as the last item of `toolbar`, made once and kept last; with an empty one, no link.
 */
export function drawHelp(toolbar: HTMLElement, href: string): void {
  let link = toolbar.querySelector<HTMLAnchorElement>(":scope > .mkd-designer__help");
  if (!href) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement("a");
    link.className = "mkd-designer__help";
    link.setAttribute("part", "help");
    link.textContent = "Help";
  }
  link.setAttribute("href", href);
  if (toolbar.lastElementChild !== link) toolbar.append(link);
}
