import { blend, createCat, leg, MIDDLE, SWAT, turning, type Point, type Pose } from "./cat.js";
import { clamp, motion } from "./env.js";

/** Size of the wool at the start and at the end. */
const WOOL = [8, 5.5] as const;
/** Room for the cat behind the wool, and how far the wool is from its tail: while running and with a paw on it. */
const ROOM = 74;
const AHEAD = 66;
const CAUGHT = 51;
/** Back on the page by so many pixels, and the cat bats the wool over its back. How long that takes and how high it flies. */
const TURN = 40;
const SWAT_SECONDS = 0.7;
const SWAT_HEIGHT = 27;
/** Size of the drawing on the page. */
const scale = 0.68;
/** The cat jumps after so many pixels of its way, so high, but only when it runs faster than this. Pixels and seconds. */
const JUMP_WAY = 285;
const JUMP = 7;
const JUMP_SPEED = 120;
/** The wool hops up to so many pixels, as high as that from this speed on. */
const HOP = 6;
const HOP_SPEED = 250;
/** So fast both fall. */
const GRAVITY = 420;
/** The moment of a run with all legs stretched. */
const STRETCHED = 4.18;

const toRun = (phase: number): Pose => {
  const bob = Math.sin(2 * phase) * 0.9;
  const pitch = Math.sin(phase) * 1.3;
  const hip: Point = [19, 23.5 + bob + pitch * 0.6];
  const shoulder: Point = [41, 21.5 + bob - pitch * 0.6];
  return [
    [hip[0] - 4, hip[1] - 2.5],
    [8, 19 + bob],
    [5 + Math.sin(phase), 13],
    [3 + Math.sin(phase + 1) * 2.4, 6.5 + Math.cos(phase) * 1.5],
    hip,
    [30, 20.6 + bob],
    shoulder,
    ...leg([shoulder[0] - 1, shoulder[1]], phase + 2.5, true),
    ...leg([hip[0] + 1, hip[1]], phase + 5.4, false),
    ...leg(shoulder, phase + 1.7, true),
    ...leg(hip, phase + 4.6, false),
    [49, 13.5 + bob * 0.7 - pitch * 0.5]
  ];
};

// prettier-ignore
const SIT: Pose = [
  [20, 33], [13, 37], [6, 35], [5.5, 28],
  [25, 30], [30.5, 24], [35.5, 20.5],
  [36, 22], [37.5, 29], [38, 35.7], [27, 31], [31, 35], [33, 35.7],
  [37.5, 22], [40.5, 29], [41.5, 35.7], [24, 31], [27, 35.4], [31, 35.7],
  [42.5, 11]
];

// prettier-ignore
const CATCH: Pose = [
  [14.5, 21], [8, 17], [9, 10], [14, 6],
  [19, 24], [28, 26.5], [36, 30],
  [38, 30], [44, 33.5], [50, 34.5], [21, 26], [24, 31], [20, 35.7],
  [37, 31], [43, 35.4], [49.5, 35.7], [18, 26], [21.5, 31], [17, 35.7],
  [44, 23]
];

/**
 * Something that pushes off from the ground to reach a height, and always falls. It runs in time and not along the way,
 * so nothing hangs in the air when the page stops.
 */
function createFall() {
  let height = 0;
  let rise = 0;
  return (seconds: number, push: number) => {
    if (height === 0) rise = Math.sqrt(2 * GRAVITY * push);
    rise -= GRAVITY * seconds;
    height = Math.max(0, height + rise * seconds);
    return height;
  };
}

/** The wool lies behind the cat. */
function createDrawing(stage: SVGElement) {
  const path = (d: string, colour: string, width: number) =>
    `<path d="${d}" stroke="var(--cat-${colour})" stroke-width="${width}"/>`;
  const wool =
    `<circle r="8.2" stroke="var(--cat-line)" stroke-width="1.5" fill="var(--cat-fill)"/>` +
    path("M-4 5Q1 5.4 5 2", "print", 3) +
    path(
      "M-7.6-2.6Q0-6.6 6.4-5M-8 1.4Q0-3.2 8-1.2M-6.4 5.2Q-1-.2 7.6 2.8M-2.2 7.8Q1 3 5.4 6M-3.4-7.4Q-6-3-5.6-1.6",
      "line",
      1.3
    );
  stage.innerHTML = `<g>${wool}</g><g></g>`;
  const [ball, cat] = stage.children as unknown as [SVGGElement, SVGGElement];
  return { ball, cat, draw: createCat(cat) };
}

/**
 * The wool follows the page softly, the cat hurries after it and sits when it rests. When the reader goes back, the cat
 * bats the wool over its back, turns around and runs after it.
 */
export function startReading(line: HTMLElement) {
  const article = line.parentElement?.parentElement;
  const stage = line.querySelector("svg");
  if (!article || !stage) return;

  const { ball, cat, draw } = createDrawing(stage);
  let frame = 0;
  let last = 0;
  let place = -1;
  /** Share of the text that the wool has passed. It takes a moment to catch up with the page. */
  let shown = -1;
  let phase = 0;
  /** 0 is running, 1 is sitting. */
  let rest = 1;
  /** 1 as soon as it has caught the wool. */
  let caught = 0;
  let isCaught = false;
  let quiet = 0;
  /** 1 to the end of the text, -1 back to its start. */
  let way = 1;
  /** The furthest the reader came on this way. */
  let furthest = 0;
  /** From 0 to 1 while the cat bats the wool and turns. */
  let swat = 1;
  /** How far the cat has to go, and how fast the wool follows the page: not at all in a turn, then more and more. */
  let lag = 0;
  let pull = 1;
  const hop = createFall();
  const jump = createFall();

  const update = (now: number) => {
    const { top, height } = article.getBoundingClientRect();
    const width = line.clientWidth;
    frame = 0;
    if (!width) return;
    const lane = parseFloat(getComputedStyle(line).top);
    const seconds = Math.min(now - last, 50) / 1000;
    last = now;

    // The text is read when its end comes into the window. In the calm version the cat stays at the start.
    const length = height - innerHeight + lane;
    const read = length > 0 && motion.matches ? clamp((lane - top) / length, 0, 1) : 0;
    // However fast the page moves: the wool waits for the cat and always lands right behind it. Then both hurry on.
    const wantsTurn = motion.matches && (furthest - read) * way * length > TURN;
    if (!motion.matches) {
      way = 1;
      swat = 1;
    } else if (swat < 1) swat = Math.min(1, swat + seconds / SWAT_SECONDS);
    else if (wantsTurn && lag < 8) {
      way = -way;
      furthest = read;
      swat = 0;
    }
    pull = wantsTurn || swat < 1 ? 0 : Math.min(1, pull + seconds / 0.6);
    furthest = way > 0 ? Math.max(furthest, read) : Math.min(furthest, read);
    const isLate = motion.matches && shown >= 0 && Math.abs(read - shown) * width > 0.2;
    const passed = shown;
    shown = isLate ? shown + (read - shown) * (1 - Math.exp(-seconds * 9 * pull)) : read;
    const radius = (WOOL[0] + (WOOL[1] - WOOL[0]) * shown) * scale;

    // The cat needs its room to the left of the wool, and on the way back to the right of it.
    const flight = clamp((swat - 0.14) / 0.62, 0, 1);
    const side = way > 0 ? flight : 1 - flight;
    const wool = radius + ROOM * scale * side + (width - 2 * radius - ROOM * scale) * shown;
    const isEnd = swat === 1 && (way > 0 ? shown > 0.995 : shown < 0.005);
    const gap = (isEnd ? CAUGHT : AHEAD) * scale + radius;
    const landing = wool + ROOM * scale * ((way > 0 ? 1 : 0) - side);
    const goal = way > 0 ? landing - gap : landing + gap - 2 * MIDDLE * scale;
    const isFirst = place < 0;
    const before = isFirst ? goal : place;
    const reach = goal - before;
    lag = Math.abs(reach);
    place = !motion.matches || Math.abs(reach) < 0.3 ? goal : before + reach * (1 - Math.exp(-seconds * 6));
    const step = place - before;
    const isRunning = motion.matches && Math.abs(reach) > 1.5;
    if (isRunning) {
      phase += (Math.min(Math.abs(step), 9) / scale) * 0.16;
      quiet = 0;
    } else {
      quiet += seconds;
    }
    const ease = 1 - Math.exp(-seconds * 9);
    // It waits a moment before it sits down, or it would twitch while someone scrolls slowly.
    const restGoal = quiet > 0.15 ? 1 : 0;
    // The last bit it takes in one leap.
    const caughtGoal = isEnd && Math.abs(reach) < 34 * scale ? 1 : 0;
    rest = isFirst || !motion.matches ? 1 : rest + (restGoal - rest) * ease;
    caught = !motion.matches ? caughtGoal : caught + (caughtGoal - caught) * ease;

    // They only push off while they are quick enough.
    const pace = (pixels: number) => (motion.matches ? Math.abs(pixels) / Math.max(seconds, 0.001) : 0);
    const hopped = hop(seconds, isLate ? HOP * Math.min(1, pace((shown - passed) * width) / HOP_SPEED) : 0);
    const isDue = Math.floor(place / JUMP_WAY) !== Math.floor(before / JUMP_WAY);
    const isLeaping = isDue && swat === 1 && pace(step) > JUMP_SPEED;
    const isCatching = motion.matches && caughtGoal === 1 && !isCaught && !isFirst;
    isCaught = caughtGoal === 1;
    const jumped = jump(seconds, isLeaping || isCatching ? JUMP : 0);
    ball.setAttribute(
      "transform",
      `translate(${wool.toFixed(2)} ${(40 - radius - Math.max(hopped, 4 * flight * (1 - flight) * SWAT_HEIGHT)).toFixed(2)}) rotate(${motion.matches ? (((wool / radius) * 180) / Math.PI).toFixed(1) : 0}) scale(${(radius / 9).toFixed(3)})`
    );
    cat.setAttribute(
      "transform",
      `translate(${place.toFixed(2)} ${(40 - 38 * scale - jumped).toFixed(2)}) scale(${scale})`
    );
    const { paw, body, head } = turning(swat);
    const run = blend(toRun(phase), toRun(STRETCHED), Math.min(1, jumped / 3));
    draw(blend(blend(blend(run, SIT, rest), CATCH, caught), SWAT, paw), way * body, way * head);

    const isMoving =
      isLate ||
      isRunning ||
      swat < 1 ||
      hopped + jumped > 0 ||
      quiet < 0.5 ||
      Math.abs(restGoal - rest) + Math.abs(caughtGoal - caught) > 0.01;
    frame = isMoving ? requestAnimationFrame(update) : 0;
  };
  const request = () => {
    if (frame) return;
    last = performance.now();
    quiet = 0;
    frame = requestAnimationFrame(update);
  };

  const follow = () => {
    if (motion.matches) request();
  };

  motion.addEventListener("change", request);
  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) addEventListener("scroll", follow, { passive: true });
    else removeEventListener("scroll", follow);
    request();
  }).observe(article);
  addEventListener("resize", request);
}
