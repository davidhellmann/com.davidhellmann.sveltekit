/*
 * The project cards on the home page. Texts come from Craft, this is what the cards show and how they are operated.
 *
 * Sizes are pixels of the design. The stage for the pictures is 736 × 496 px, at the right and lower edge of a card
 * of 1296 × 560 px. Devices and windows are larger than that and run out of the card.
 */
import type { Layer } from "./showcases.js";

export interface DeckView {
  /** What the switch calls it. */
  name: string;
  /** Read out for the whole picture. */
  alt: string;
  /** Screens of an iPhone. They stand in a row that moves on by one phone per step. */
  phones?: readonly string[];
  /** What the phones are called, if the card says so. */
  names?: readonly string[];
  /** Everything that is not a row of phones. */
  layers?: readonly Layer[];
  /** How many pictures a layer has to leaf through. */
  frames?: number;
  /** Fades out towards the text and fills the full height. */
  isFaded?: boolean;
  /** The one view a small tile shows. */
  isTile?: boolean;
}

export interface DeckCard {
  slug: string;
  /** Text of the link. */
  action: string;
  /** Leads to the website and not to the project on /projects. */
  isExternal?: boolean;
  hasNoLabel?: boolean;
  isDark?: boolean;
  /** The light behind the devices, a token. */
  glow?: string;
  /** One pixel of the design in the small tile. */
  tileScale: number;
  /** A switch chooses between the views, arrows leaf through the open one. */
  switchLabel?: string;
  arrows?: string;
  views: readonly DeckView[];
}

const shots = (...names: string[]) => names.map((name) => `fieldbook-screen${name}`);

export const deck: readonly DeckCard[] = [
  {
    slug: "fieldbook",
    action: "More about Fieldbook",
    tileScale: 0.76,
    switchLabel: "Device",
    arrows: "Fieldbook screenshot",
    views: [
      {
        name: "iPhone",
        alt: "Fieldbook on iPhone",
        isTile: true,
        phones: shots("Filter", "Photo", "Gear", "Stats", "Select", "Share", "Camera", "Activity", "Review", "Year")
      },
      {
        name: "iPad",
        alt: "Fieldbook on iPad",
        frames: 4,
        layers: [
          {
            frame: "tablet",
            wide: [40, 0, 895, 636, 36],
            inside: [
              {
                picture: ["fieldbook-ipad", "fieldbook-padDusk", "fieldbook-padGate", "fieldbook-padSea"],
                wide: [17.5, 17.5, 860, 601, 18]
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
    glow: "--glow-sunny",
    tileScale: 0.42,
    arrows: "Sunny16 look",
    views: [
      {
        name: "Looks",
        alt: "The four looks of Sunny16 on iPhone",
        isTile: true,
        phones: ["paper-sky", "top-plate", "iris", "postcards"].map((look) => `sunny16-${look}-main`),
        names: ["Paper Sky", "Top Plate", "Iris", "Postcards"]
      }
    ]
  },
  {
    slug: "orrery",
    action: "View project",
    isDark: true,
    glow: "--glow-orrery",
    tileScale: 0.6,
    switchLabel: "Orrery view",
    views: [
      {
        name: "Graph",
        alt: "Orrery, the content model as a graph",
        isFaded: true,
        isTile: true,
        layers: [{ picture: "orrery-banner-16x10", wide: [-726, -200, 1613, 1008], phone: [-940, -300, 1613, 1008] }]
      },
      {
        name: "Layout",
        alt: "Orrery, the fields of an entry",
        layers: [
          {
            frame: "window",
            wide: [40, 0, 1040, 650, 18],
            inside: [{ picture: "orrery-screenshot-layout", wide: [0, 0, 1040, 650] }]
          }
        ]
      }
    ]
  },
  {
    slug: "primer",
    action: "View project",
    glow: "--glow-primer",
    tileScale: 0.62,
    switchLabel: "Primer view",
    views: [
      {
        name: "Presets",
        alt: "Primer, a list of presets",
        isTile: true,
        layers: [
          {
            frame: "window",
            wide: [0, -8, 960, 600, 18],
            isWideOnly: true,
            inside: [{ picture: "primer-1-index", wide: [0, 0, 960, 600] }]
          },
          {
            frame: "window",
            wide: [240, 88, 640, 520, 18],
            phone: [0, 0, 419, 370, 16],
            inside: [
              {
                picture: "primer-3-preset-slideout",
                wide: [-677, 0, 1500, 937.5],
                phone: [-573, 0, 1273, 795]
              }
            ]
          }
        ]
      },
      {
        name: "New entry",
        alt: "Primer, a new entry with its defaults",
        layers: [
          {
            frame: "window",
            wide: [40, 0, 960, 600, 18],
            inside: [{ picture: "primer-2-new-entry-filled", wide: [0, 0, 960, 600] }]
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
        isTile: true,
        layers: [
          {
            frame: "window",
            wide: [40, 0, 780, 732, 18],
            phone: [0, 0, 428, 480, 17],
            inside: [{ picture: "best-website-gallery-home", wide: [0, 0, 780, 731], phone: [0, 0, 428, 401] }]
          }
        ]
      }
    ]
  }
];
