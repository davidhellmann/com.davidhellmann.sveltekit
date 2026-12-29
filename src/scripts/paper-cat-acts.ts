import type { PoseName } from "./paper-cat-poses.js";

/**
 * What a cat does and for how many seconds, counted from when it is there. Without a place it stays where it is, and it
 * only turns around when it has to. It turns its face to the reader unless it looks `ahead`.
 */
export type Act = readonly [
  pose: PoseName,
  seconds: number,
  how?: {
    /** `far`: some place away from the other one. `home`: where it came from. `end`: far right. A number: pixels from where both meet. */
    to?: "far" | "home" | "end" | number;
    way?: 1 | -1;
    ahead?: boolean;
    run?: boolean;
  }
];

const ahead = true;

/** What each of them does on its own. The first ones are walks. */
export const WALKS = 3;
export const SOLOS: readonly (readonly Act[])[] = [
  // Walks over slowly and back again
  [
    ["stand", 2.5, { to: "far", ahead }],
    ["stand", 1, { to: "home" }],
    ["back", 10]
  ],
  // Walks somewhere else and stays there
  [
    ["stand", 0.6, { to: "far", ahead }],
    ["sit", 6],
    ["lie", 9]
  ],
  [
    ["stand", 1.5, { to: "far" }],
    ["back", 12]
  ],
  // Naps
  [
    ["lie", 4],
    ["sleep", 17]
  ],
  // Washes
  [
    ["sit", 1.5, { ahead }],
    ["wash", 3, { ahead }],
    ["sit", 1.8],
    ["wash", 2.4, { ahead }],
    ["sit", 5]
  ],
  // Looks at the footer
  [["back", 15]],
  // Stretches
  [
    ["stretch", 1.9, { ahead }],
    ["stand", 1.2],
    ["lie", 10]
  ],
  // Begs
  [
    ["sit", 1.2],
    ["beg", 3.6],
    ["sit", 5]
  ],
  // Looks over the edge
  [
    ["stand", 0.8, { ahead }],
    ["peek", 5.5, { ahead }],
    ["sit", 6, { ahead }]
  ],
  // Stares at the reader
  [["sit", 11]]
];

/** What they do together, in rounds: the next one begins when both are done. The light one comes first. */
export const DUETS: readonly (readonly (readonly [readonly Act[], readonly Act[]])[])[] = [
  // Cuddle up
  [
    [[["lie", 1, { to: 0, way: 1 }]], [["stand", 0.5, { to: 38, way: -1, ahead }]]],
    [
      [
        ["lie", 2],
        ["sleep", 14]
      ],
      [
        ["lie", 4, { ahead }],
        ["sleep", 10]
      ]
    ]
  ],
  // Poke the one that sleeps
  [
    [[["sleep", 2, { to: 0, way: 1 }]], [["sit", 1, { to: 39, way: -1, ahead }]]],
    [
      [
        ["sleep", 0.8],
        ["lie", 3, { ahead }],
        ["sleep", 3]
      ],
      [
        ["swat", 0.8, { ahead }],
        ["sit", 5]
      ]
    ],
    [
      [
        ["sleep", 0.8],
        ["sit", 7, { ahead }]
      ],
      [
        ["swat", 0.9, { ahead }],
        ["back", 9]
      ]
    ]
  ],
  // Chase
  [
    [[["stand", 0.4, { to: 0, way: 1, ahead }]], [["stand", 0.2, { to: 60, way: 1, ahead }]]],
    [
      [
        ["stand", 0.5, { ahead }],
        ["stand", 0.3, { to: "end", run: true }],
        ["sit", 6]
      ],
      [
        ["stand", 0.2, { to: "end", run: true }],
        ["lie", 9]
      ]
    ]
  ]
];
