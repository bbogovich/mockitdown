# Recommended next packs

There is no candidate at the moment: every pack this page once recommended now ships, and the
[reference](reference/index.md) lists them all. The primary targets stay **macOS and iOS apps**, with a heavy
emphasis on **web development**.

## Adding a pack of your own

A kit that is missing does not have to wait for a release. A pack is a folder with two files, like the packs on this
site:

- `pack.json` names the pack, the pack it `extends`, its colours and other tokens, and its elements: each one a name on
  a drawing role the renderer knows, with its arguments, defaults and a sample;
- `pack.css` draws those elements the kit's way.

Put the folder in your site, name the directory that holds it in the extension option
[`pack_paths`](installation.md#extension-options) (`-P` on the command line), and select the pack by its id. A pack that
extends one close to it needs only what differs.

---

<small style="opacity:.55">You read the whole thing. Thank you. As a reward, three packs that are not in the
menu: [a starship console](eggs/lcars.md), [a green-screen ship computer](eggs/phosphor.md) and
[a holographic heads-up display](eggs/hologram.md).</small>
