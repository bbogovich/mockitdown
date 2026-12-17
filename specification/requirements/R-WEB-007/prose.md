**Requirement.** The TypeScript library is released by tagging `ts-vX.Y.Z`: a workflow checks the tag,
tests, packs the package with `npm pack`, attaches the archive to a GitHub release and then publishes
the same archive to the npm registry through trusted publishing.

**Rationale.** SRC-18#gallery asks for release builds of the packaged TypeScript library on GitHub so
projects can use it; F-17.C7. SRC-35 adds the npm registry, F-17.C8. Why its own tags, and why trusted
publishing and no stored token: ADR-23.

**As built (#63).** The notes list only the commits that change `typescript/` or `shared/`, since the
repository's other commits (the Python variant, its tools and site) do not change the archive.

**As built (#238).** The publish job is a second job, `publish`, that `needs` the release job. The
release job uploads `mockitdown-X.Y.Z.tgz` as the workflow artifact `npm-archive`; the publish job
downloads it and runs `npm publish ./mockitdown-X.Y.Z.tgz --provenance --access public`, so it needs no
checkout or `npm ci` and publishes exactly the files of the GitHub release. It pins Node 24.24.0 (which
bundles npm 11.21.3) and installs `npm@11` only when the npm it finds is older than 11.5.1; it writes no
`.npmrc` (no `registry-url`), so no placeholder token stands in for the OIDC exchange. A version the
registry already has is skipped with a `::notice::` annotation and `exit 0`. `typescript/package.json`
names the repository as `git+https://github.com/bbogovich/mockitdown.git` with `directory: typescript`
(provenance checks it against the workflow's repository) and `publishConfig.access: public`. The release
notes give `npm install mockitdown@X.Y.Z` first, then the archive's URL. The top README says the same as
`typescript/README.md`.

**Verification.** TC-1 (the workflow, checked on a real tag), TC-2 (the archive's content and the install
commands, in `npm test`), TC-3 (the maintainer's steps on the Build and publish page).


**Re-checked at specification 0.12.10.** Re-read against R-WEB-001 (changed at 0.12.0: SRC-19 import map (0.12.0), which changes how imports are found and nothing this item obliges). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
