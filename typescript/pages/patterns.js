// Which examples of shared/patterns/index.json a pack shows, and from which file (R-WEB-004.C14, C33,
// C34; R-PACK-031.C6), for the gallery (packs.js) and the tests. The rule itself is the package's, in
// `mockitdown/design` (src/design/templates.ts), which the designer's template picker uses too
// (R-TOOL-015.C1).
//
// An entry without `packs` is a shared example, shown for every pack; one with `packs` only for those
// packs, and before the shared ones. An entry whose `omit` names the pack is not shown for it, and one
// whose `variants` names the pack is shown from that variant file instead of its own `file` (ADR-25.D2).
export { templateSource as patternFile, templateShown as patternShown, templatesFor as patternsFor } from "../dist/design.js";
