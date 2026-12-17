---
id: ADR-23.CR-2
target: ADR-23
kind: revision
version: 0.29.0
date: 2026-12-17
issue: "#238"
summary: TypeScript releases also published to the npm registry through trusted publishing (#238, SRC-35)
from: 74256440411a
to: ac69659bb3b9
---

## Clauses

@ meta.source
- [SRC-18]
+ [SRC-18, SRC-35]
@ D2 edit
~ A TypeScript release is published as the `npm pack` archive attached to a GitHub [-release;-]{+release+} [-it-]{+and,+} [-is-]{+from+} [-not-]{+the+} [-published-]{+same workflow run,+} to the npm [-registry.-]{+registry as `mockitdown` through npm trusted publishing (OIDC from GitHub Actions, GitHub environment `npm`), never with a stored token (SRC-35).+}
@ O2 edit
~ [-rejected:-]{+rejected at first (specification 0.12), adopted at SRC-35:+} publishing to the npm registry[- now-] — it adds an account, a token or trusted-publisher setup and a public name to maintain, while the request asks only for release builds on GitHub; it can follow without changing D1.
@ O3 insert after C2
+ rejected: a granular access token stored as a repository secret — it must be renewed, can leak, and npm recommends trusted publishing instead; once trusted publishing works the package's publishing access is set to require two-factor authentication and disallow tokens.
@ C3 insert after O3
+ The first version is published by a maintainer from their own machine, because a trusted publisher can only be added to a package that exists; the workflow then skips a version that is already on the registry, so the tag of that version still makes its GitHub release.

## Files

(none)
