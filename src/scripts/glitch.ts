import { calm, find, findAll, wait } from "./env.js";

const MARK = '<use href="#brand-mark"></use>';
const BOX = { top: -1, bottom: 57 };
/** Shift of the bands in each frame. The mark twitches twice, the second time weaker. */
const ROUNDS = [
  [4, 9, 3, 10, 5],
  [7, 3]
];

let ids = 0;

/** Cuts the mark into horizontal bands and pushes each one a little to the side, like a picture error. */
function bands(shift: number) {
  let markup = "";

  for (let y = BOX.top; y < BOX.bottom; ) {
    const height = 5 + Math.random() * 12;
    const id = `glitch-${ids++}`;
    const x = Math.random() < 0.3 ? 0 : (Math.random() - 0.5) * 2 * shift;
    if (Math.random() > 0.06) {
      markup +=
        `<clipPath id="${id}"><rect x="-30" y="${y}" width="120" height="${height}"/></clipPath>` +
        `<g transform="translate(${x} 0)"><g clip-path="url(#${id})">${MARK}</g></g>`;
    }
    y += height;
  }

  return markup;
}

const busy = new WeakSet<Element>();

export async function glitch(logo: Element | null) {
  const mark = logo && find<SVGGElement>("[data-mark]", logo);
  if (!mark || calm.matches || busy.has(mark)) return;

  busy.add(mark);
  for (const round of ROUNDS) {
    for (const shift of round) {
      mark.innerHTML = bands(shift);
      await wait(50 + Math.random() * 40);
    }
    mark.innerHTML = MARK;
    await wait(190);
  }
  busy.delete(mark);
}

/** The logo in the header reacts to the pointer. */
export function initLogoLinks() {
  for (const link of findAll("[data-logo-link]")) {
    link.addEventListener("pointerenter", ({ pointerType }) => {
      if (pointerType === "mouse") void glitch(find("[data-glitch]", link));
    });
  }
}
