/**
 * Public entry points (port of `mockitdown.api`): `render`, `check`, `stylesheet` with the semantics
 * of the Python library API (R-WEB-001.C3), and `evaluate` for tools that need the view tree.
 */

import { assetsLoaded } from "./assets.js";
import { dirname } from "./components.js";
import { AssetResolver } from "./asset-resolver.js";
import { Diagnostic, Diagnostics, MockitdownError, MockitdownSyntaxError } from "./diagnostics.js";
import { Evaluator } from "./evaluate.js";
import type { Screen } from "./model.js";
import { renderOptions, type RenderOptions } from "./options.js";
import { registry } from "./packs/registry.js";
import { buildStylesheet } from "./styles.js";
import { Renderer, renderScreen } from "./render/index.js";
import { esc } from "./render/util.js";
import { parse } from "./syntax/parser.js";
import { pyStrip } from "./values.js";

function requireAssets(): void {
  if (!assetsLoaded() && registry.ids().length === 0) {
    throw new MockitdownError("no packs are loaded: call loadAssets() (or mockitdown/node's loadSharedAssets()) first");
  }
}

export interface Evaluation {
  /** The evaluated screen, or null after a syntax error. */
  screen: Screen | null;
  diagnostics: Diagnostics;
  /**
   * The structs the source declares or imports, by name (imported first, in import order, then
   * declared); empty after a syntax error. The gallery's Components group lists them (R-TOOL-004.C5).
   */
  structs: string[];
}

/** Parse and evaluate `source`. The screen is null on a syntax error. */
export function evaluate(source: string, options?: Partial<RenderOptions> | null,
  diagnostics?: Diagnostics): Evaluation {
  requireAssets();
  const opts = renderOptions(options);
  const diags = diagnostics ?? new Diagnostics();
  const srcName = opts.source_path ? opts.source_path : "";
  let module;
  try {
    module = parse(source, srcName);
  } catch (e) {
    if (e instanceof MockitdownSyntaxError) {
      diags.extend([e.diagnostic]);
      return { screen: null, diagnostics: diags, structs: [] };
    }
    throw e;
  }
  const ev = evaluator(opts, diags);
  const screen = ev.evaluate(module);
  return { screen, diagnostics: diags, structs: ev.structNames() };
}

function evaluator(opts: RenderOptions, diags: Diagnostics): Evaluator {
  const baseDir = opts.source_path ? dirname(opts.source_path) : null;
  return new Evaluator(registry, diags, {
    default_pack: opts.default_pack, pack_override: opts.pack,
    imports: { imports: opts.imports, base_dir: baseDir, resolver: opts.import_resolver, libraries: opts.libraries },
    edit: opts.edit,
  });
}

/**
 * The diagnostics of the library block `name` (R-IMP-008.C1, C7): its syntax, its own imports (resolved
 * as the block's, `#name` against `libraries`) and its ignored top-level views, located in the block.
 */
export function checkLibrary(name: string, source: string, options?: Partial<RenderOptions> | null): Diagnostic[] {
  requireAssets();
  const opts = renderOptions(options);
  const diags = new Diagnostics();
  let module;
  try {
    module = parse(source, opts.source_path ? opts.source_path : "");
  } catch (e) {
    if (e instanceof MockitdownSyntaxError) return [e.diagnostic];
    throw e;
  }
  evaluator(opts, diags).loadLibrary(module, name);
  if (module.statements.length) {
    diags.warning("top-level views in a library block are ignored", module.statements[0]!.loc, "import");
  }
  return diags.items;
}

/** A library block's code listing (R-IMP-008.C2), shown when its `source` option is true. */
export function libraryHtml(name: string, source: string): string {
  return `<pre class="mkd-library" data-library="${esc(name)}"><code class="language-swift">${esc(pyStrip(source))}</code></pre>`;
}

/** CSS for the given pack ids (all known packs when null), their ancestors included once. */
export function stylesheet(packs?: readonly string[] | null, { minify = true }: { minify?: boolean } = {}): string {
  requireAssets();
  return buildStylesheet(packs ?? registry.ids(), registry, { minify });
}

/** What {@link render} returns (Python's `RenderResult`). */
export class RenderResult {
  /** The figure HTML (with the error box in front of it when there are errors to show). */
  readonly html: string;
  /** Every diagnostic, in the order reported. */
  readonly diagnostics: Diagnostic[];
  /** Ids of the packs the output needs CSS for, root first (empty when nothing rendered). */
  readonly packs: string[];
  /** The evaluated screen, or null after a syntax error. */
  readonly screen: Screen | null;

  constructor(html: string, diagnostics: Diagnostic[] = [], packs: string[] = [], screen: Screen | null = null) {
    this.html = html;
    this.diagnostics = diagnostics;
    this.packs = packs;
    this.screen = screen;
  }

  get errors(): Diagnostic[] {
    return this.diagnostics.filter((d) => d.severity === "error");
  }

  get ok(): boolean {
    return this.errors.length === 0;
  }
}

/** Render one mockup to an HTML fragment (no CSS; see {@link stylesheet}). */
export function render(source: string, options?: Partial<RenderOptions> | null): RenderResult {
  const opts = renderOptions(options);
  const { screen, diagnostics: diags } = evaluate(source, opts);
  if (screen === null) return new RenderResult(errorHtml(diags.items), diags.items);
  const assets = new AssetResolver(opts.asset_base, diags);
  const renderer = new Renderer(screen.pack, diags, assets);
  renderer.edit = opts.edit;
  let body = renderScreen(screen, renderer, opts, diags, source);
  const shown = [...diags.errors, ...(opts.show_warnings ? diags.warnings : [])];
  const prefix = shown.length ? errorHtml(shown) : "";
  const packs = screen.pack.lineage().map((p) => p.id);
  if (opts.source) {
    body += '<details class="mkd-source"><summary>Source</summary><pre><code class="language-swift">'
      + `${esc(pyStrip(source))}</code></pre></details>`;
  }
  return new RenderResult(prefix + body, diags.items, packs, screen);
}

/** All diagnostics for `source` (rendering included, so asset and icon problems are found). */
export function check(source: string, options?: Partial<RenderOptions> | null): Diagnostic[] {
  return render(source, options).diagnostics;
}

/** The error box shown above a figure (`div.mkd-error`). */
export function errorHtml(items: readonly Diagnostic[]): string {
  const errors = items.filter((d) => d.severity === "error");
  const title = "mockitdown: " + (errors.length ? `${errors.length} error${errors.length !== 1 ? "s" : ""}` : "warnings");
  const lis = items.map((d) => `<li>${esc(String(d))}</li>`).join("");
  return `<div class="mkd-error" role="alert"><div class="mkd-error__title">${esc(title)}</div><ul>${lis}</ul></div>`;
}
