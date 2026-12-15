**Requirement.** Fluent UI React v9 pack (F-3.C20, SRC-31).

**Rationale.** Office add-ins and Teams apps are web pages built with Fluent UI React, whose density, radii and themes
differ from WinUI's, which the `fluent` pack draws. It extends `base`, not `fluent`: the component names and nearly all rules
differ.

Built in two issues: the pack with `fluent-web-teams-tab` (#174), then the Office add-in, the administration page and the shared examples looked at in light, dark and wide letters (#175).
