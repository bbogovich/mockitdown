// Small faults of swiftui and its neighbours in a browser (issue #213): the circular spinner, an alert's text field, the
// stepper of catalyst's Mac idiom, the chosen colour in a well, and the badge of a picture button in riscos.
import { expect } from "@playwright/test";
import { both } from "./details-helpers.mjs";

const SPINNERS = [
  ["ProgressView().progressViewStyle(.circular)", { pack: "swiftui", device: "phone" }],
  ['ProgressView("Loading").progressViewStyle(.circular)', { pack: "swiftui", device: "tablet" }],
  ["ProgressView().progressViewStyle(.circular)", { pack: "swiftui", platform: "visionos", device: "fit" }],
  ["ProgressView().progressViewStyle(.circular)", { pack: "swiftui", platform: "tvos", device: "tv" }],
  ["UIActivityIndicatorView(variant: .circular)", { pack: "catalyst", device: "desktop" }],
  ["UIActivityIndicatorView(variant: .circular).userInterfaceIdiom(.pad)", { pack: "catalyst" }],
  ["CupertinoActivityIndicator(variant: .circular)", { pack: "flutter", device: "phone" }],
];

both("a circular ProgressView without a value is the spinner, still and in both appearances", async (read) => {
  for (const [code, attrs] of SPINNERS) for (const appearance of ["light", "dark"]) {
    const r = await read(code, { ...attrs, appearance }, { ring: ".mkd-progress__ring", svg: ".mkd-progress__ring > svg" });
    const name = `${code} ${JSON.stringify(attrs)} ${appearance}`, [ring] = r.ring;
    expect(ring.shown, name).toBe(true);
    expect(ring.width, name).toBeCloseTo(ring.height, 1);
    const [automatic] = (await read(code.replace(/\.progressViewStyle\(\.circular\)|variant: \.circular/, ""), { ...attrs, appearance }, { track: ".mkd-progress__track" })).track;
    for (const key of ["width", "height", "image", "mask"]) expect(ring[key], `${key}: ${name}`).toEqual(automatic[key]);
    expect(ring.width, name).toBeGreaterThan(14);
    expect(ring.image, name).not.toBe("none");
    expect(ring.animation, name).toBe("none");
    expect(r.svg[0].shown, name).toBe(false);
  }
});

both("a circular ProgressView with a value keeps its ring, and looks as automatic without one", async (read) => {
  const set = await read("ProgressView(value: 0.4).progressViewStyle(.circular)", { pack: "swiftui", device: "phone" }, { ring: ".mkd-progress__ring", svg: ".mkd-progress__ring > svg" });
  expect(set.svg[0].shown).toBe(true);
  expect(set.ring[0].image).toBe("none");
  const attrs = { pack: "swiftui", device: "phone" };
  const [a] = (await read("ProgressView()", attrs, { track: ".mkd-progress__track" })).track;
  const [b] = (await read("ProgressView().progressViewStyle(.circular)", attrs, { ring: ".mkd-progress__ring" })).ring;
  for (const key of ["width", "height", "image", "mask"]) expect(b[key], key).toBe(a[key]);
  for (const style of ["", ".progressViewStyle(.circular)"]) {  // the label stands under the spinner
    const r = await read(`ProgressView("Loading")${style}`, attrs, { spokes: ":is(div, span).mkd-progress__track, .mkd-progress__ring", label: ".mkd-progress__label" });
    expect(r.label[0].top, style).toBeGreaterThan(r.spokes[0].bottom);
  }
});

const ALERT = (buttons, fields = 'TextField("Name", text: "")') => `VStack { Text("Files") }.alert("New folder", isPresented: true) { ${fields}; ${buttons} } message: { Text("Give the folder a name.") }`;
const PARTS = { field: ".mkd-dialog .mkd-field__control", button: ".mkd-dialog__actions > .mkd-button", card: ".mkd-dialog" };
const FORMS = [{ pack: "swiftui", device: "phone" }, { pack: "swiftui", device: "tablet" }, { pack: "swiftui", device: "fit" }, { pack: "catalyst", pad: true }];

both("an alert's text field is a field over the whole width, and its two buttons stay side by side", async (read) => {
  for (const attrs of FORMS) for (const appearance of ["light", "dark"]) {
    const name = `${JSON.stringify(attrs)} ${appearance}`;
    const { pad, ...rest } = attrs, code = ALERT('Button("Cancel", role: .cancel); Button("Create")');
    const r = await read(pad ? `${code}.userInterfaceIdiom(.pad)` : code, { ...rest, appearance }, PARTS);
    const [field] = r.field, [cancel, create] = r.button, [card] = r.card;
    expect(field.background, name).not.toBe("rgba(0, 0, 0, 0)");
    expect(["start", "left"], name).toContain(field.align);
    expect(field.width, name).toBeGreaterThan(card.width * 0.8);
    expect(cancel.top, name).toBeCloseTo(create.top, 1);
    expect(cancel.right, name).toBeLessThanOrEqual(create.left);
    expect(cancel.width, name).toBeCloseTo(create.width, 0);
    expect(field.bottom, name).toBeLessThan(cancel.top);
    expect(create.cut, name).toBe(false);
  }
});

both("two fields stand one above the other, and three buttons still stack under a field", async (read) => {
  const attrs = { pack: "swiftui", device: "phone" };
  const two = await read(ALERT('Button("Cancel", role: .cancel); Button("Sign in")', 'TextField("Name", text: ""); SecureField("Password", text: "")'), attrs, PARTS);
  expect(two.field).toHaveLength(2);
  expect(two.field[0].bottom).toBeLessThan(two.field[1].top);
  expect(two.field[1].bottom).toBeLessThan(two.button[0].top);
  expect(two.button[0].top).toBeCloseTo(two.button[1].top, 1);
  const three = await read(ALERT('Button("Cancel", role: .cancel); Button("Save"); Button("Delete", role: .destructive)'), attrs, PARTS);
  const [cancel, save, remove] = three.button;
  expect(three.field[0].bottom).toBeLessThan(save.top);
  expect(save.bottom).toBeLessThan(remove.top);
  expect(remove.bottom).toBeLessThan(cancel.top);
});

both("on a watch an alert's field and buttons each have a row over the width", async (read) => {
  const { field: [field], button: [cancel, create], card: [card] } = await read(ALERT('Button("Cancel", role: .cancel); Button("Create")'), { pack: "swiftui", platform: "watchos", device: "watch" }, PARTS);
  expect(field.bottom).toBeLessThan(create.top);
  expect(create.bottom).toBeLessThan(cancel.top);
  for (const row of [field, cancel, create]) {
    expect(row.width).toBeCloseTo(field.width, 0);
    expect(row.right).toBeLessThanOrEqual(card.right);
  }
});

both("UIStepper has the Mac's arrows in the Mac idiom and the capsule in the iPad idiom", async (read) => {
  const parts = { box: ".mkd-stepper__buttons", button: ".mkd-stepper__button", icon: ".mkd-stepper__button .mkd-icon" };
  for (const name of ["UIStepper", "Stepper"]) {
    const code = `${name}("Servings", value: 4)`;
    for (const attrs of [{ pack: "catalyst", device: "desktop" }, { pack: "catalyst", device: "fit" }]) {
      const mac = await read(code, attrs, parts);
      expect([mac.box[0].width, mac.box[0].height].map(Math.round), name).toEqual([20, 24]);
      expect(mac.icon.some((i) => i.shown), name).toBe(false);
      expect(mac.button[0].before, name).toBe('""');
    }
    const pad = await read(`${code}.userInterfaceIdiom(.pad)`, { pack: "catalyst" }, parts);
    expect(pad.box[0].width, name).toBeGreaterThan(60);
    expect(pad.icon.every((i) => i.shown), name).toBe(true);
  }
});

both("a ColorPicker's well has the chosen colour", async (read) => {
  for (const attrs of [{ pack: "swiftui", device: "phone" }, { pack: "swiftui", device: "desktop" }]) {
    const r = await read('ColorPicker("Tint", selection: "#0a7d5c")', attrs, { value: ".mkd-labeled__value" });
    expect(r.value[0].after, JSON.stringify(attrs)).toContain("rgb(10, 125, 92)");
  }
});

both("riscos: the badge of a picture button stands beside the picture", async (read) => {
  for (const code of ['IconButton("bell").badge(3)', 'Button(systemImage: "bell") { }.badge(12)']) {
    const r = await read(`HStack { ${code} }`, { pack: "riscos", device: "fit" }, { icon: ".mkd-button .mkd-icon", badge: ".mkd-button__badge", button: ".mkd-button" });
    const [icon] = r.icon, [badge] = r.badge, [button] = r.button;
    expect(badge.left, code).toBeGreaterThanOrEqual(icon.right);
    expect(badge.right, code).toBeLessThanOrEqual(button.right);
    expect(badge.top, code).toBeGreaterThanOrEqual(button.top);
    expect(badge.bottom, code).toBeLessThanOrEqual(button.bottom);
  }
});
