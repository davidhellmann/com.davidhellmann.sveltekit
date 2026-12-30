/*
 * The project cards on the home page. Texts and screenshots come from Craft, this is what the cards show and
 * how they are operated.
 *
 * Sizes are pixels of the design. The stage for the pictures is 796 × 496 px, at the right and lower edge of a card
 * of 1296 × 560 px. All of them start at its left edge and are 836 px wide, so the cards share one grid and the right
 * edge cuts off just a little. At the bottom they run out of the card.
 */
import type { View } from "./showcases.js";

export interface DeckView<Picture = string> extends View<Picture> {
  /** Screens of an iPhone. They stand in a row that moves on by one phone per step, instead of any layers. */
  phones?: readonly Picture[];
  /** The one view the card shows up to 1000 px. */
  isTile?: boolean;
}

export interface DeckCard<Picture = string> {
  slug: string;
  /** Text of the link. */
  action: string;
  /** Leads to the website and not to the project on /projects. */
  isExternal?: boolean;
  hasNoLabel?: boolean;
  isDark?: boolean;
  /** The light behind the devices, a token. */
  glow?: string;
  /** One pixel of the design on phones, on a card of 342 px. */
  tileScale: number;
  /** A switch chooses between the views, arrows leaf through the open one. */
  switchLabel?: string;
  arrows?: string;
  views: readonly DeckView<Picture>[];
}

const WINDOW = [0, 0, 836, 640, 18] as const;
/** A page of 16:10 that fills the window. */
const PAGE = [0, 0, 836, 522.5] as const;

export const deck: readonly DeckCard[] = [
  {
    slug: "fieldbook",
    action: "More about Fieldbook",
    tileScale: 0.84,
    switchLabel: "Device",
    arrows: "Fieldbook screenshot",
    views: [
      {
        name: "iPhone",
        alt: "Fieldbook on iPhone",
        isTile: true,
        phones: ["filter", "photo", "gear", "stats", "select", "share", "camera", "activity", "review", "year"]
      },
      {
        name: "iPad",
        alt: "Fieldbook on iPad",
        layers: [
          {
            frame: "tablet",
            wide: [0, 0, 836, 594, 33.5],
            inside: [
              {
                picture: ["ipad", "ipad-dusk", "ipad-gate", "ipad-sea"],
                wide: [16.5, 16.5, 803, 561, 17]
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
    tileScale: 0.84,
    arrows: "Sunny16 look",
    views: [
      {
        name: "Looks",
        alt: "The four looks of Sunny16 on iPhone",
        isTile: true,
        phones: ["paper-sky", "top-plate", "iris", "postcards"],
        names: ["Paper Sky", "Top Plate", "Iris", "Postcards"]
      }
    ]
  },
  {
    slug: "casquette",
    action: "View project",
    isDark: true,
    glow: "--glow-casquette",
    tileScale: 0.8,
    switchLabel: "Casquette page",
    views: [
      {
        name: "Dashboard",
        alt: "Casquette, the dashboard with key figures and the fitness chart",
        isTile: true,
        layers: [
          {
            frame: "browser",
            address: "casquette.es",
            wide: WINDOW,
            phone: [0, 0, 428, 480, 17],
            inside: [{ picture: "dashboard", wide: PAGE, phone: [-136, 0, 768, 480] }]
          }
        ]
      },
      {
        name: "Ride",
        alt: "Casquette, a ride with its route coloured by power zone",
        layers: [
          {
            frame: "browser",
            address: "casquette.es",
            wide: WINDOW,
            inside: [{ picture: "ride", wide: PAGE }]
          }
        ]
      },
      {
        name: "Map",
        alt: "Casquette, all routes on one map",
        layers: [
          {
            frame: "browser",
            address: "casquette.es",
            wide: WINDOW,
            inside: [{ picture: "map", wide: PAGE }]
          }
        ]
      }
    ]
  },
  {
    slug: "orrery",
    action: "View project",
    isDark: true,
    glow: "--glow-orrery",
    tileScale: 0.8,
    switchLabel: "Orrery view",
    views: [
      {
        name: "Graph",
        alt: "Orrery, the content model as a graph",
        isTile: true,
        layers: [
          {
            frame: "browser",
            isDark: true,
            address: "Orrery",
            wide: WINDOW,
            phone: [0, 0, 440, 480, 18],
            inside: [{ picture: "graph", wide: [-690, -190, 1560, 975], phone: [-560, -170, 1240, 775] }]
          }
        ]
      },
      {
        name: "Layout",
        alt: "Orrery, the fields of an entry",
        layers: [
          {
            frame: "browser",
            isDark: true,
            address: "Orrery",
            wide: WINDOW,
            inside: [{ picture: "layout", wide: PAGE }]
          }
        ]
      }
    ]
  },
  {
    slug: "primer",
    action: "View project",
    glow: "--glow-primer",
    tileScale: 0.9,
    switchLabel: "Primer view",
    views: [
      {
        name: "Presets",
        alt: "Primer, a list of presets",
        isTile: true,
        layers: [
          {
            frame: "browser",
            address: "Primer",
            wide: WINDOW,
            isWideOnly: true,
            inside: [{ picture: "index", wide: PAGE }]
          },
          {
            frame: "window",
            wide: [340, 136, 496, 520, 18],
            phone: [0, 0, 419, 370, 16],
            inside: [
              {
                picture: "preset-slideout",
                wide: [-631, 0, 1400, 875],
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
            frame: "browser",
            address: "Primer",
            wide: WINDOW,
            inside: [{ picture: "new-entry", wide: PAGE }]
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
    tileScale: 0.8,
    views: [
      {
        name: "Website",
        alt: "Best Website Gallery, start page",
        isTile: true,
        layers: [
          {
            frame: "browser",
            address: "bestwebsite.gallery",
            wide: WINDOW,
            phone: [0, 0, 428, 480, 17],
            inside: [{ picture: "home", wide: [0, 0, 836, 783.75], phone: [0, 0, 428, 401] }]
          }
        ]
      }
    ]
  }
];
