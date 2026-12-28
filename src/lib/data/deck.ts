/*
 * The project cards on the home page. Texts come from Craft, this is what the cards show and how they are operated.
 *
 * Sizes are pixels of the design, for a card of 1296 px on wide screens and for the small tiles below 1000 px (`phone`).
 */
import type { Layer } from "./showcases.js";

export interface DeckView {
  /** What the switch calls it. */
  name: string;
  /** Read out for the whole picture. */
  alt: string;
  size: readonly [width: number, height: number];
  /** Distance to the right edge of the card. */
  right: number;
  /** Distance to the top. Without it the view is centred. */
  top?: number;
  /** Fades out towards the text and fills the full height. */
  isFaded?: boolean;
  /** How many pictures there are to leaf through, and what they are called. */
  frames?: number;
  frameNames?: readonly string[];
  /** The one view a tile shows. */
  tile?: { size: readonly [width: number, height: number]; isLeft?: boolean };
  layers: readonly Layer[];
}

export interface DeckCard {
  slug: string;
  /** Text of the link. */
  action: string;
  /** Leads to the website and not to the project on /projects. */
  isExternal?: boolean;
  hasNoLabel?: boolean;
  isDark?: boolean;
  /** One pixel of the design in the small tile. */
  tileScale: number;
  /** A switch chooses between the views, arrows leaf through pictures. `all` leafs through the views as well. */
  switchLabel?: string;
  arrows?: { subject: string; range: "view" | "all" };
  /** The view that is open at first. */
  start?: number;
  views: readonly DeckView[];
}

const phone = (
  x: number,
  pictures: readonly string[],
  tile?: Pick<Layer, "phone"> & { inside: Layer["phone"] }
): Layer => ({
  frame: "device",
  wide: [x, 0, 221, 464, 32],
  phone: tile?.phone,
  isWideOnly: !tile,
  inside: [{ picture: pictures, wide: [7, 7, 207, 450, 26], phone: tile?.inside }]
});

const shots = (...names: string[]) => names.map((name) => `fieldbook-screen${name}`);
const looks = ["paper-sky", "top-plate", "iris", "postcards"];

const look = (step: number, label: string, wide: Layer["wide"], crop: Layer["wide"]): Layer => ({
  opens: { step, label: `Show ${label}` },
  wide,
  inside: [{ picture: `sunny16-${looks[step - 1]}-main`, wide: crop }]
});

export const deck: readonly DeckCard[] = [
  {
    slug: "fieldbook",
    action: "More about Fieldbook",
    tileScale: 1.2,
    switchLabel: "Device",
    arrows: { subject: "Fieldbook screenshot", range: "view" },
    start: 1,
    views: [
      {
        name: "iPhone",
        alt: "Fieldbook on iPhone",
        size: [466, 464],
        right: 120,
        frames: 5,
        tile: { size: [206, 430] },
        layers: [
          phone(0, shots("Filter", "Gear", "Select", "Camera", "Review"), {
            phone: [0, 0, 206, 430, 27.5],
            inside: [5.8, 5.8, 194.4, 418.4, 22.5]
          }),
          phone(245, shots("Photo", "Stats", "Share", "Activity", "Year"))
        ]
      },
      {
        name: "iPad",
        alt: "Fieldbook on iPad",
        size: [652, 464],
        right: 48,
        frames: 4,
        layers: [
          {
            frame: "device",
            wide: [0, 0, 652, 464, 26],
            inside: [
              {
                picture: ["fieldbook-ipad", "fieldbook-padDusk", "fieldbook-padGate", "fieldbook-padSea"],
                wide: [14, 14, 624, 436, 13]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "sunny16",
    action: "View project",
    tileScale: 0.62,
    arrows: { subject: "Sunny16 look", range: "all" },
    views: [
      {
        name: "Four looks",
        alt: "The four looks of Sunny16",
        size: [645, 464],
        right: 48,
        layers: [
          look(1, "Paper Sky", [0, 0, 295, 464], [-1, -34, 297, 646]),
          look(2, "Top Plate", [303, 1, 342, 218], [0, -91, 342, 745]),
          look(3, "Iris", [303, 227, 166, 235], [-65, -94, 296, 644]),
          look(4, "Postcards", [477, 227, 166, 235], [-124, -146, 387, 841])
        ]
      },
      {
        name: "Looks",
        alt: "Sunny16 on iPhone, with its settings",
        size: [466, 464],
        right: 120,
        frames: 4,
        frameNames: ["Paper Sky", "Top Plate", "Iris", "Postcards"],
        tile: { size: [206, 430] },
        layers: [
          phone(
            0,
            looks.map((name) => `sunny16-${name}-main`),
            { phone: [0, 0, 206, 430, 35], inside: [6.5, 6.5, 193, 417, 29] }
          ),
          phone(
            245,
            looks.map((name) => `sunny16-${name}-settings`)
          )
        ]
      }
    ]
  },
  {
    slug: "orrery",
    action: "View project",
    isDark: true,
    tileScale: 0.6,
    switchLabel: "Orrery view",
    views: [
      {
        name: "Graph",
        alt: "Orrery, the content model as a graph",
        size: [748, 560],
        right: 0,
        top: 0,
        isFaded: true,
        tile: { size: [440, 560] },
        layers: [{ picture: "orrery-banner-16x10", wide: [-726, -200, 1613, 1008], phone: [-872, -300, 1613, 1008] }]
      },
      {
        name: "Layout",
        alt: "Orrery, the fields of an entry",
        size: [748, 560],
        right: 0,
        top: 0,
        isFaded: true,
        layers: [{ picture: "orrery-screenshot-layout", wide: [-254, -46, 1400, 875] }]
      }
    ]
  },
  {
    slug: "primer",
    action: "View project",
    tileScale: 0.62,
    switchLabel: "Primer view",
    views: [
      {
        name: "Presets",
        alt: "Primer, a list of presets",
        size: [650, 422],
        right: 48,
        tile: { size: [419, 370], isLeft: true },
        layers: [
          {
            frame: "window",
            wide: [0, 0, 632, 337, 16],
            isWideOnly: true,
            inside: [{ picture: "primer-1-index", wide: [-177, -83, 1131, 707] }]
          },
          {
            frame: "window",
            wide: [231, 52, 419, 370, 16],
            phone: [0, 0, 419, 370, 16],
            inside: [{ picture: "primer-3-preset-slideout", wide: [-573, 0, 1273, 795] }]
          }
        ]
      },
      {
        name: "New entry",
        alt: "Primer, a new entry with its defaults",
        size: [650, 422],
        right: 48,
        layers: [
          {
            frame: "window",
            wide: [0, 0, 650, 422, 16],
            inside: [{ picture: "primer-2-new-entry-filled", wide: [-160, -36, 1069, 668] }]
          }
        ]
      }
    ]
  },
  {
    slug: "best-website-gallery",
    action: "Visit website",
    isExternal: true,
    hasNoLabel: true,
    tileScale: 0.46,
    views: [
      {
        name: "Website",
        alt: "Best Website Gallery, start page",
        size: [648, 560],
        right: 48,
        top: 48,
        tile: { size: [302, 400] },
        layers: [
          {
            frame: "window",
            wide: [0, 0, 648, 680, 16],
            phone: [0, 0, 302, 480, 17],
            inside: [{ picture: "best-website-gallery-home", wide: [0, 0, 648, 608], phone: [-63, 0, 428, 401] }]
          }
        ]
      }
    ]
  }
];
