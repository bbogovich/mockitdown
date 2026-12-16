// R-REPO-001.C5, R-REPO-003.C4, R-WEB-005.C5, R-WEB-007.C8 (#219): what the repository says about itself outside
// its documents. The workflows use action versions that run on a Node version GitHub still supports, and the
// READMEs name the elements the package defines.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { PKG, REPO } from "./helpers.js";

const WORKFLOWS = join(REPO, ".github", "workflows");

/** The first major version of each action that runs on Node 24, itself or (composite) through the actions it uses. */
const NODE_24: Record<string, number> = {
  "actions/checkout": 5, "actions/setup-node": 5, "actions/setup-python": 6, "actions/upload-artifact": 6,
  "actions/download-artifact": 7, "actions/upload-pages-artifact": 5, "actions/deploy-pages": 5,
};

test("no workflow uses an action version that runs on Node 20", () => {
  let seen = 0;
  for (const file of readdirSync(WORKFLOWS).filter((f) => f.endsWith(".yml"))) {
    for (const [, action, version] of readFileSync(join(WORKFLOWS, file), "utf8").matchAll(/uses:\s*(actions\/[\w-]+)@(\S+)/g)) {
      seen++;
      const least = NODE_24[action];
      assert.ok(least, `${file}: ${action} is not in this test's table; add its first version on Node 24`);
      const major = /^v(\d+)/.exec(version);
      assert.ok(major && Number(major[1]) >= least, `${file}: ${action}@${version}, at least v${least}`);
    }
  }
  assert.ok(seen > 0, "the workflows use actions");
});

test("the READMEs describe the web components as built, and typescript/README.md names each element", async () => {
  const root = readFileSync(join(REPO, "README.md"), "utf8");
  const own = readFileSync(join(PKG, "README.md"), "utf8");
  for (const [name, text] of [["README.md", root], ["typescript/README.md", own]]) {
    assert.doesNotMatch(text, /in progress|later edit|web components\s+follow|will (do this|define)/i, name);
  }
  const { ELEMENT_TAGS } = (await import(new URL("../../dist/elements/define.js", import.meta.url).href)) as { ELEMENT_TAGS: readonly string[] };
  assert.ok(ELEMENT_TAGS.length >= 10, "the elements of the package");
  for (const tag of ELEMENT_TAGS) assert.ok(own.includes(`<${tag}>`), `typescript/README.md names <${tag}>`);
});
