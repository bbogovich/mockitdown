// What the gallery (packs.js) shows of a pack presented once per platform (R-PACK-047.C7, C8): the entries
// of shared/reference/index.json and, for one platform, the elements of shared/reference/<pack>.json and the
// examples of shared/patterns/index.json. Pure functions, no DOM (tests/unit/gallery-platforms.test.ts).
// A platform here is an item of the reference file's `platforms`, or null for a pack without any.
import { patternsFor } from "./patterns.js";

/** The entries of a group, `{pack}` or `{pack, platform, name}`, in display order. */
export const entriesOf = (group) => group.entries ?? group.packs.map((pack) => ({ pack }));

/**
 * The entry a pack id and a platform id open, `{pack, platform}`: the pack's default platform when the
 * platform is missing or not one of the pack's, and `platform: null` for a pack without platforms or a
 * hidden one. Null when no such pack is in `index`.
 */
export function entryFor(index, pack, platform = null) {
  const entries = index.groups.flatMap((g) => entriesOf(g)).filter((e) => e.pack === pack);
  if (!entries.length) return (index.hidden ?? []).includes(pack) ? { pack, platform: null } : null;
  if (entries.some((e) => e.platform && e.platform === platform)) return { pack, platform };
  // `packs` names the pack once, in its default platform's group.
  const home = index.groups.find((g) => g.packs.includes(pack));
  const first = (home ? entriesOf(home) : entries).find((e) => e.pack === pack);
  return { pack, platform: first?.platform ?? null };
}

/** The item of the reference's `platforms` named `id`, or null. */
export const platformOf = (reference, id) => reference.platforms?.find((p) => p.id === id) ?? null;

/** Element `e` as `platform` has it: its samples there, and only the variants available there. */
function elementOn(e, platform) {
  const variants = e.variants.filter((v) => e.variant_platforms?.[v]?.includes(platform.id) ?? true);
  return { ...e, ...e.platform_samples?.[platform.id], variants };
}

/**
 * The elements shown, in page order and in three groups (the Reference page's, C6): `only`, those of no
 * other platform, then the pack's `own`, then the inherited `core` ones. Without a platform `only` is empty.
 */
export function elementsOn(reference, platform) {
  const split = (elements) => [elements.filter((e) => e.own), elements.filter((e) => !e.own)];
  if (!platform) {
    const [own, core] = split(reference.elements);
    return { only: [], own, core };
  }
  const here = reference.elements.filter((e) => e.platforms?.includes(platform.id) ?? true).map((e) => elementOn(e, platform));
  const single = (e) => e.platforms?.length === 1 || reference.platforms.length === 1;
  const [own, core] = split(here.filter((e) => !single(e)));
  return { only: split(here.filter(single)).flat(), own, core };
}

/**
 * The examples shown for the pack (patterns.js: its own first, then the shared ones): on a platform, its own
 * of that platform's device forms, and the shared ones unless the platform does not offer them (R-PACK-048.C6).
 */
export function examplesOn(patterns, reference, platform) {
  const all = patternsFor(patterns, reference.id);
  if (!platform) return all;
  return all.filter((p) => (Array.isArray(p.packs)
    ? platform.devices.includes(p.device ?? reference.device)
    : platform.shared_examples !== false));
}
