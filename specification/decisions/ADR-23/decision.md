---
id: ADR-23
title: TypeScript releases under their own tags, as GitHub release assets
status: active
version: 0.29.3
rev: 3
page: ADR.3
slot: decisions
order: 3
source: [SRC-18, SRC-35]
constrains: [R-WEB-007]
hash: 1e8396b4e769
---

D1: The TypeScript package is released under its own tags `ts-vX.Y.Z`, with its own version line in `typescript/package.json`, by its own workflow, separate from the Python package's `vX.Y.Z` tags and PyPI workflow.
D2: A TypeScript release is published as the `npm pack` archive attached to a GitHub release and, from the same workflow run, to the npm registry as `mockitdown` through npm trusted publishing (OIDC from GitHub Actions, GitHub environment `npm`), never with a stored token (SRC-35).
O1: rejected: one tag and one GitHub release for both variants — the Python package is at 0.4.0 and the TypeScript package at 0.1.0, the Python workflow requires the tag to equal its own version, and a shared tag would force the two version lines into lockstep and tie a PyPI failure to the TypeScript release.
O2: rejected at first (specification 0.12), adopted at SRC-35: publishing to the npm registry — it adds an account, a token or trusted-publisher setup and a public name to maintain, while the request asks only for release builds on GitHub; it can follow without changing D1.
C1: A TypeScript release needs a version bump in `typescript/package.json` and a `ts-v` tag; it never moves or reuses a pushed tag, and a failed release after the GitHub release exists is followed by the next patch version.
C2: Projects install a release from the npm registry (`npm install mockitdown@X.Y.Z`) or by its archive's URL (`npm install <url>`); either pins the exact build, because both carry the same archive.
O3: rejected: a granular access token stored as a repository secret — it must be renewed, can leak, and npm recommends trusted publishing instead; once trusted publishing works the package's publishing access is set to require two-factor authentication and disallow tokens.
C3: The first version is published by a maintainer from their own machine, because a trusted publisher can only be added to a package that exists; the workflow then skips a version that is already on the registry, so the tag of that version still makes its GitHub release.
