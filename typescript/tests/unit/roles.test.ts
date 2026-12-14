// IT-56 · R-PACK-016 TC-1 (C1 to C4, C9), TC-2 (C5 to C8, C16) and TC-3 (C5, C9, C14, C17): the role rule table shared/language/roles.json,
// loaded with the shared assets, and canContain / allowedChildren. python/tests/test_roles.py checks the
// same table against the Python renderer. Expected answers and reasons are written by hand from the
// rules of SRC-12#s6.3 (R-PACK-016.C4) and the reason sentence of C6.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { PKG, REPO, setup } from "./helpers.js";

const core = setup();
const CATEGORIES = ["frame", "bar", "layout", "collection", "content", "overlay", "annotation"];
const ATTACH: Record<string, string> = {
  frame: "child", bar: "child", layout: "child", collection: "child", content: "child", overlay: "presentation", annotation: "modifier",
};

interface Rule { title: string; category: string; accepts: string[]; attach: string }
const table = JSON.parse(readFileSync(join(REPO, "shared/language/roles.json"), "utf8")) as { root: { accepts: string[] }; roles: Record<string, Rule> };

function expand(accepts: readonly string[]): Set<string> {
  const out = new Set<string>();
  for (const e of accepts) {
    if (e.startsWith("@")) for (const [r, rule] of Object.entries(table.roles)) { if (rule.category === e.slice(1)) out.add(r); }
    else out.add(e);
  }
  return out;
}

test("TC-1: every render role of the TypeScript renderer has exactly one rule (C1, C9)", () => {
  assert.deepEqual([...core.RENDER_ROLES].sort(), Object.keys(table.roles).sort());
  assert.deepEqual(Object.keys(table).sort(), ["params", "roles", "root"]); // params: R-PACK-017.C1, R-EVAL-004.C8
  assert.equal(core.rolesLoaded(), true);
  for (const role of core.RENDER_ROLES) assert.ok(core.roleRule(role), role);
});

test("TC-1: rules name known roles, categories and attach modes (C1, C2, C3, C9)", () => {
  for (const [role, rule] of [["(root)", table.root] as const, ...Object.entries(table.roles)]) {
    if (role !== "(root)") {
      const r = rule as Rule;
      assert.deepEqual(Object.keys(r).sort(), ["accepts", "attach", "category", "params", "title"], role);
      assert.ok(CATEGORIES.includes(r.category), `${role}: category ${r.category}`);
      assert.equal(r.attach, ATTACH[r.category], `${role}: attach`);
    }
    assert.equal(new Set(rule.accepts).size, rule.accepts.length, `${role}: duplicates`);
    for (const e of rule.accepts) {
      if (e.startsWith("@")) assert.ok(CATEGORIES.includes(e.slice(1)), `${role}: ${e}`);
      else assert.ok(e in table.roles, `${role}: ${e}`);
    }
  }
});

test("TC-1: the examples of SRC-12#s6.3 hold (C4)", () => {
  for (const frame of ["NavigationStack", "NavigationSplitView", "TabView"]) {
    assert.deepEqual(core.canContain("base", null, frame), { ok: true }, `${frame} at the root`);
    for (const parent of ["VStack", "HStack", "Card", "List"]) assert.equal(core.canContain("base", parent, frame).ok, false, `${frame} in ${parent}`);
  }
  assert.deepEqual(core.canContain("base", "NavigationSplitView", "NavigationStack"), { ok: true });
  assert.deepEqual(core.canContain("base", "Tab", "NavigationStack"), { ok: true });
  assert.deepEqual(core.canContain("base", "Grid", "GridRow"), { ok: true });
  assert.deepEqual(core.canContain("base", "Grid", "Text"), { ok: false, reason: "A content element cannot be placed inside a grid" });
  assert.deepEqual(core.canContain("base", "Grid", "VStack"), { ok: false, reason: "A vertical stack cannot be placed inside a grid" });
  for (const c of ["ToolbarItem", "Button", "Picker", "SearchField"]) assert.deepEqual(core.canContain("base", "Toolbar", c), { ok: true }, c);
  assert.deepEqual(core.canContain("base", "Toolbar", "Text"), { ok: false, reason: "A text cannot be placed inside a toolbar" });
  assert.deepEqual(core.canContain("base", "NavigationStack", "AppBar"), { ok: true });
  assert.deepEqual(core.canContain("base", "Card", "AppBar"), { ok: false, reason: "A bar cannot be placed inside a card" });
  assert.deepEqual(core.canContain("base", "List", "Row"), { ok: true });
  assert.deepEqual(core.canContain("base", "List", "Text"), { ok: false, reason: "A content element cannot be placed inside a list" });
  assert.deepEqual(core.canContain("base", "Board", "BoardColumn"), { ok: true });
  assert.deepEqual(core.canContain("base", "BoardColumn", "KanbanCard"), { ok: true });
  assert.deepEqual(core.canContain("base", "VStack", "TreeItem"), { ok: false, reason: "A tree item cannot be placed inside a vertical stack" });
  assert.deepEqual(core.canContain("base", "Text", "Image"), { ok: false, reason: "A text cannot hold other elements" });
  assert.deepEqual(core.canContain("base", "Button", "Label"), { ok: true });
  assert.deepEqual(core.canContain("base", "VStack", "Sheet"),
    { ok: false, reason: "A dialog is attached through a presentation modifier (.sheet, .alert, .overlay), not placed inside a vertical stack" });
  assert.deepEqual(core.canContain("base", "Card", "Callout"), { ok: false, reason: "A callout is attached as a modifier, not placed inside a card" });
  assert.deepEqual(core.canContain("base", null, "TreeItem"), { ok: false, reason: "A tree item cannot be placed at the root of a mockup" });
});

/** What is wrong with the `rules` of a pack's elements (C5, C9): an unknown key or name, or a role beyond its role's that its `widens` does not list. */
function packRuleProblems(pack: string, elements: Record<string, { role: string; rules?: { accepts: string[]; widens?: string[] } }>): string[] {
  const out: string[] = [];
  for (const [name, { role, rules }] of Object.entries(elements)) {
    if (!rules) continue;
    const keys = Object.keys(rules).sort();
    if (!keys.includes("accepts") || keys.some((k) => k !== "accepts" && k !== "widens")) {
      out.push(`${pack}:${name}'s rules hold ${keys.join(", ")}, not accepts and widens`);
      continue;
    }
    const widens = rules.widens ?? [];
    const unknown = [...rules.accepts, ...widens].filter((e) => !(e.startsWith("@") ? CATEGORIES.includes(e.slice(1)) : e in table.roles));
    if (unknown.length) out.push(`${pack}:${name}'s rules name unknown roles ${unknown.join(", ")}`);
    const own = new Set([...expand(table.roles[role].accepts), ...expand(widens)]);
    for (const r of expand(rules.accepts)) {
      if (r in table.roles && !own.has(r)) out.push(`${pack}:${name} widens ${role} by ${r}, which its widens does not list`);
    }
  }
  return out;
}

test("TC-1: a pack's rules only narrow its role's, but for the roles its widens lists (C5, C9)", () => {
  let narrowed = 0;
  for (const id of readdirSync(join(REPO, "shared/packs"))) {
    const file = join(REPO, "shared/packs", id, "pack.json");
    if (!existsSync(file)) continue;
    const { elements = {} } = JSON.parse(readFileSync(file, "utf8")) as { elements?: Parameters<typeof packRuleProblems>[1] };
    narrowed += Object.values(elements).filter((e) => e.rules).length;
    assert.deepEqual(packRuleProblems(id, elements), []);
  }
  assert.ok(narrowed > 0);
});

test("TC-2: the cases of V1 (C5, C6)", () => {
  assert.deepEqual(core.canContain("base", "HStack", "NavigationSplitView"), { ok: false, reason: "A frame cannot be placed inside a horizontal stack" });
  assert.deepEqual(core.canContain("vuetify", "VCard", "VBtn"), { ok: true });
  assert.deepEqual(core.canContain("vuetify", "VCard", "VBtn"), core.canContain("base", "Card", "Button"));
  assert.deepEqual(core.canContain("sapui5", "VStack", "Text"), { ok: true }, "elements without rules follow their role");
  // a pack given as a Pack object
  assert.deepEqual(core.canContain(core.registry.get("base"), "HStack", "Text"), { ok: true });
});

test("TC-3: the sapui5 object page holds its sections, its header and its anchor bar (C5, C14, C17)", () => {
  for (const name of ["ObjectPageSection", "ObjectPageHeader", "ObjectPageDynamicHeaderTitle", "AnchorBar"]) {
    assert.deepEqual(core.canContain("sapui5", "ObjectPageLayout", name), { ok: true }, name);
  }
  assert.deepEqual(core.canContain("sapui5", "ObjectPageLayout", "Text"),
    { ok: false, reason: "A text cannot be placed inside ObjectPageLayout, which its pack limits to section, card and tab view" });
  assert.deepEqual(core.canContain("sapui5", "ObjectPageLayout", "Button"),
    { ok: false, reason: "A button cannot be placed inside ObjectPageLayout, which its pack limits to section, card and tab view" });
  assert.deepEqual(core.allowedChildren("sapui5", "ObjectPageLayout").allowed, [
    "TabView", "Tabs", "Card", "GroupBox", "Section", // the neutral elements the pack inherits
    "ObjectHeader", "DynamicPageTitle", "ObjectPageHeader", "ObjectPageDynamicHeaderTitle", "AnchorBar", "ObjectPageSection",
    "ObjectPageSubSection", "IconTabBar", "TabContainer", "Wizard", "GenericTile", "TileContent", "FormContainer",
  ]);
  assert.deepEqual(core.registry.get("sapui5").element("ObjectPageLayout")!.rules, { accepts: ["section", "card", "tabs"], widens: ["tabs"] });
  // Only the object page is widened: another vertical stack of the pack still refuses the tab view.
  assert.deepEqual(core.canContain("sapui5", "VStack", "AnchorBar"), { ok: false, reason: "A frame cannot be placed inside a vertical stack" });
});

test("TC-3: a pack widening its role must list it in widens (C5, C9)", () => {
  const problems = (rules: { accepts: string[]; widens?: string[] }) => packRuleProblems("fixture", { Page: { role: "vstack", rules } });
  assert.deepEqual(problems({ accepts: ["section", "tabs"], widens: ["tabs"] }), []);
  assert.deepEqual(problems({ accepts: ["section", "tabs"] }), ["fixture:Page widens vstack by tabs, which its widens does not list"]);
  assert.deepEqual(problems({ accepts: ["section", "tabs"], widens: ["split"] }), ["fixture:Page widens vstack by tabs, which its widens does not list"]);
  assert.deepEqual(problems({ accepts: ["section"], widens: ["nosuch"] }), ["fixture:Page's rules name unknown roles nosuch"]);
});

test("TC-3: an element's own rules decide whether it holds anything (C5, C14)", () => {
  const id = core.registerPack(JSON.stringify({
    id: "roles-fixture", elements: {
      Leaf: { role: "vstack", rules: { accepts: [] } },
      Chip: { role: "text", rules: { accepts: ["icon"], widens: ["icon"] } },
      Pair: { role: "vstack", rules: { accepts: ["text", "icon"] } },
    },
  }), "");
  assert.deepEqual(core.canContain(id, "Leaf", "Text"), { ok: false, reason: "A vertical stack cannot hold other elements" });
  assert.equal(core.holdsChildren(id, "Leaf"), false);
  assert.deepEqual(core.canContain(id, "Chip", "Icon"), { ok: true });
  assert.equal(core.holdsChildren(id, "Chip"), true);
  assert.deepEqual(core.canContain(id, "Chip", "Button"), { ok: false, reason: "A button cannot be placed inside Chip, which its pack limits to icon" });
  assert.deepEqual(core.canContain(id, "Pair", "Button"), { ok: false, reason: "A button cannot be placed inside Pair, which its pack limits to text and icon" });
});

test("TC-2: allowedChildren lists the allowed elements and groups the others by reason (C7)", () => {
  const { allowed, refused } = core.allowedChildren("base", "HStack");
  assert.ok(allowed.includes("Toggle") && allowed.includes("VStack") && allowed.includes("AppBar"));
  assert.ok(!allowed.includes("TabView"));
  const frame = refused.find((g) => g.reason === "A frame cannot be placed inside a horizontal stack");
  assert.ok(frame && frame.elements.includes("TabView") && frame.elements.includes("NavigationStack"));
  const names = [...core.registry.get("base").elements.keys()];
  assert.equal(allowed.length + refused.reduce((n, g) => n + g.elements.length, 0), names.length, "every element once");
  assert.equal(new Set(refused.map((g) => g.reason)).size, refused.length, "one group per reason");
  assert.deepEqual(core.allowedChildren("base", "Text"), { allowed: [], refused: [{ reason: "A text cannot hold other elements", elements: names }] });
});

test("TC-2: unknown roles (C8)", () => {
  // A name the pack does not define is a view of role unknown (R-PACK-004.C4).
  const all = [...core.registry.get("base").elements.keys()];
  assert.deepEqual(core.allowedChildren("base", "NoSuchElement"), { allowed: all, refused: [] });
  assert.deepEqual(core.canContain("base", "NoSuchElement", "Sheet"), { ok: true });
  for (const parent of [null, "VStack", "List", "Grid", "Toolbar", "Button"]) {
    assert.deepEqual(core.canContain("base", parent, "MyStruct"), { ok: true }, String(parent));
  }
  assert.deepEqual(core.canContain("base", "Text", "MyStruct"), { ok: false, reason: "A text cannot hold other elements" });
});

test("TC-2: the package copy beside vocabulary.json (R-REPO-002.C8), and an unknown pack refused (C6)", () => {
  assert.equal(readFileSync(join(PKG, "dist/shared/roles.json"), "utf8"), readFileSync(join(REPO, "shared/language/roles.json"), "utf8"));
  const manifest = JSON.parse(readFileSync(join(PKG, "dist/shared/manifest.json"), "utf8")) as { files: string[] };
  assert.ok(manifest.files.includes("roles.json"));
  assert.throws(() => core.canContain("nosuchpack", "VStack", "Text"), /unknown pack/);
});

test("TC-2: holdsChildren — whether an element holds any child, the pack's narrowing and unknown names included (C16)", () => {
  // Expected answers written by hand from SRC-12#s6.3: stacks and lists hold children, text is a leaf,
  // a name the pack does not define (a struct) holds children as C8 accepts it everywhere.
  assert.equal(core.holdsChildren("base", "VStack"), true);
  assert.equal(core.holdsChildren("base", "HStack"), true);
  assert.equal(core.holdsChildren("base", "List"), true);
  assert.equal(core.holdsChildren("base", "Text"), false);
  assert.equal(core.holdsChildren("base", "Divider"), false);
  assert.equal(core.holdsChildren("base", "ProfileCard"), true);
  assert.equal(core.holdsChildren("sapui5", "ObjectPageLayout"), true, "narrowed to sections, still a container");
});
