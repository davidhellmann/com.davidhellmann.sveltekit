import { clamp, motion } from "./env.js";

/*
 * The cat is a skeleton of points in a box of 64 x 40, it stands on y = 38. Every pose has the same points, so one
 * turns into the other. Each part is drawn twice: as a thick dark line and as a thinner light one on top of it. What
 * remains is the outline of all parts together.
 */
type Point = readonly [x: number, y: number];
type Pose = readonly Point[];

/** Places of the parts within a pose. */
const TAIL = 0;
const BODY = 4;
const LEGS = [7, 10, 13, 16] as const;
const SHOULDER = 6;
const HEAD = 19;
/** The head never gets further away from the shoulder, or it would come off in a turn. */
const NECK = 9;
const LINE = 1.5;
/** Size of the wool at the start and at the end. */
const WOOL = [8, 5.5] as const;
/** Room for the cat behind the wool, and how far the wool is from its tail: while running and with a paw on it. */
const ROOM = 74;
const AHEAD = 66;
const CAUGHT = 51;
/** The cat turns around this middle. */
const MIDDLE = 30;
/** Back on the page by so many pixels, and the cat bats the wool over its back. How long that takes and how high it flies. */
const TURN = 40;
const SWAT_SECONDS = 0.7;
const SWAT_HEIGHT = 27;
/** Size of the drawing on the page. */
const scale = 0.68;
/** While it runs, the cat jumps after so many units of its way, for so many units. The wool hops all the time. */
const JUMP = [420, 75] as const;
const HOP = 26;

const leg = ([x, y]: Point, phase: number, isFront: boolean): Point[] => {
  // On the ground a paw moves back, through the air it comes forward again.
  const lift = Math.max(0, -Math.sin(phase));
  const foot: Point = [x + (isFront ? 2 : -1) + Math.cos(phase) * 9.5, 35.7 - lift * 6];
  const bend = isFront ? -1.6 - lift * 1.5 : 2.2 + lift * 2;
  return [[x, y + 1], [(x + foot[0]) / 2 + bend, (y + foot[1]) / 2 + 0.5], foot];
};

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

/** Low at the back, one paw up. */
// prettier-ignore
const SWAT: Pose = [
  [17, 30], [10, 35], [4, 31], [3.5, 24],
  [22, 28], [29, 25], [36.5, 21.5],
  [36, 22], [39.5, 29], [40, 35.7], [24, 30], [28, 34], [26, 35.7],
  [38, 21], [47, 20], [51.5, 12], [21, 30], [25, 34], [22, 35.7],
  [42.5, 12.5]
];

/** Goes softly from 0 to 1 while the time passes from one moment to the other. */
const between = (time: number, from: number, to: number) => {
  const share = clamp((time - from) / (to - from), 0, 1);
  return share * share * (3 - 2 * share);
};

/** 1 looks to the right, -1 to the left. The points move, so the lines keep their width. The head can go first. */
const turnTo = (pose: Pose, body: number, head: number): Pose => {
  const turned = pose.map(([x, y], i): Point => [MIDDLE + (x - MIDDLE) * (i === HEAD ? head : body), y]);
  const [shoulder] = turned[SHOULDER] ?? [0];
  return turned.map(([x, y], i): Point => (i === HEAD ? [clamp(x, shoulder - NECK, shoulder + NECK), y] : [x, y]));
};

const blend = (from: Pose, to: Pose, share: number): Pose =>
  from.map(([x, y], i) => {
    const [toX, toY] = to[i] ?? [x, y];
    return [x + (toX - x) * share, y + (toY - y) * share];
  });

const toPath = (pose: Pose, at: number, count: number) => {
  const [start, ...rest] = pose.slice(at, at + count).map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`);
  return `M${start}${count === 4 ? "C" : "Q"}${rest.join(" ")}`;
};

/** Both groups with their paths. The order is the order of painting. */
function createDrawing(stage: SVGElement) {
  const path = (d: string, colour: string, width: number, fill = "none") =>
    `<path d="${d}" stroke="var(--cat-${colour})" stroke-width="${width}" fill="${fill}"/>`;
  const parts: { at: number; count: number; width: number; colour: string; dy?: number }[] = [];
  const add = (at: number, count: number, width: number, fill: string) => ({
    line: { at, count, width, colour: "line" },
    fill: { at, count, width: width - 2 * LINE, colour: fill }
  });
  const [farFront, farBack, front, back] = LEGS;
  for (const at of [farFront, farBack]) {
    const { line, fill } = add(at, 3, 5, "print");
    parts.push(line, fill);
  }
  const near = [
    add(TAIL, 4, 4.6, "fill"),
    add(BODY, 3, 13, "fill"),
    add(front, 3, 5.4, "fill"),
    add(back, 3, 5.4, "fill")
  ];
  parts.push(...near.map(({ line }) => line), ...near.map(({ fill }) => fill));
  parts.push({ at: BODY, count: 3, width: 5, colour: "print", dy: 2.2 });

  const head =
    path("M-6 1L-5.4-7.2-1.4-4.6Q.6-5 2.4-4.6L6-7.2 6.8 0Q7.4 5.6.6 5.8-6 5.8-6 1Z", "line", LINE, "var(--cat-fill)") +
    `<g>${path("M-3 3Q1 5 4.6 2.6", "print", 2.4)}${path("M.4-.2v1.3M4.6-.2v1.3", "line", 1.7)}${path("M2 2.4l.7.6.7-.6", "line", 1.1)}</g>`;
  const wool =
    `<circle r="8.2" stroke="var(--cat-line)" stroke-width="1.5" fill="var(--cat-fill)"/>` +
    path("M-4 5Q1 5.4 5 2", "print", 3) +
    path(
      "M-7.6-2.6Q0-6.6 6.4-5M-8 1.4Q0-3.2 8-1.2M-6.4 5.2Q-1-.2 7.6 2.8M-2.2 7.8Q1 3 5.4 6M-3.4-7.4Q-6-3-5.6-1.6",
      "line",
      1.3
    );
  stage.innerHTML = `<g>${wool}</g><g>${parts.map(({ width, colour }) => path("", colour, width)).join("")}<g>${head}</g></g>`;

  const [ball, cat] = stage.children as unknown as [SVGGElement, SVGGElement];
  return {
    ball,
    cat,
    draw(pose: Pose, body: number, head: number) {
      const turned = turnTo(pose, body, head);
      for (const [i, { at, count, dy }] of parts.entries()) {
        const element = cat.children[i] as SVGPathElement;
        element.setAttribute("d", toPath(turned, at, count));
        if (dy) element.setAttribute("transform", `translate(${1.2 * body} ${dy})`);
      }
      const [x, y] = turned[HEAD] ?? [0, 0];
      const skull = cat.lastElementChild;
      skull?.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${head < 0 ? -1 : 1} 1)`);
      // Half way round the face looks at the reader.
      skull?.lastElementChild?.setAttribute("transform", `translate(${((Math.abs(head) - 1) * 2.4).toFixed(2)} 0)`);
    }
  };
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

    const hop = Math.abs(Math.sin(wool / (HOP * scale))) * 9 * scale * (1 - rest);
    ball.setAttribute(
      "transform",
      `translate(${wool.toFixed(2)} ${(40 - radius - Math.max(hop, 4 * flight * (1 - flight) * SWAT_HEIGHT)).toFixed(2)}) rotate(${motion.matches ? (((wool / radius) * 180) / Math.PI).toFixed(1) : 0}) scale(${(radius / 9).toFixed(3)})`
    );
    const jump = ((place / scale) % JUMP[0]) / JUMP[1];
    const leap = Math.max(
      jump < 1 && swat === 1 ? Math.sin(jump * Math.PI) * 10 * (1 - rest) : 0,
      Math.sin(caught * Math.PI) * 10
    );
    cat.setAttribute(
      "transform",
      `translate(${place.toFixed(2)} ${(40 - (38 + leap) * scale).toFixed(2)}) scale(${scale})`
    );
    const paw = between(swat, 0, 0.18) * (1 - between(swat, 0.35, 0.75));
    const look = (from: number, to: number) => way * (2 * between(swat, from, to) - 1);
    draw(blend(blend(blend(toRun(phase), SIT, rest), CATCH, caught), SWAT, paw), look(0.32, 0.85), look(0.22, 0.7));

    const isMoving =
      isLate ||
      isRunning ||
      swat < 1 ||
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
