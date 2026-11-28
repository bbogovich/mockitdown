// Which examples of shared/patterns/index.json a pack shows, and from which file (R-WEB-004.C14, C33,
// C34; R-PACK-031.C6). A pure module: the gallery (packs.js) and the tests use it.
//
// An entry without `packs` is a shared example, shown for every pack; one with `packs` only for those
// packs, and before the shared ones. An entry whose `omit` names the pack is not shown for it, and one
// whose `variants` names the pack is shown from that variant file instead of its own `file` (ADR-25.D2).

/** Whether `entry` is shown for `pack`: named by its `packs` (or it has none), and not omitted (C34). */
export function patternShown(entry, pack) {
  if (Array.isArray(entry.omit) && entry.omit.includes(pack)) return false;
  return !Array.isArray(entry.packs) || entry.packs.includes(pack);
}

/** The file `entry` is shown from in `pack`: its variant for that pack, else its own file (C34). */
export function patternFile(entry, pack) {
  const variants = entry.variants;
  if (variants && typeof variants === "object" && typeof variants[pack] === "string") return variants[pack];
  return entry.file;
}

/**
 * The entries shown for `pack`, each a copy whose `file` is the one shown (patternFile): those naming the
 * pack in `packs` first, then the shared ones, each group in index order (C33, C34).
 */
export function patternsFor(entries, pack) {
  const shown = entries.filter((p) => patternShown(p, pack)).map((p) => ({ ...p, file: patternFile(p, pack) }));
  return [...shown.filter((p) => Array.isArray(p.packs)), ...shown.filter((p) => !Array.isArray(p.packs))];
}
