#!/usr/bin/env node
// Assembles the published pack gallery (R-WEB-004.C27-C29) and the published designer demo
// (R-WEB-008.C9): the development server's URL layout (R-WEB-003.C5) as static files, so that every
// test page works unchanged.
//
//   node scripts/assemble-gallery.mjs <out>               e.g. public/gallery (run after `npm run build`)
//   node scripts/assemble-gallery.mjs --designer <out>    e.g. public/designer
//
//   <out>/index.html   a meta refresh and a link to pages/index.html, the gallery home page (C29, R-WEB-006),
//                      or, with --designer, to pages/designer-demo.html (R-WEB-008.C9)
//   <out>/pages/       typescript/pages/
//   <out>/dist/        typescript/dist/ (the built package, dist/shared/ included)
//   <out>/shared/      the reference/ and patterns/ folders of the repository's shared/
//
// assembleGallery(out) and assembleDesigner(out) are exported for the unit tests.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SHARED = resolve(PKG, "..", "shared");

/** The redirect page of `/gallery/` to the home page (C29). */
export const INDEX_HTML = '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n'
  + '  <title>mockitdown gallery</title>\n'
  + '  <meta http-equiv="refresh" content="0; url=pages/index.html">\n'
  + '  <link rel="canonical" href="pages/index.html">\n</head>\n<body>\n'
  + '  <p><a href="pages/index.html">mockitdown gallery</a></p>\n</body>\n</html>\n';

/** The redirect page of `/designer/` to the designer demo (R-WEB-008.C9). */
export const DESIGNER_INDEX_HTML = '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n'
  + '  <title>mockitdown designer</title>\n'
  + '  <meta http-equiv="refresh" content="0; url=pages/designer-demo.html">\n'
  + '  <link rel="canonical" href="pages/designer-demo.html">\n</head>\n<body>\n'
  + '  <p><a href="pages/designer-demo.html">mockitdown designer</a></p>\n</body>\n</html>\n';

/** Copy the gallery into `out` (replacing what is there); the list of top-level entries written. */
export function assembleGallery(out) {
  return assemble(out, INDEX_HTML);
}

/** Copy the designer demo into `out` (replacing what is there), the same layout as the gallery. */
export function assembleDesigner(out) {
  return assemble(out, DESIGNER_INDEX_HTML);
}

/** The development server's layout in `out`, with `index` as its index.html. */
function assemble(out, index) {
  const target = resolve(out);
  if (!existsSync(join(PKG, "dist", "mockitdown.js"))) {
    throw new Error("dist/mockitdown.js is missing: run `npm run build` first");
  }
  rmSync(target, { recursive: true, force: true });
  mkdirSync(join(target, "shared"), { recursive: true });
  cpSync(join(PKG, "pages"), join(target, "pages"), { recursive: true });
  cpSync(join(PKG, "dist"), join(target, "dist"), { recursive: true });
  for (const sub of ["reference", "patterns"]) {
    cpSync(join(SHARED, sub), join(target, "shared", sub), { recursive: true });
  }
  writeFileSync(join(target, "index.html"), index);
  return ["index.html", "pages", "dist", "shared"];
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const designer = process.argv[2] === "--designer";
  const out = process.argv[designer ? 3 : 2];
  if (!out) {
    process.stderr.write("usage: node scripts/assemble-gallery.mjs [--designer] <out>\n");
    process.exit(2);
  }
  try {
    (designer ? assembleDesigner : assembleGallery)(out);
    process.stdout.write(`${designer ? "designer" : "gallery"} assembled in ${resolve(out)}\n`);
  } catch (e) {
    process.stderr.write(`${e.message}\n`);
    process.exit(1);
  }
}
