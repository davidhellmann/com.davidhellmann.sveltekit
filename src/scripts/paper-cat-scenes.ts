import type { PoseName } from "./paper-cat-poses.js";

/**
 * After so many seconds a cat does something. `to` is its place in pixels, 0 to 160: further right hangs the quick menu.
 * `way` is where it looks, 1 to the right and -1 to the left. It turns its face to the reader unless it looks `ahead`.
 */
export type Step = readonly [at: number, cat: 0 | 1, pose: PoseName, to?: number, way?: 1 | -1, how?: "ahead" | "run"];

/** The light one and the dark one. */
const L = 0;
const D = 1;

/** One of them runs at the end of the page. The cats seldom do the same at the same time. */
// prettier-ignore
export const SCENES: readonly (readonly Step[])[] = [
  // Cuddle up
  [[0, L, "lie", 30, 1], [0.8, D, "back", 110, -1], [3.4, D, "stand", 68, -1, "ahead"], [5, D, "lie", 68, -1, "ahead"], [6, L, "sleep"], [9, D, "sleep"]],
  // Look at the footer
  [[0, L, "back", 20, 1], [0.8, D, "lie", 100, -1], [5, D, "back", 62, -1], [8.5, L, "sit", 20, 1, "ahead"], [11, L, "lie", 20, 1]],
  // Poke the one that sleeps
  [[0, L, "sleep", 40, 1], [0.9, D, "stand", 79, -1, "ahead"], [2.8, D, "sit", 79, -1, "ahead"], [3.8, D, "swat", 79, -1, "ahead"], [4.6, D, "sit", 79, -1, "ahead"], [4.8, L, "lie", 40, 1, "ahead"], [5.3, D, "sit", 79, 1], [7.4, L, "sleep"], [8.8, D, "swat", 79, -1, "ahead"], [9.7, D, "back", 79, 1], [9.9, L, "lie", 40, 1, "ahead"], [12, L, "sit", 40, 1, "ahead"]],
  // Wash
  [[0, D, "lie", 100, -1, "ahead"], [0.3, L, "sit", 10, 1], [1.4, L, "wash", 10, 1, "ahead"], [4.2, L, "sit", 10, 1], [5.4, L, "wash", 10, 1, "ahead"], [7.2, D, "sleep"], [8, L, "back", 10, 1]],
  // Sulk
  [[0, L, "sit", 36, -1, "ahead"], [0.7, D, "sit", 82, 1, "ahead"], [3, L, "sit", 36, 1, "ahead"], [5, L, "sit", 36, -1, "ahead"], [5.8, D, "sit", 82, -1, "ahead"], [7.6, L, "lie", 0, -1, "ahead"], [9.4, D, "back", 82, -1], [12, L, "sleep"]],
  // One walks around, the other one sits
  [[0, L, "back", 58, 1], [0.6, D, "stand", 160, 1, "ahead"], [3.4, D, "stand", 0, -1, "ahead"], [5.4, L, "sit", 58, 1, "ahead"], [6.9, L, "sit", 58, -1, "ahead"], [8.4, D, "stand", 120, 1, "ahead"], [9.6, L, "back", 58, 1], [12.4, D, "lie", 120, -1]],
  // Chase
  [[0, L, "stand", 60, 1, "ahead"], [0.9, D, "stand", 160, 1, "run"], [1.3, L, "stand", 108, 1, "run"], [2.6, L, "stand", 0, -1, "run"], [2.9, D, "stand", 54, -1, "run"], [4.6, L, "stand", 70, 1, "run"], [4.8, D, "stand", 130, 1, "run"], [6.2, L, "lie", 70, 1], [7, D, "sit", 130, 1], [8.6, D, "wash", 130, 1, "ahead"], [9, L, "sleep"], [11.4, D, "sit", 130, 1]],
  // Stretch
  [[0.2, L, "stretch", 6, 1, "ahead"], [0.6, D, "sit", 104, -1, "ahead"], [2.2, L, "stand", 6, 1], [3, L, "lie", 6, 1], [5.4, D, "stretch", 104, -1, "ahead"], [7.4, D, "back", 104, -1], [8.4, L, "sleep"]],
  // Stare at the reader
  [[0, L, "sit", 40, 1], [0.4, D, "stand", 150, 1, "ahead"], [3, D, "stand", 84, -1, "ahead"], [5.4, D, "sit", 84, -1], [9, L, "sit", 40, 1, "ahead"], [10, L, "lie", 40, 1], [13, D, "sit", 84, -1, "ahead"]],
  // Look over the edge
  [[0, L, "stand", 34, 1, "ahead"], [0.9, L, "peek", 34, 1, "ahead"], [0.6, D, "sit", 110, -1, "ahead"], [3.4, D, "stand", 88, -1, "ahead"], [4.4, D, "peek", 88, -1, "ahead"], [6, L, "sit", 34, 1, "ahead"], [8.4, D, "sit", 88, -1], [9.6, L, "peek", 34, 1, "ahead"], [11, D, "lie", 88, -1], [12.6, L, "sit", 34, 1]],
  // Beg
  [[0, D, "lie", 96, -1, "ahead"], [0.4, L, "sit", 30, 1], [1.6, L, "beg", 30, 1], [4.6, L, "sit", 30, 1], [5.6, L, "beg", 30, 1], [7.8, L, "lie", 30, 1], [8.8, D, "sit", 96, -1], [10, D, "beg", 96, -1], [12.4, D, "back", 96, -1], [13, L, "sleep"]]
];
