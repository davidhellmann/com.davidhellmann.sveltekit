import { clamp } from "./env.js";

/*
 * The cat is a skeleton of points in a box of 64 x 40, it stands on y = 38. Every pose has the same points, so one
 * turns into the other. Each part is drawn twice: as a thick dark line and as a thinner light one on top of it. What
 * remains is the outline of all parts together.
 */
export type Point = readonly [x: number, y: number];
export type Pose = readonly Point[];

/** Places of the parts within a pose. */
const TAIL = 0;
const BODY = 4;
const LEGS = [7, 10, 13, 16] as const;
const SHOULDER = 6;
const HEAD = 19;
/** The head never gets further away from the shoulder, or it would come off in a turn. */
const NECK = 9;
const LINE = 1.5;
const OPEN = "M.4-.2v1.3M4.6-.2v1.3";
const CLOSED = "M-.7.5q1.1 1 2.2 0M3.5.5q1.1 1 2.2 0";

/** The cat turns around this middle. */
export const MIDDLE = 30;

/** Goes softly from 0 to 1 while the time passes from one moment to the other. */
export const between = (time: number, from: number, to: number) => {
  const share = clamp((time - from) / (to - from), 0, 1);
  return share * share * (3 - 2 * share);
};

/** 1 looks to the right, -1 to the left. The points move, so the lines keep their width. The head can go first. */
const turnTo = (pose: Pose, body: number, head: number): Pose => {
  const turned = pose.map(([x, y], i): Point => [MIDDLE + (x - MIDDLE) * (i === HEAD ? head : body), y]);
  const [shoulder] = turned[SHOULDER] ?? [0];
  return turned.map(([x, y], i): Point => (i === HEAD ? [clamp(x, shoulder - NECK, shoulder + NECK), y] : [x, y]));
};

export const blend = (from: Pose, to: Pose, share: number): Pose =>
  from.map(([x, y], i) => {
    const [toX, toY] = to[i] ?? [x, y];
    return [x + (toX - x) * share, y + (toY - y) * share];
  });

const toPath = (pose: Pose, at: number, count: number) => {
  const [start, ...rest] = pose.slice(at, at + count).map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`);
  return `M${start}${count === 4 ? "C" : "Q"}${rest.join(" ")}`;
};

/**
 * Puts the parts into the group, in the order of painting, and gives back what draws a pose. `body` and `head` say where
 * they look, `face` turns only the face: 1 looks ahead, 0 at the reader, as half way round. `isAwake` opens the eyes.
 */
export function createCat(cat: SVGElement) {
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
    `<g>${path("M-3 3Q1 5 4.6 2.6", "print", 2.4)}${path(OPEN, "line", 1.7)}${path("M2 2.4l.7.6.7-.6", "line", 1.1)}</g>`;
  cat.innerHTML = `${parts.map(({ width, colour }) => path("", colour, width)).join("")}<g>${head}</g>`;
  const skull = cat.lastElementChild;
  const looks = skull?.lastElementChild;
  const eyes = looks?.children[1];

  return (pose: Pose, body: number, head: number, face = Math.abs(head), isAwake = true) => {
    const turned = turnTo(pose, body, head);
    for (const [i, { at, count, dy }] of parts.entries()) {
      const element = cat.children[i] as SVGPathElement;
      element.setAttribute("d", toPath(turned, at, count));
      if (dy) element.setAttribute("transform", `translate(${1.2 * body} ${dy})`);
    }
    const [x, y] = turned[HEAD] ?? [0, 0];
    skull?.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${head < 0 ? -1 : 1} 1)`);
    looks?.setAttribute("transform", `translate(${((face - 1) * 2.4).toFixed(2)} 0)`);
    eyes?.setAttribute("d", isAwake ? OPEN : CLOSED);
  };
}
