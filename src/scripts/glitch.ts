import { find, findAll, motion, wait } from "./env.js";

/*
 * The logo jumps like a bad picture signal.
 * Header, wide: on the first visit from the mark to "hellmann" to "david hellmann". Under the pointer it jumps between
 * the three, and stays on the one it shows when the pointer leaves. Header, phones: only the mark flickers.
 * Footer: the whole logo flickers once when it comes into view.
 * 404: the mark in the number flickers once when the window has uncovered it.
 */
type Name = "none" | "short" | "full";

const NAMES: Record<Name, string> = {
  none: "",
  short: '<text x="65.6" y="38.8" font-size="36" font-weight="560" letter-spacing="-0.54">hellmann</text>',
  full: '<use href="#brand-letters"></use>'
};
const MARK = '<use href="#brand-mark"></use>';

/** Covers mark and name, with room for the shift on both sides. */
const BOX = { left: -30, top: -2, width: 280, bottom: 58 };
/** Shift of the bands in each frame of a flicker. It twitches twice, the second time weaker. */
const ROUNDS = [
  [4, 9, 3, 10, 5],
  [7, 3]
];
/** Frames of a jump: share of the new name, shift, length in ms. The mark twitches in two of them. */
const FRAMES = [
  { share: 0.1, shift: 5, time: 65 },
  { share: 0.35, shift: 13, time: 55, hasMark: true },
  { share: 0.5, shift: 9, time: 85 },
  { share: 0.75, shift: 15, time: 50, hasMark: true },
  { share: 0.9, shift: 7, time: 65 },
  { share: 1, shift: 3, time: 55 }
];

let ids = 0;
const busy = new WeakSet<Element>();
const pick = <T>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)] as T;

/** Cuts a drawing into horizontal bands and pushes each one a little to the side. Some bands get lost. */
function bands(draw: () => string, shift: number, lost: number) {
  let markup = "";

  for (let y = BOX.top; y < BOX.bottom;) {
    const height = 5 + Math.random() * 13;
    const id = `glitch-${ids++}`;
    const x = Math.random() < 0.3 ? 0 : (Math.random() - 0.5) * 2 * shift;
    if (Math.random() > lost) {
      markup +=
        `<clipPath id="${id}"><rect x="${BOX.left}" y="${y}" width="${BOX.width}" height="${height}"/></clipPath>` +
        `<g transform="translate(${x} 0)"><g clip-path="url(#${id})">${draw()}</g></g>`;
    }
    y += height;
  }

  return markup;
}

/** Flickers and ends as it was. */
export async function flicker(logo: Element | null) {
  if (!logo || !motion.matches || busy.has(logo)) return;

  const content = logo.innerHTML;
  busy.add(logo);
  for (const round of ROUNDS) {
    for (const shift of round) {
      logo.innerHTML = bands(() => content, shift, 0.06);
      await wait(50 + Math.random() * 40);
    }
    logo.innerHTML = content;
    await wait(190);
  }
  busy.delete(logo);
}

/** Jumps from one name to another. */
async function jump(logo: Element, from: Name, to: Name) {
  for (const { share, shift, time, hasMark } of FRAMES) {
    const name = bands(() => NAMES[Math.random() < share ? to : from], shift, 0.13);
    logo.innerHTML = (hasMark ? bands(() => MARK, 3.5, 0) : MARK) + name;
    await wait(time);
  }
  logo.innerHTML = MARK + NAMES[to];
}

export function initLogo() {
  const cover = find("[data-uncovers]");
  void cover?.getAnimations()[0]?.finished.then(() => flicker(find("main [data-glitch]")));

  const link = find("[data-logo-link]");
  const [full, mark] = link ? findAll("[data-glitch]", link) : [];
  if (!link || !full || !mark) return;

  let name: Name = "full";
  let isOver = false;
  let isBusy = false;

  const jumpTo = async (next: Name) => {
    await jump(full, name, next);
    name = next;
  };

  const play = async () => {
    if (isBusy || !motion.matches) return;
    if (!full.getClientRects().length) return flicker(mark);
    isBusy = true;
    while (isOver) {
      await jumpTo(pick((["none", "short", "full"] as const).filter((other) => other !== name)));
      await wait(pick([180, 260, 420, 700, 1100]) + Math.random() * 160);
    }
    isBusy = false;
  };

  const intro = async () => {
    isBusy = true;
    name = "none";
    full.innerHTML = MARK;
    delete document.documentElement.dataset.logoIntro;
    await Promise.all([document.fonts.ready, wait(650)]);
    await jumpTo("short");
    await wait(300);
    await jumpTo("full");
    await wait(400);
    isBusy = false;
    if (isOver) void play();
  };

  link.addEventListener("pointerenter", ({ pointerType }) => {
    if (pointerType !== "mouse") return;
    isOver = true;
    void play();
  });
  link.addEventListener("pointerleave", () => (isOver = false));
  if ("logoIntro" in document.documentElement.dataset) void intro();
}
