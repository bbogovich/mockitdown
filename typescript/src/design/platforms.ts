/**
 * The platforms of a pack as the design tools and the pack gallery present them (R-PACK-047.C5 to C9): the entries a pack is offered as, in their groups, the platform a mockup is on, what
 * choosing a pack or a platform changes in a mockup's options, and the elements a platform has. Availability only decides what is offered (R-PACK-047.C3): nothing here changes how an element
 * renders. No DOM and no fetching (A-WEB-4.K1): the caller reads `shared/reference/`.
 *
 * A platform of a pack is chosen by `<pack>/<platform>` (`swiftui/macos`), a pack without platforms by its
 * id. A mockup carries the pack and the platform's default device, and `platform` only where the device
 * alone would mean another platform of the pack (R-PACK-047.C11).
 */

import type * as A from "../core/syntax/ast.js";
import type { SyntaxTree } from "../core/syntax/tree.js";
import { registry, type Pack, type Platform } from "../core/packs/registry.js";
import { mockupOptions, type DesignDocument } from "./document.js";
import { packOf } from "./inspect-edits.js";
import { stringOf } from "./inspect-values.js";

// --- the index ------------------------------------------------------------------------------------

/** One entry of a pack index's group: a pack, or one platform of it, with the name it is listed under (a pack's only where it has a label of its own). */
export interface PackEntry {
  pack: string;
  platform?: string | null;
  name?: string;
}

/** A pack index (`shared/reference/index.json`, R-PACK-013): the packs in their display groups. */
export interface PackIndex {
  groups: { title: string; packs: string[]; entries?: PackEntry[] }[];
  /** The hidden packs, listed in no group. */
  hidden?: string[];
}

/** The entries of a group, `{pack}` or `{pack, platform, name}`, in display order. */
export const entriesOf = (group: PackIndex["groups"][number]): PackEntry[] => group.entries ?? group.packs.map((pack) => ({ pack }));

/**
 * The entry a pack id and a platform id open, `{pack, platform}`: the pack's default platform when the
 * platform is missing or not one of the pack's, and `platform: null` for a pack without platforms or a
 * hidden one. Null when no such pack is in `index`.
 */
export function entryFor(index: PackIndex, pack: string, platform: string | null = null): { pack: string; platform: string | null } | null {
  const entries = index.groups.flatMap((g) => entriesOf(g)).filter((e) => e.pack === pack);
  if (!entries.length) return (index.hidden ?? []).includes(pack) ? { pack, platform: null } : null;
  if (entries.some((e) => e.platform && e.platform === platform)) return { pack, platform };
  // `packs` names the pack once, in its default platform's group.
  const home = index.groups.find((g) => g.packs.includes(pack));
  const first = (home ? entriesOf(home) : entries).find((e) => e.pack === pack);
  return { pack, platform: first?.platform ?? null };
}

// --- the elements of a platform ------------------------------------------------------

/** What a platform's elements are read from: an element of a pack's reference data (R-PACK-013). */
export interface PlatformElement {
  own: boolean;
  variants?: readonly string[];
  /** The platforms it is available on; without it, all of them. */
  platforms?: readonly string[];
  variant_platforms?: Readonly<Record<string, readonly string[]>>;
  /** What the element shows on a platform instead: its sample and its variants' samples. */
  platform_samples?: Readonly<Record<string, object>>;
}

/** The item of the reference's `platforms` named `id`, or null. */
export const platformOf = <P extends { id: string }>(reference: { platforms?: readonly P[] }, id: string | null | undefined): P | null =>
  reference.platforms?.find((p) => p.id === id) ?? null;

/** Element `e` as `platform` has it: its samples there, and only the variants available there. */
function elementOn<T extends PlatformElement>(e: T, platform: { id: string }): T {
  const on = { ...e, ...e.platform_samples?.[platform.id] };
  return e.variants ? { ...on, variants: e.variants.filter((v) => e.variant_platforms?.[v]?.includes(platform.id) ?? true) } : on;
}

/**
 * The elements shown, in page order and in three groups (the Reference page's, R-PACK-047.C6): `only`, those
 * of no other platform, then the pack's `own`, then the inherited `core` ones. Without a platform `only` is
 * empty.
 */
export function elementsOn<T extends PlatformElement>(
  reference: { elements: readonly T[]; platforms?: readonly { id: string }[] }, platform: { id: string } | null,
): { only: T[]; own: T[]; core: T[] } {
  const split = (elements: readonly T[]): [T[], T[]] => [elements.filter((e) => e.own), elements.filter((e) => !e.own)];
  if (!platform) {
    const [own, core] = split(reference.elements);
    return { only: [], own, core };
  }
  const here = reference.elements.filter((e) => e.platforms?.includes(platform.id) ?? true).map((e) => elementOn(e, platform));
  const single = (e: T): boolean => e.platforms?.length === 1 || reference.platforms?.length === 1;
  const [own, core] = split(here.filter((e) => !single(e)));
  return { only: split(here.filter(single)).flat(), own, core };
}

// --- the platform of a mockup ---------------------------------------------------------------------

const text = (v: unknown): string | null => (typeof v === "string" && v ? v : null);

/** The device a mockup's code names itself, `@Screen(device: .tablet)`; null without one. */
export function screenDevice(module: A.Module | null | undefined): string | null {
  let device: string | null = null;
  for (const attribute of module?.attributes ?? []) {
    if (attribute.name !== "Screen") continue;
    for (const arg of attribute.args) {
      if (arg.label === "device") device = arg.value.kind === "EnumCase" ? arg.value.name : stringOf(arg.value);
    }
  }
  return device;
}

/**
 * The device a mockup with these render options is drawn at (R-DEV-011.C2, R-PACK-047.C4): the option,
 * `screen` (the code's own), the named platform's default, the default one's, the pack's.
 */
function deviceFor(pack: Pack, options: Readonly<Record<string, unknown>>, screen: string | null): string {
  return text(options.device) ?? screen ?? pack.platform(text(options.platform) ?? "")?.devices[0] ?? text(options.default_device) ?? pack.device;
}

/**
 * The platform of `pack` that a mockup with these render options is on: the named `platform` when it has the
 * mockup's device, else the platform that has it, else the named or the pack's default one (`device="fit"`).
 * `screen` is the device the code names itself. Null for a pack without platforms.
 */
export function platformFor(pack: Pack | null, options: Readonly<Record<string, unknown>>, screen: string | null = null): Platform | null {
  if (!pack?.platforms.length) return null;
  const named = pack.platform(text(options.platform) ?? "");
  const device = deviceFor(pack, options, screen);
  if (named?.devices.includes(device)) return named;
  return pack.platforms.find((p) => p.devices.includes(device)) ?? named ?? pack.platforms[0]!;
}

/** What {@link mockupPlatform} reads of a session. */
export interface PlatformContext {
  readonly document: DesignDocument;
  tree(name: string): SyntaxTree | null;
}

/** The platform a mockup of the session is on ({@link platformFor}); `pack` is the one it renders in, by default its document pack. */
export function mockupPlatform(session: PlatformContext, name: string, pack?: string | null): Platform | null {
  const options = mockupOptions(session.document, name);
  const of = packOf(pack ?? text(options?.pack));
  return options && of?.platforms.length ? platformFor(of, options, screenDevice(session.tree(name)?.module)) : null;
}

/** The device a mockup of the session is drawn at, null when its pack is not registered. */
export function mockupDevice(session: PlatformContext, name: string): string | null {
  const options = mockupOptions(session.document, name);
  const pack = packOf(text(options?.pack));
  return options && pack ? deviceFor(pack, options, screenDevice(session.tree(name)?.module)) : null;
}

// --- choosing -------------------------------------------------------------------------------------

/** One choice of a pack: what it is written as, and what it is called. */
export interface PackChoice {
  /** The pack's id, or `<pack>/<platform>`. */
  readonly value: string;
  readonly label: string;
  readonly pack: string;
  readonly platform: string | null;
}

/** The choices of a pack under one heading; "" for a list without headings. */
export interface PackChoiceGroup {
  readonly title: string;
  readonly choices: readonly PackChoice[];
}

/** The group of packs the index does not name, as a host may register. */
const OTHER_PACKS = "Other packs";

/** How a pack, or a platform of it, is written as a choice. */
export const packChoiceValue = (pack: string, platform: { id: string } | null = null): string => (platform ? `${pack}/${platform.id}` : pack);

const choiceOf = (pack: Pack, platform: Platform | null): PackChoice =>
  ({ value: packChoiceValue(pack.id, platform), label: platform?.name ?? pack.name, pack: pack.id, platform: platform?.id ?? null });

/**
 * The packs a design tool offers (R-PACK-047.C9): one choice per platform of a pack that has platforms, one
 * for every other, in the groups of `index`. A registered pack the index does not name follows in its
 * platform's group, or in a last group "Other packs". Hidden packs are left out (R-PACK-010.C1). Without an
 * index, one group without a title, sorted by label.
 */
export function packChoices(index: PackIndex | null = null): PackChoiceGroup[] {
  const packs = new Map<string, Pack>();
  for (const id of registry.ids()) {
    const pack = packOf(id);
    if (pack && !pack.hidden) packs.set(id, pack);
  }
  const all = [...packs.values()].flatMap((p) => (p.platforms.length ? p.platforms.map((x) => choiceOf(p, x)) : [choiceOf(p, null)]));
  if (!index) return [{ title: "", choices: all.sort((a, b) => a.label.localeCompare(b.label, "en")) }];
  const groups = index.groups.map((g) => ({ title: g.title, choices: [] as PackChoice[] }));
  const placed = new Set<string>();
  const place = (title: string, choice: PackChoice): void => {
    let group = groups.find((g) => g.title === title);
    if (!group) groups.push((group = { title, choices: [] }));
    group.choices.push(choice);
    placed.add(choice.value);
  };
  for (const g of index.groups) {
    for (const entry of entriesOf(g)) {
      const pack = packs.get(entry.pack);
      const platform = entry.platform ? pack?.platform(entry.platform) ?? null : null;
      const value = packChoiceValue(entry.pack, platform);
      // An entry that does not fit the registered pack (a host's own of that id) is left to the rest below.
      // The index's name of a pack is its label there (R-PACK-012.C10), a platform's the platform's own.
      if (pack && !placed.has(value) && !!platform === pack.platforms.length > 0) {
        place(g.title, { ...choiceOf(pack, platform), ...(!platform && entry.name ? { label: entry.name } : {}) });
      }
    }
  }
  for (const choice of all.filter((c) => !placed.has(c.value))) {
    place(choice.platform === null ? OTHER_PACKS : packs.get(choice.pack)!.platform(choice.platform)!.group, choice);
  }
  return groups.filter((g) => g.choices.length);
}

/** The pack and platform a choice names: a registered pack's id (hidden ones too) or `<pack>/<platform>`; null for any other text. */
export function readPackChoice(value: string): { pack: Pack; platform: Platform | null } | null {
  const whole = packOf(value);
  if (whole) return { pack: whole, platform: null };
  const at = value.lastIndexOf("/");
  const pack = at > 0 ? packOf(value.slice(0, at)) : null;
  const platform = pack?.platform(value.slice(at + 1)) ?? null;
  return pack && platform ? { pack, platform } : null;
}

/**
 * A mockup's own options after a pack is chosen (R-PACK-047.C9, C11), the document's `defaults` beneath them.
 * A platform sets `pack` and its default device, and `platform` only where those would mean another platform.
 * A pack without one sets `pack`, and leaves out the `platform` and the device it has no form for, and the
 * device that came with the platform left.
 */
export function choosePack(
  own: Readonly<Record<string, unknown>>, defaults: Readonly<Record<string, unknown>>, chosen: { pack: Pack; platform: Platform | null },
): Record<string, unknown> {
  const { pack, platform } = chosen;
  const next: Record<string, unknown> = { ...own, pack: pack.id };
  if (platform) {
    delete next.platform;
    next.device = platform.devices[0];
    if (platformFor(pack, { ...defaults, ...next }) !== platform) next.platform = platform.id;
    return next;
  }
  if (typeof next.platform === "string" && !pack.platform(next.platform)) delete next.platform;
  const device = text(own.device);
  const before = { ...defaults, ...own };
  const left = pack.id === before.pack ? null : platformFor(packOf(text(before.pack)), before);
  if (device !== null && device !== "fit" && (!pack.forms().includes(device) || device === left?.devices[0])) delete next.device;
  return next;
}
