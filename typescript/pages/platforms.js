// What the gallery (packs.js) shows of a pack presented once per platform (R-PACK-047.C7, C8): the entries
// of shared/reference/index.json and, for one platform, the elements of shared/reference/<pack>.json and the
// examples of shared/patterns/index.json. The rules are the package's, in `mockitdown/design`
// (src/design/platforms.ts, templates.ts), which the designer uses too (R-PACK-047.C9).
// A platform here is an item of the reference file's `platforms`, or null for a pack without any.
export { elementsOn, entriesOf, entryFor, examplesOn, platformOf } from "../dist/design.js";
