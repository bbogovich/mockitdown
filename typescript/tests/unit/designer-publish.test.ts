// R-WEB-008 TC-3 steps 1 and 2 (C9): the designer demo published at /designer/ in the development
// server's layout, assembled by scripts/assemble-gallery.mjs as the Pages workflow does, and the workflow
// assembling it into public/designer after `npm run build`.
//
// Expected values written by hand: the files the demo and its help page reach (pages/designer-demo.html,
// designer-help.html, designer-demo.mkdesign, the help screenshots, chrome.css, ../dist/mockitdown.js and
// ../dist/design.js) and an index.html sending /designer/ to pages/designer-demo.html.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { PKG, REPO } from "./helpers.js";

let out: string;
let scratch: string;

before(async () => {
  const mod = (await import(new URL("../../scripts/assemble-gallery.mjs", import.meta.url).href)) as {
    assembleDesigner(out: string): string[];
  };
  scratch = mkdtempSync(join(tmpdir(), "mkd-designer-"));
  out = join(scratch, "designer");
  assert.deepEqual(mod.assembleDesigner(out), ["index.html", "pages", "dist", "shared"]);
});
after(() => rmSync(scratch, { recursive: true, force: true }));

test("TC-3 step 1 (C9): the demo, its help page, its sample and the package in the development server's layout", () => {
  for (const f of ["index.html", "pages/designer-demo.html", "pages/designer-help.html", "pages/designer-demo.mkdesign",
    "pages/chrome.css", "pages/help/designer-parts.png", "pages/help/commands-menu.png", "pages/help/command-prompt.png",
    "pages/help/gallery-drag.png", "dist/mockitdown.js", "dist/design.js", "dist/shared/manifest.json",
    "shared/reference/index.json", "shared/patterns/index.json"]) {
    assert.ok(existsSync(join(out, f)), f);
  }
  assert.deepEqual(readdirSync(join(out, "pages")).sort(), readdirSync(join(PKG, "pages")).sort());
  assert.deepEqual(readdirSync(join(out, "shared")).sort(), ["patterns", "reference"]);
});

test("TC-3 step 1 (C9): /designer/index.html redirects to pages/designer-demo.html by a meta refresh and a link", () => {
  const html = readFileSync(join(out, "index.html"), "utf8");
  assert.match(html, /<meta http-equiv="refresh" content="0; url=pages\/designer-demo\.html">/);
  assert.match(html, /<a href="pages\/designer-demo\.html">/);
  assert.doesNotMatch(html, /pages\/index\.html/);
});

/** The `run:` text of the named step of the build job. */
function stepRun(yml: string, name: string): string {
  const at = yml.indexOf(`- name: ${name}\n`);
  assert.ok(at >= 0, `step ${name}`);
  const rest = yml.slice(at + 1);
  const next = rest.search(/\n {6}- /);
  return next < 0 ? rest : rest.slice(0, next);
}

test("TC-3 step 2 (C9): pages.yml assembles the designer into public/designer after npm run build", () => {
  const yml = readFileSync(join(REPO, ".github", "workflows", "pages.yml"), "utf8");
  const build = yml.indexOf("npm run build");
  const designer = yml.indexOf("node main/typescript/scripts/assemble-gallery.mjs --designer public/designer");
  assert.ok(build > 0, "npm run build");
  assert.ok(designer > build, "the designer assembled after npm run build");
  assert.match(stepRun(yml, "Assemble"), /--designer public\/designer/);
});

test("TC-3 step 3 (C10): the published-site check opens /designer/ and its help page", () => {
  const yml = readFileSync(join(REPO, ".github", "workflows", "pages.yml"), "utf8");
  assert.match(stepRun(yml, "Test the published site"), /playwright\.published\.config\.mjs/);
  const spec = readFileSync(join(PKG, "tests", "browser", "published.spec.mjs"), "utf8");
  assert.match(spec, /designer\//);
  assert.match(spec, /designer-help\.html/);
});
