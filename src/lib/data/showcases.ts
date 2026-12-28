/*
 * How the side projects look on /projects and on the home page. Titles, texts and links come from Craft
 * (see projects.ts), the values here are the fallback and everything Craft does not know.
 *
 * Every picture is a crop: `wide` and `phone` say where it lies in its tile, in pixels of the design. The tiles are
 * 916 and 452 px wide there, on the phone 342 and 165 px. On the page everything grows and shrinks with the tile.
 */
export type Box = readonly [x: number, y: number, width: number, height: number, radius?: number];

export interface Layer {
  wide: Box;
  phone?: Box;
  /** A frame holds other layers, a picture is a file from src/assets/images. Of several pictures one shows at a time. */
  frame?: "device" | "window" | "pale";
  picture?: string | readonly string[];
  inside?: readonly Layer[];
  /** Left out on small screens. */
  isWideOnly?: boolean;
  /** Makes the layer a button that opens a picture of the card (home page only). */
  opens?: { step: number; label: string };
}

export interface Tile {
  isDark?: boolean;
  layers: readonly Layer[];
}

export interface Showcase {
  slug: string;
  title: string;
  label: string;
  text: string;
  url: string;
  /** Text of the button. */
  action: string;
  /** Background of the tiles, a token. */
  fill: string;
  /** The large tile first, then the two small ones. */
  tiles: readonly Tile[];
}

export const showcases: readonly Showcase[] = [
  {
    slug: "fieldbook",
    title: "Fieldbook",
    label: "Public beta",
    text: "Find your photos by camera, lens and place.",
    url: "https://getfieldbook.app",
    action: "Join the beta",
    fill: "--fill-fieldbook",
    tiles: [
      {
        layers: [
          {
            frame: "device",
            wide: [64, 64, 996, 707, 36],
            phone: [24, 32, 492, 350, 36],
            inside: [{ picture: "fieldbook-ipad", wide: [18, 18, 960, 671, 18], phone: [11, 11, 470, 328, 18] }]
          }
        ]
      },
      {
        layers: [
          {
            frame: "device",
            wide: [106, 40, 240, 497, 44],
            phone: [20, 24, 125, 257, 24],
            inside: [{ picture: "fieldbook-screenPhoto", wide: [10, 10, 220, 477, 34], phone: [6, 6, 113, 245, 18] }]
          }
        ]
      },
      {
        layers: [
          {
            frame: "device",
            wide: [106, 40, 240, 497, 44],
            phone: [20, 24, 125, 257, 24],
            inside: [{ picture: "fieldbook-screenYear", wide: [10, 10, 220, 477, 34], phone: [6, 6, 113, 245, 18] }]
          }
        ]
      }
    ]
  },
  {
    slug: "sunny16",
    title: "Sunny16",
    label: "Coming in January",
    text: "A trusty old photo rule in your pocket.",
    url: "https://getsunny16.app",
    action: "Visit website",
    fill: "--fill-sunny",
    tiles: [
      {
        layers: [
          {
            frame: "device",
            wide: [53, 70, 246, 511, 44],
            phone: [-72, 64, 152, 315.5, 29],
            inside: [{ picture: "sunny16-paper-sky-main", wide: [10, 10, 226, 491, 34], phone: [6, 6, 140, 303.5, 23] }]
          },
          {
            frame: "device",
            wide: [617, 70, 246, 511, 44],
            phone: [262, 64, 152, 315.5, 29],
            inside: [{ picture: "sunny16-iris-main", wide: [10, 10, 226, 491, 34], phone: [6, 6, 140, 303.5, 23] }]
          },
          {
            frame: "device",
            wide: [335, 70, 246, 511, 44],
            phone: [95, 32, 152, 315.5, 29],
            inside: [{ picture: "sunny16-postcards-main", wide: [10, 10, 226, 491, 34], phone: [6, 6, 140, 303.5, 23] }]
          }
        ]
      },
      {
        isDark: true,
        layers: [
          { picture: "sunny16-iris-main", wide: [-25.5, -156.7, 503, 1093.5], phone: [-48.3, -54.7, 261.6, 568.6] }
        ]
      },
      {
        isDark: true,
        layers: [
          { picture: "sunny16-top-plate-main", wide: [-13.9, -149.5, 479.8, 1043.1], phone: [-3.9, -1.4, 172.7, 375.5] }
        ]
      }
    ]
  },
  {
    slug: "best-website-gallery",
    title: "Best Website Gallery",
    label: "Website",
    text: "Hand-picked web design inspiration since 2008.",
    url: "https://bestwebsite.gallery",
    action: "Visit website",
    fill: "--fill-gallery",
    tiles: [
      {
        layers: [
          {
            frame: "window",
            wide: [64, 64, 788, 652, 16],
            phone: [24, 32, 400, 400, 16],
            inside: [{ picture: "best-website-gallery-home", wide: [0, 0, 788, 739], phone: [0, 0, 400, 375] }]
          }
        ]
      },
      {
        layers: [
          { picture: "best-website-gallery-home", wide: [-226, -50, 904, 847], phone: [-91.5, 29.1, 348, 326.1] },
          { frame: "pale", wide: [0, 0, 452, 34], phone: [0, 0, 165, 62] },
          { frame: "pale", wide: [0, 288, 452, 32], phone: [0, 159, 165, 61] }
        ]
      },
      {
        layers: [
          {
            frame: "window",
            wide: [40, 116, 620, 88, 12],
            phone: [16, 82, 310, 56, 12],
            inside: [
              { picture: "best-website-gallery-home", wide: [-849, -30, 1459, 1368], phone: [-424, -10, 730, 684] }
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "orrery",
    title: "Orrery",
    label: "Craft CMS plugin",
    text: "A live map of your Craft CMS content model.",
    url: "https://plugins.craftcms.com/orrery",
    action: "View in Plugin Store",
    fill: "--fill-orrery",
    tiles: [
      {
        isDark: true,
        layers: [{ picture: "orrery-banner-16x10", wide: [-640, -155, 1556, 972], phone: [-323, -56, 700, 437] }]
      },
      {
        isDark: true,
        layers: [{ picture: "orrery-layout", wide: [0, -85.7, 1496.3, 1013.1], phone: [0, -37.4, 897.8, 607.9] }]
      },
      {
        isDark: true,
        layers: [{ picture: "orrery-layout", wide: [-344.6, -118.6, 1084.8, 734.5], phone: [-172, -22, 542.4, 367.3] }]
      }
    ]
  },
  {
    slug: "primer",
    title: "Primer",
    label: "Craft CMS plugin",
    text: "Set the right defaults for your entries, if needed.",
    url: "https://plugins.craftcms.com/primer",
    action: "View in Plugin Store",
    fill: "--fill-primer",
    tiles: [
      {
        layers: [
          {
            frame: "window",
            wide: [64, 64, 1240, 652, 16],
            phone: [24, 32, 560, 350, 16],
            inside: [{ picture: "primer-2-new-entry-filled", wide: [0, 0, 1240, 775], phone: [0, 0, 560, 350] }]
          }
        ]
      },
      { layers: [{ picture: "primer-preset", wide: [-678, -77.5, 1130, 765.2], phone: [-247.4, -28, 412.4, 279.3] }] },
      { layers: [{ picture: "primer-preset", wide: [0, -71, 1130, 765.2], phone: [0, -28.6, 678, 459.1] }] }
    ]
  }
];
