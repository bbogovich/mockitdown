---
id: SRC-35
title: "Prompt: publishing the TypeScript package to npm"
recorded: 2026-12-17
---

The developer's request of 2026-12-17, verbatim (the same message asked for the colour NeXTSTEP, SRC-34):

<a id="prompt"></a>

> provide instructions for publishing the module to NPM (user does not yet have any type of account)

<a id="approval"></a>

The instructions were given in conversation: create an npm account with two-factor authentication,
publish the first version from the developer's machine (`npm publish`, or `npm stage publish` and
`npm stage approve`), then add a trusted publisher for the GitHub workflow so later releases need no token.
Asked "Do you want me to queue a change that makes the TypeScript release workflow publish to npm and
updates the README, after #237?", the developer answered:

> yes

<a id="facts"></a>

npm's rules, read on 2026-12-17:

- Trusted publishing is configured in an existing package's settings on npmjs.com (organisation or user,
  repository, workflow file name, optional environment); it needs npm CLI 11.5.1 or later and Node 22.14.0
  or later, and runs on GitHub-hosted runners only. A new configuration expires unless a publish through it
  succeeds within 2 days. After it works, the package's publishing access can be set to "Require
  two-factor authentication and disallow tokens".
  <https://docs.npmjs.com/trusted-publishers/> (checked 2026-12-17)
- `npm stage publish` submits a version for a maintainer to approve with two-factor authentication; staging
  a package that does not exist yet publishes a public placeholder `0.0.0-stage`.
  <https://docs.npmjs.com/staged-publishing/> (checked 2026-12-17)
- The name `mockitdown` was free on the npm registry on 2026-12-17 (`npm view mockitdown`: 404).
