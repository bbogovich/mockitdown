/**
 * The templates a new mockup starts from (R-TOOL-015): which entries of a patterns index
 * (`shared/patterns/index.json`) a pack is offered, and from which file (R-WEB-004.C14, C33, C34;
 * R-PACK-031.C6), the picker's pack and list with Blank first, and the options a chosen template gives its
 * mockup. The gallery page (`pages/patterns.js`) and the designer's picker share these rules. No DOM and no
 * fetching (A-WEB-4.K1): the caller reads the index and the files.
 */

import { DEVICES } from "../core/options.js";
import type { Platform } from "../core/packs/registry.js";
import { parseTree } from "../core/syntax/tree.js";
import { mockupPack, type DesignDocument } from "./document.js";
import { NEW_MOCKUP_CODE } from "./frames.js";
import { packOf } from "./inspect-edits.js";
import { choosePack, mockupPlatform, platformFor, screenDevice, type PlatformContext } from "./platforms.js";

/** An entry of a patterns index; keys not named here are kept. */
export interface TemplateEntry {
  id: string;
  title?: string;
  /** The `.mockitdown` source, relative to the index. */
  file: string;
  /** The packs the entry is for; without it the entry is shared by every pack. */
  packs?: string[];
  /** The packs a shared entry is not shown for. */
  omit?: string[];
  /** Pack id → the file shown for that pack instead of `file`. */
  variants?: Record<string, string>;
  [key: string]: unknown;
}

/** A template as the picker offers it: its code, or the file to read it from, and the render options it needs. */
export interface DesignTemplate {
  id: string;
  title: string;
  code?: string;
  file?: string;
  options?: Record<string, unknown>;
}

/** The first template of every list (C3): an empty stack. */
export const BLANK_TEMPLATE: DesignTemplate = { id: "blank", title: "Blank", code: NEW_MOCKUP_CODE, options: {} };

/** The keys of an entry that are render options of its mockup (R-WEB-004.C14). */
const OPTION_KEYS = ["device", "chrome", "menubar", "app", "windowed"] as const;

/** Whether `entry` is shown for `pack`: named by its `packs` (or it has none), and not omitted. */
export function templateShown(entry: TemplateEntry, pack: string): boolean {
  if (Array.isArray(entry.omit) && entry.omit.includes(pack)) return false;
  return !Array.isArray(entry.packs) || entry.packs.includes(pack);
}

/** The file `entry` is shown from in `pack`: its variant for that pack, else its own file. */
export function templateSource(entry: TemplateEntry, pack: string): string {
  const variant = entry.variants && typeof entry.variants === "object" ? entry.variants[pack] : undefined;
  return typeof variant === "string" ? variant : entry.file;
}

/**
 * The entries shown for `pack` (C1), each a copy whose `file` is the one shown ({@link templateSource}):
 * those naming the pack in `packs` first, then the shared ones, each group in index order.
 */
export function templatesFor<T extends TemplateEntry>(entries: readonly T[], pack: string): T[] {
  const shown = entries.filter((e) => templateShown(e, pack)).map((e) => ({ ...e, file: templateSource(e, pack) }));
  return [...shown.filter((e) => Array.isArray(e.packs)), ...shown.filter((e) => !Array.isArray(e.packs))];
}

/** What {@link examplesOn} reads of a pack's reference data (R-PACK-013): its default device and the sizes of its device forms. */
export interface ExampleReference {
  id: string;
  device?: string;
  devices?: readonly { name: string; size: readonly number[] }[];
}

/**
 * The device an example naming `device` is drawn with on a platform (R-PACK-047.C7): that device where the
 * platform has it; else, where it is wider than the platform's default form, the platform's widest form;
 * else undefined, which draws the platform's default one. The widths are the pack's.
 */
function exampleDevice(device: unknown, reference: ExampleReference, platform: { devices: readonly string[] }): string | undefined {
  const [first] = platform.devices;
  if (typeof device !== "string" || first === undefined) return undefined;
  if (platform.devices.includes(device)) return device;
  const width = (name: string): number => reference.devices?.find((d) => d.name === name)?.size[0] ?? 0;
  if (width(device) <= width(first)) return undefined;
  const widest = platform.devices.reduce((a, b) => (width(b) > width(a) ? b : a));
  return widest === first ? undefined : widest;
}

/**
 * The examples shown for the pack (its own first, then the shared ones): on a platform, its own of that
 * platform's device forms, and the shared ones unless the platform does not offer them (R-PACK-048.C6),
 * each with the `device` it is drawn with there ({@link exampleDevice}) and without one on the default.
 */
export function examplesOn<T extends TemplateEntry>(
  patterns: readonly T[], reference: ExampleReference, platform: { devices: readonly string[]; shared_examples?: boolean } | null,
): T[] {
  const all = templatesFor(patterns, reference.id);
  if (!platform) return all;
  const shown = all.filter((p) => (Array.isArray(p.packs)
    ? platform.devices.includes(String(p.device ?? reference.device))
    : platform.shared_examples !== false));
  return shown.map((p) => {
    const { device, ...entry } = p;
    const on = exampleDevice(device, reference, platform);
    return (on === device ? p : on === undefined ? entry : { ...p, device: on }) as T;
  });
}

/**
 * The entries of a patterns index's text, those without an `id`, a `title` and a `file` left out; an
 * `Error` whose message says why when the text is not an index (C2).
 */
export function readTemplateIndex(text: string): TemplateEntry[] {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Error("it is not JSON");
  }
  const patterns = (value as { patterns?: unknown } | null)?.patterns;
  if (!Array.isArray(patterns)) throw new Error('it has no "patterns" list');
  return patterns.filter((e): e is TemplateEntry => !!e && typeof e === "object"
    && ["id", "title", "file"].every((key) => typeof (e as Record<string, unknown>)[key] === "string"));
}

/** The document's default pack, `base` without one. */
function defaultPack(document: DesignDocument): string {
  const pack = document.defaults?.pack;
  return typeof pack === "string" ? pack : "base";
}

/** The pack the templates are offered in (C3): the active mockup's, else the document's default, else `base`. */
export function templatePack(document: DesignDocument, active: string | null): string {
  return (active === null ? null : mockupPack(document, active)) ?? defaultPack(document);
}

/** The platform new mockups join (R-TOOL-015.C6): the active mockup's; null without one, and for a pack without platforms. */
export function templatePlatform(session: PlatformContext, active: string | null): Platform | null {
  return active === null ? null : mockupPlatform(session, active);
}

/**
 * The picker's list for an index's entries in `pack` (C3): Blank, then what {@link templatesFor} gives. On
 * the `platform` new mockups join, a shared entry names the device it is drawn with there, as in the gallery
 * ({@link exampleDevice}), and none for the platform's default one (C6); the pack's own entries keep theirs.
 */
export function pickerTemplates(entries: readonly TemplateEntry[], pack: string, platform: Platform | null = null): DesignTemplate[] {
  const of = platform && packOf(pack);
  const reference = of?.platforms.includes(platform!)
    ? { id: pack, devices: of.forms().map((name) => ({ name, size: of.sizes.get(name) ?? DEVICES.get(name)! })) } : null;
  return [BLANK_TEMPLATE, ...templatesFor(entries, pack).map((e) => {
    const device = reference && !Array.isArray(e.packs) ? exampleDevice(e.device, reference, platform!) : e.device;
    const shown: TemplateEntry = { ...e, device };
    return {
      id: e.id, title: e.title ?? e.id, file: e.file,
      options: Object.fromEntries(OPTION_KEYS.filter((key) => shown[key] !== undefined).map((key) => [key, shown[key]])),
    };
  })];
}

/**
 * The options of a mockup made from `template` (C6): the template's own and, when `pack` is not the
 * document's default pack, `pack` (a pack the template names itself wins); undefined for none. A template
 * of `platform`'s pack that names no device, in its options or in `code`, also gets the platform's default
 * device where the mockup would otherwise be on another platform; one naming a device that `platform` shares
 * with the platform it would be on gets `platform`.
 */
export function newMockupOptions(
  document: DesignDocument, pack: string, template: DesignTemplate, platform: Platform | null = null, code: string = template.code ?? "",
): Record<string, unknown> | undefined {
  const options: Record<string, unknown> = { ...(pack === defaultPack(document) ? {} : { pack }), ...(template.options ?? {}) };
  const to = platform && options.platform === undefined ? packOf(String(options.pack ?? pack)) : null;
  if (platform && to?.platforms.includes(platform)) {
    const defaults = document.defaults ?? {};
    const other = platformFor(to, { ...defaults, ...options }) !== platform;
    if (options.device !== undefined) {
      if (other && platform.devices.includes(String(options.device))) options.platform = platform.id;
    } else if (other && screenDevice(parseTree(code).tree?.module) === null) {
      const chosen = choosePack(options, defaults, { pack: to, platform });
      for (const key of ["device", "platform"]) if (chosen[key] !== undefined) options[key] = chosen[key];
    }
  }
  return Object.keys(options).length ? options : undefined;
}

/**
 * The index of the title that typed characters find (C5), searching from `from` and wrapping: the first
 * that starts with them, else the first with a word that does; -1 for none. Case is ignored.
 */
export function findTemplate(titles: readonly string[], typed: string, from: number): number {
  const text = typed.toLowerCase();
  const order = titles.map((_, k) => (from + k) % titles.length);
  const lower = titles.map((t) => t.toLowerCase());
  const starts = order.find((k) => lower[k]!.startsWith(text));
  if (starts !== undefined) return starts;
  const word = (title: string): boolean => {
    for (let at = title.indexOf(text); at >= 0; at = title.indexOf(text, at + 1)) {
      if (at === 0 || !/[\p{L}\p{N}]/u.test(title[at - 1]!)) return true;
    }
    return false;
  };
  return order.find((k) => word(lower[k]!)) ?? -1;
}
