import type { Point, Pose } from "./cat.js";

export type PoseName = "stand" | "lie" | "sleep" | "sit" | "wash" | "swat" | "stretch" | "peek" | "back" | "beg";

// prettier-ignore
const lie = (sway: number, sleep: number): Pose => [
  [13, 31], [2, 31], [5.5 - sway * 1.2, 49], [9 + sway * 4.5, 60 - Math.abs(sway)],
  [16, 30.5], [26, 28], [37, 31],
  [36, 32], [45, 34], [54, 35.4], [18, 33], [21, 35.6], [26, 35.7],
  [37, 32], [43, 35.6], [51, 35.7], [17, 33], [21, 35.8], [27, 35.7],
  [43 + 3 * sleep, 20 + 8.6 * sleep]
];

// prettier-ignore
const sit = (sway: number, elbow: Point, paw: Point, head: Point): Pose => [
  [20, 33], [11, 34], [7 - sway, 46], [10 + sway * 4, 56],
  [25, 30], [30.5, 24], [35.5, 20.5],
  [36, 22], [37.5, 29], [38, 35.7], [27, 31], [31, 35], [33, 35.7],
  [37.5, 22], elbow, paw, [24, 31], [27, 35.4], [31, 35.7],
  head
];

/** What a cat can do on the edge of the paper. `sway` moves the tail from -1 to 1, `time` everything else. */
// prettier-ignore
export const POSES: Record<PoseName, (sway: number, time: number) => Pose> = {
  stand: (sway) => [
    [15, 21], [7, 20.5], [9.5 - sway * 1.5, 11], [7 + sway * 4, 2 + Math.abs(sway)],
    [19, 23.5], [30, 21.5], [41, 22],
    [40, 23], [43, 29.5], [44, 35.7], [20, 24], [25, 30], [23.5, 35.7],
    [41, 23], [40.5, 29.5], [39.5, 35.7], [19, 24], [21, 30.5], [17.5, 35.7],
    [48, 13]
  ],
  lie: (sway) => lie(sway, 0),
  sleep: (sway, time) => lie(sway * 0.5, 1 + 0.05 * Math.sin(time * 2)),
  sit: (sway) => sit(sway, [40.5, 29], [41.5, 35.7], [42.5, 11]),
  wash: (sway, time) => {
    const lick = Math.sin(time * 9);
    return sit(sway, [47, 25], [47.5 - lick, 15.5 + lick * 2.4], [43, 11.5 + lick * 0.9]);
  },
  /** Bats at the other one. */
  swat: (_, time) => {
    const bat = Math.sin(time * 14);
    return [
      [17, 30], [10, 35], [4, 31], [3.5, 24],
      [22, 28], [29, 25], [36.5, 21.5],
      [36, 22], [39.5, 29], [40, 35.7], [24, 30], [28, 34], [26, 35.7],
      [38, 21], [47, 22 + bat * 2], [52.5, 19 + bat * 7], [21, 30], [25, 34], [22, 35.7],
      [42.5, 12.5]
    ];
  },
  stretch: (sway) => [
    [16, 19], [9, 16], [9, 9], [12 + sway * 3, 2],
    [20, 22], [31, 27.5], [41, 31],
    [40, 32], [47, 35], [55, 35.7], [21, 23], [25, 30], [23, 35.7],
    [41, 32], [47, 35.4], [53, 35.7], [20, 23], [22, 30], [18.5, 35.7],
    [49.5, 27]
  ],
  /** The head hangs over the edge. */
  peek: (sway) => [
    [15, 24], [7, 23], [8, 14], [7 + sway * 4, 6],
    [19, 26], [30, 27.5], [41, 31],
    [40, 31], [44, 34], [47, 35.7], [20, 27], [25, 32], [23.5, 35.7],
    [41, 32], [42, 35], [45, 35.7], [19, 27], [21, 32], [17.5, 35.7],
    [50, 40]
  ],
  /** Sits there seen from behind, the tail over the edge. */
  back: (sway) => [
    [30, 34], [30, 42], [29 - sway * 3, 50], [30 + sway * 8, 57 - Math.abs(sway) * 2],
    [30, 30], [30, 26], [30, 21.5],
    [30, 30], [30, 32], [30, 34], [30, 30], [30, 32], [30, 34],
    [33, 29.5], [38, 33], [34.5, 35.7], [27, 29.5], [22, 33], [25.5, 35.7],
    [30, 11.5]
  ],
  /** Up on its hind legs. */
  beg: (sway, time) => {
    const wave = Math.sin(time * 7) * 1.6;
    return [
      [20, 33], [11, 34], [7 - sway, 46], [10 + sway * 4, 56],
      [24.5, 29.5], [25.5, 22], [29 + sway * 0.6, 13.5],
      [30, 15], [36, 18], [38.5, 14 - wave], [26, 31], [31, 34], [34, 35.7],
      [30, 16.5], [36, 21], [38, 17 + wave], [24, 31], [28, 35], [31, 35.7],
      [32.5 + sway * 0.8, 3.5]
    ];
  }
};
