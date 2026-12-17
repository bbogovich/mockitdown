---
id: ADR-23.CR-3
target: ADR-23
kind: correction
version: 0.29.3
date: 2026-12-17
issue: "#238"
summary: "as built (#238): the publish job gets the release job's archive as a workflow artifact and publishes it with npm publish --provenance --access public on a pinned Node 24.24.0, no registry-url; TC-1 and TC-2 check the publish job and the npm install commands, TC-3 the maintainer's steps; ADR-23.C2 install from npm or the archive"
from: ac69659bb3b9
to: 1e8396b4e769
---

## Clauses

@ C2 edit
~ Projects install a release {+from the npm registry (`npm install mockitdown@X.Y.Z`) or +}by [-the-]{+its+} archive's URL (`npm install [-<url>`),-]{+<url>`);+} [-which-]{+either+} pins the exact [-build.-]{+build, because both carry the same archive.+}

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -5,7 +5,10 @@
 **Decision.** The TypeScript package keeps its own version line and its own tag prefix, `ts-v`, and is
-released by its own workflow as an archive on a GitHub release.
+released by its own workflow as an archive on a GitHub release. Since SRC-35 the same workflow run also
+publishes that archive to the npm registry through trusted publishing.
 
 **Consequences.** Two independent release flows that cannot trigger each other; the gallery home page and
-the TypeScript README point at the releases page; moving to the npm registry later is one more step in
-the same workflow.
+the TypeScript README point at the releases page. The npm registry was one more job in the same workflow
+(#238): `release-ts.yml`'s `publish` job runs after the GitHub release, in the environment `npm` with
+`id-token: write`, and publishes the very archive the release job attached (passed as a workflow
+artifact), so the registry and the GitHub release hold the same files.
 
```
