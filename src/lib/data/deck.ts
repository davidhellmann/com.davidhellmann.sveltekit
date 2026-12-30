/*
 * The project cards on the home page. Texts come from Craft, this is what the cards show and how they are operated.
 *
 * Sizes are pixels of the design. The stage for the pictures is 796 × 496 px, at the right and lower edge of a card
 * of 1296 × 560 px. All of them start at its left edge and are 836 px wide, so the cards share one grid and the right
 * edge cuts off just a little. At the bottom they run out of the card.
 */
import type { PictureName } from "#lib/content/pictures.js";
import type { View } from "./showcases.js";

export interface DeckView extends View {
  /** Screens of an iPhone. They stand in a row that moves on by one phone per step, instead of any layers. */
  phones?: readonly PictureName[];
  /** The one view the card shows up to 1000 px. */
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
  /** One pixel of the design on phones, on a card of 342 px. */
  tileScale: number;
  /** A switch chooses between the views, arrows leaf through the open one. */
  switchLabel?: string;
  arrows?: string;
  views: readonly DeckView[];
}

const WINDOW = [0, 0, 836, 640, 18] as const;
/** A page of 16:10 that fills the window. */
const PAGE = [0, 0, 836, 522.5] as const;

const shots = <Name extends string>(...names: Name[]) => names.map((name) => `fieldbook-screen${name}` as const);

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
        phones: shots("Filter", "Photo", "Gear", "Stats", "Select", "Share", "Camera", "Activity", "Review", "Year")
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
                picture: ["fieldbook-ipad", "fieldbook-padDusk", "fieldbook-padGate", "fieldbook-padSea"],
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
        phones: (["paper-sky", "top-plate", "iris", "postcards"] as const).map(
          (look) => `sunny16-${look}-main` as const
        ),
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
            inside: [{ picture: "casquette-dashboard", wide: PAGE, phone: [-136, 0, 768, 480] }]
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
            inside: [{ picture: "casquette-ride", wide: PAGE }]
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
            inside: [{ picture: "casquette-map", wide: PAGE }]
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
            inside: [{ picture: "orrery-banner-16x10", wide: [-690, -190, 1560, 975], phone: [-560, -170, 1240, 775] }]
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
            inside: [{ picture: "orrery-screenshot-layout", wide: PAGE }]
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
            inside: [{ picture: "primer-1-index", wide: PAGE }]
          },
          {
            frame: "window",
            wide: [340, 136, 496, 520, 18],
            phone: [0, 0, 419, 370, 16],
            inside: [
              {
                picture: "primer-3-preset-slideout",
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
            inside: [{ picture: "primer-2-new-entry-filled", wide: PAGE }]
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
            inside: [{ picture: "best-website-gallery-home", wide: [0, 0, 836, 783.75], phone: [0, 0, 428, 401] }]
          }
        ]
      }
    ]
  }
];
