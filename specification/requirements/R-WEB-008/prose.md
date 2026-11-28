The designer demo is the published face of the design tools (F-22): `pages/designer-demo.html` runs
the complete `mockitdown-designer` on a sample document chosen to show sections, several packs, a
reusable component, data-driven lists and a form. The visitor's work stays in their own browser
(`localStorage`, never a server), with Open, Save and Reset in the top bar. The help page walks through
every part of the tools; its command table is checked against the session's own command list, so it
cannot fall behind the commands. The Pages workflow assembles both pages at `/designer/` exactly as it
assembles the gallery at `/gallery/`.
