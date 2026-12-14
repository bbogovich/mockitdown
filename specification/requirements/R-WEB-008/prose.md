The designer demo is the published face of the design tools (F-22): `pages/designer-demo.html` runs
the complete `mockitdown-designer` on a sample document chosen to show sections, several packs, a
reusable component, data-driven lists and a form. The visitor's work stays in their own browser
(`localStorage`, never a server), with Open, Save and Reset in the top bar. The help page walks through
every part of the tools; its command table is checked against the session's own command list, so it
cannot fall behind the commands. It is written for someone who has never used the tools, opens
with an annotated screenshot of the designer's parts, and shows the Commands menu, its inline prompt, the template
picker and a gallery drag as screenshots of the demo. The Pages workflow assembles both pages at `/designer/` exactly as it
assembles the gallery at `/gallery/`.

The sample, "Trailhead", has two sections: "Phone app" holds a sign-in form ("Sign in") and a list of
trails built with `ForEach` over a `let` of tuples ("Trails"), both in `swiftui` on a phone; "Web
console" holds a dashboard whose `StatTile` struct is used three times ("Dashboard", `mui`) and a
settings page in the default pack ("Team settings", `base`). It opens at 35 % so that both sections are
in view. Saving waits 300 ms after the last change, so a burst of edits is written once.
