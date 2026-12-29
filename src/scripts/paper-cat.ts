import { between, blend, createCat, type Pose } from "./cat.js";
import { clamp, find, motion } from "./env.js";

/** So long it stays on its feet at the end of the page, and so long it lies there before it falls asleep. */
const STAY_SECONDS = 1.3;
const DOZE_SECONDS = 5;

/** Tail up. `sway` goes from -1 to 1. */
// prettier-ignore
const toStand = (sway: number): Pose => [
  [15, 21], [7, 20.5], [9.5 - sway * 1.5, 11], [7 + sway * 4, 2 + Math.abs(sway)],
  [19, 23.5], [30, 21.5], [41, 22],
  [40, 23], [43, 29.5], [44, 35.7], [20, 24], [25, 30], [23.5, 35.7],
  [41, 23], [40.5, 29.5], [39.5, 35.7], [19, 24], [21, 30.5], [17.5, 35.7],
  [48, 13]
];

/** On the edge of the paper, the tail hangs over it. `sleep` lays the head on the paws. */
// prettier-ignore
const toLie = (sway: number, sleep: number): Pose => [
  [13, 31], [2, 31], [5.5 - sway * 1.2, 49], [9 + sway * 4.5, 60 - Math.abs(sway)],
  [16, 30.5], [26, 28], [37, 31],
  [36, 32], [45, 34], [54, 35.4], [18, 33], [21, 35.6], [26, 35.7],
  [37, 32], [43, 35.6], [51, 35.7], [17, 33], [21, 35.8], [27, 35.7],
  [43 + 3 * sleep, 20 + 8.6 * sleep]
];

/**
 * A cat on the lower edge of the paper. It stands there and wags its tail, lies down when the reader stays at the end of
 * the page, falls asleep after a while and gets up again on the way back. A tap wakes it.
 */
export function startPaperCat(stage: HTMLElement) {
  const svg = find<SVGElement>("svg", stage);
  if (!svg) return;

  const draw = createCat(svg);
  let isVisible = false;
  let frame = 0;
  let last = 0;
  let wag = 0;
  /** Seconds at the end of the page, and since it lies there awake. */
  let stayed = 0;
  let dozed = 0;
  /** From 0 to 1: how far it lies, how deep it sleeps, how much it looks at the reader. */
  let lying = 0;
  let asleep = 0;
  let seen = 0;

  const update = (now: number) => {
    const seconds = Math.min(now - last, 50) / 1000;
    last = now;
    // A few pixels of play, because the window of a phone changes its height at the end of the page.
    const rest = document.documentElement.scrollHeight - innerHeight - scrollY;
    const isEnd = rest < (stayed ? 24 : 6);
    const follow = (value: number, isOn: boolean, duration: number) =>
      clamp(value + (isOn ? seconds : -seconds) / duration, 0, 1);

    stayed = isEnd ? stayed + seconds : 0;
    lying = follow(lying, stayed > STAY_SECONDS, 0.8);
    dozed = lying === 1 ? dozed + seconds : 0;
    asleep = follow(asleep, dozed > DOZE_SECONDS, asleep && !dozed ? 0.3 : 0.9);
    seen = follow(seen, isEnd, 0.4);
    wag += seconds * (4.2 - 2.4 * lying - 0.6 * asleep);

    const sway = Math.sin(wag) * (1 - 0.45 * asleep);
    const sleep = between(asleep, 0, 1);
    const isBlinking = stayed % 3.7 > 3.55 || (dozed > 0.6 && dozed < 0.85);
    // On its way down the tail takes the long way round behind the cat.
    const down = between(lying, 0, 1);
    const pose = blend(toStand(sway), toLie(sway, sleep), down).map(([x, y], i): [number, number] =>
      i === 2 || i === 3 ? [x - Math.sin(down * Math.PI) * 9, y] : [x, y]
    );
    draw(pose, 1, 1, 1 - between(seen, 0, 1), asleep < 0.5 && !isBlinking);
    frame = isVisible && motion.matches ? requestAnimationFrame(update) : 0;
  };

  const start = () => {
    cancelAnimationFrame(frame);
    last = performance.now();
    // In the calm version it just lies there and looks.
    if (motion.matches) frame = requestAnimationFrame(update);
    else draw(toLie(0.3, 0), 1, 1, 0);
  };

  stage.addEventListener("click", () => (dozed = 0));
  motion.addEventListener("change", start);
  new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    if (isVisible) start();
  }).observe(stage);
  start();
}
