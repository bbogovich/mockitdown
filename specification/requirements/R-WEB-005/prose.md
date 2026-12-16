One command for the web variant's tests, as the Python variant has `unittest discover`.

The browser tests live in `typescript/tests/browser/*.spec.mjs` and the configuration in
`typescript/playwright.config.mjs` (plain JavaScript, so neither needs type declarations). The CI
workflow is `.github/workflows/ci.yml`, with one job per variant; it publishes nothing, so it does not
overlap `pages.yml` and `release.yml`.

No pack bundles its font, so a mockup is drawn in the reader's own. On the CI runner, as on many Linux systems, that is
DejaVu Sans, about a tenth wider than the fonts of macOS and Windows; four tests that passed on a Mac failed there
(#158). C7's second run finds such a fault before it is pushed.

The tests over every pack first only set the machine's own letters .06em apart. On a Mac that is still narrower than DejaVu
Sans without any spacing, so a figure past its card passed there and failed on the runner, where the same spacing came on top
of the wider letters (#220). They now use the wide letters too, and keep the spacing as a margin.

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items ADR-20, R-WEB-003 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
