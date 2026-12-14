// Shared by the retro-<pack>.spec.mjs files, one per retro pack: the colour and geometry helpers more than one
// of them uses. Opening the gallery page and rendering a pack are in gallery-helpers.mjs.

/** The rgb() colours of a background-image, in order. */
export const colours = (image) => image.match(/rgb\([^)]*\)/g) ?? [];

/** The rgb() colours of a computed background-image. */
export const rgbs = (image) => image?.match(/rgb\([^)]*\)/g) ?? [];

export const inside = (inner, outer) => inner.left >= outer.left - 1 && inner.right <= outer.right + 1 && inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1;

/** Two boxes overlap (by more than a border's width). */
export const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
