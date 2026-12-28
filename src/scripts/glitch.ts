import { calm, findAll, wait } from "./env.js";

/** Covers mark and name, with room for the shift on both sides. */
const BOX = { left: -30, top: -1, width: 240, bottom: 57 };
/** Shift of the bands in each frame. The logo twitches twice, the second time weaker. */
const ROUNDS = [
  [4, 9, 3, 10, 5],
  [7, 3]
];

let ids = 0;

/** Cuts the logo into horizontal bands and pushes each one a little to the side, like a picture error. */
function bands(content: string, shift: number) {
  let markup = "";

  for (let y = BOX.top; y < BOX.bottom;) {
    const height = 5 + Math.random() * 12;
    const id = `glitch-${ids++}`;
    const x = Math.random() < 0.3 ? 0 : (Math.random() - 0.5) * 2 * shift;
    if (Math.random() > 0.06) {
      markup +=
        `<clipPath id="${id}"><rect x="${BOX.left}" y="${y}" width="${BOX.width}" height="${height}"/></clipPath>` +
        `<g transform="translate(${x} 0)"><g clip-path="url(#${id})">${content}</g></g>`;
    }
    y += height;
  }

  return markup;
}

const busy = new WeakSet<Element>();

export async function glitch(logo: Element | null) {
  if (!logo || calm.matches || busy.has(logo)) return;

  const content = logo.innerHTML;
  busy.add(logo);
  for (const round of ROUNDS) {
    for (const shift of round) {
      logo.innerHTML = bands(content, shift);
      await wait(50 + Math.random() * 40);
    }
    logo.innerHTML = content;
    await wait(190);
  }
  busy.delete(logo);
}

/** The logo in the header reacts to the pointer. */
export function initLogoLinks() {
  for (const link of findAll("[data-logo-link]")) {
    link.addEventListener("pointerenter", ({ pointerType }) => {
      if (pointerType === "mouse") for (const logo of findAll("[data-glitch]", link)) void glitch(logo);
    });
  }
}
