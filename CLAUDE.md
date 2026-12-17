# mockitdown — a VibeItOut prototype

Code is on this branch (`main`). The definition, the specification and the implementation site are on
`docs`, checked out at `../mockitdown.docs`. Never edit them here, and never put code there.

- A request to build or change something: the `vibe-change` skill. It defines, specifies and queues;
  the queue builds (`vibe-run`), one issue per clean session.
- A question the documents and the vault cannot answer: comment it on the issue, label it
  `needs-clarification`, move on. Answers: `vibe-answer`.
- Every issue ends with `sio commit <issue> --summary …`: docs first, then code.
- Layout: `python/` (the PyPI package, its tests, tools and example site), `typescript/` (the npm web
  components), `shared/` (packs, page.css, icons/icons.json, vocabulary.json, reference/ — the only place they
  are written; each variant's build copies them, `python/tools/sync_shared.py` for Python).
- Python — venv at the repository root (`.venv`). Build: `.venv/bin/python -m pip install -e 'python[markdown]'`
  · Test: `cd python && ../.venv/bin/python -m unittest discover -s tests -t .` (with the real Zensical
  build: prefix `ZENSICAL=$PWD/../.venv/bin/zensical`). After a pack change: `cd python && ../.venv/bin/python tools/gen_reference.py`.
- TypeScript (in `typescript/`, once it exists): build `npm run build`, test `npm test` (see `typescript/README.md`).
- Policies load on demand (`sio-policy need <topic>`).

## "Publish python module" (or "release", "publish to PyPI")

The request itself is the go-ahead: run these steps without asking again, except to settle the version.
PyPI never accepts a version number twice, so stop at the first failure and report it.

1. Preconditions: on `main`, working tree clean, `git pull --ff-only` done, and the tests pass
   with the real Zensical build: `cd python && ZENSICAL=$PWD/../.venv/bin/zensical ../.venv/bin/python -m unittest discover -s tests -t .`
2. Version: use the one the user named. Otherwise pick it by semver from `git log $(git describe --tags --abbrev=0 --match 'v[0-9]*')..HEAD`
   (new packs, elements or options → minor; fixes only → patch), state it, and go on. Nothing new since the
   last tag → say so and stop.
3. Set `version` in `python/pyproject.toml`; commit `Release X.Y.Z` (with the attribution trailer); `git push`.
4. `git tag -a vX.Y.Z -m "mockitdown X.Y.Z" && git push origin vX.Y.Z`. This starts
   `.github/workflows/release.yml`, which checks tag = version, tests, builds and publishes through
   PyPI Trusted Publishing (environment `pypi`, no token).
5. `gh run watch <id> -R bbogovich/mockitdown --exit-status` on the `release` run for that tag.
6. Verify: `https://pypi.org/pypi/mockitdown/json` shows X.Y.Z with a wheel and an sdist; in a fresh
   venv in the scratchpad, `pip install "mockitdown[markdown]==X.Y.Z" mkdocs` and build a one-page MkDocs
   site with a `mockitdown` fence (`--strict`).
7. Report the version, the PyPI link and what changed since the previous release.

If the publish job fails after the tag is pushed: fix the cause, then release the next patch version
(never move or reuse a pushed tag that reached PyPI). If it failed before upload (tests, build), delete
the tag (`git push origin :refs/tags/vX.Y.Z && git tag -d vX.Y.Z`), fix, and tag again.

## "Publish npm module" (or "release the TypeScript package", "publish to npm")

The request itself is the go-ahead: run these steps without asking again, except to settle the version.
npm never accepts a version number twice, and a pushed `ts-v` tag is never moved or reused (ADR-23.C1),
so stop at the first failure and report it.

1. Preconditions: on `main`, working tree clean, `git pull --ff-only` done, and `cd typescript && npm ci && npm test`
   passes. `npm view mockitdown` must find the package, and the developer must have set up the trusted publisher
   (npmjs.com → mockitdown → Settings → Trusted publishing: user `bbogovich`, repository `mockitdown`, workflow
   `release-ts.yml`, environment `npm`) no more than 2 days ago or have published through it since. If the package
   does not exist yet, or the trusted publisher is not set up (ask), stop and point the developer at the
   implementation site's Build and publish page (TypeScript releases): the first publish is by hand.
2. Version: use the one the user named. Otherwise pick it by semver against `version` in `typescript/package.json`
   from `git log $(git describe --tags --abbrev=0 --match 'ts-v*')..HEAD -- typescript shared` (every commit for the
   first `ts-v` tag; new elements, packs or API → minor; fixes only → patch), state it, and go on. Nothing new since
   the last `ts-v` tag → say so and stop. If the version is already on npm (published by hand), keep it: the
   workflow skips the npm publish and still makes the GitHub release.
3. Set `version` in `typescript/package.json` and `package-lock.json` (`npm version X.Y.Z --no-git-tag-version` in
   `typescript/`); commit `Release TypeScript X.Y.Z` (with the attribution trailer); `git push`.
4. `git tag -a ts-vX.Y.Z -m "mockitdown TypeScript X.Y.Z" && git push origin ts-vX.Y.Z`. This starts
   `.github/workflows/release-ts.yml`: tag = version, tests, `npm pack`, the GitHub release, then the `publish`
   job (environment `npm`, trusted publishing, `npm publish --provenance`, no token).
5. `gh run watch <id> -R bbogovich/mockitdown --exit-status` on the `release-ts` run for that tag.
6. Verify: `npm view mockitdown@X.Y.Z version` prints X.Y.Z; in a fresh folder in the scratchpad, `npm init -y`,
   `npm install mockitdown@X.Y.Z`, and a Node script that imports `mockitdown/node` and renders `Text("Hi")` with
   `pack: "base"` prints HTML with no diagnostic. The npm page shows the provenance of the run.
7. Report the version, the npm and GitHub release links and what changed since the previous `ts-v` tag.

If the run fails before the GitHub release (tests, pack): delete the tag
(`git push origin :refs/tags/ts-vX.Y.Z && git tag -d ts-vX.Y.Z`), fix, and tag again. If it fails after the GitHub
release exists (the npm publish): fix the cause and release the next patch version.
