/*
 * How the side projects look on /projects and on the home page. Titles, texts and links come from Craft
 * (see projects.ts), the values here are the fallback and everything Craft does not know.
 *
 * Every picture is a crop: `wide` and `phone` say where it lies in its tile, in pixels of the design. The tiles are
 * 916 and 452 px wide there, on the phone 342 and 165 px. On the page everything grows and shrinks with the tile.
 */
import type { PictureName } from "#lib/content/pictures.js";

export type Box = readonly [x: number, y: number, width: number, height: number, radius?: number];

export interface Layer {
  wide: Box;
  phone?: Box;
  /** A frame holds other layers, a picture is a file from src/assets/images. Of several pictures one shows at a time. */
  frame?: "phone" | "tablet" | "window" | "browser";
  /** What stands in the address bar of a browser. */
  address?: string;
  isDark?: boolean;
  picture?: PictureName | readonly PictureName[];
  inside?: readonly Layer[];
  /** Left out on small screens. */
  isWideOnly?: boolean;
}

/** One of several looks of a tile or card. */
export interface View {
  /** What the switch calls it. */
  name: string;
  /** Read out for the whole picture. */
  alt: string;
  layers?: readonly Layer[];
  /** What the pictures are called that a layer has to leaf through. */
  names?: readonly string[];
}

/** How many pictures there are to leaf through. */
export const countFrames = (layers: readonly Layer[] = []): number =>
  Math.max(1, ...layers.map(({ picture, inside }) => (Array.isArray(picture) ? picture.length : countFrames(inside))));

export interface Tile {
  isDark?: boolean;
  /** The light behind the devices, a token. */
  glow?: string;
  /** A tile that is drawn and reacts, see src/components/projects/Sunny*.astro. */
  drawing?: "aperture" | "exposure";
  views?: readonly View[];
  /** A switch chooses between the views, arrows leaf through the pictures of the open one. */
  switchLabel?: string;
  arrows?: string;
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
  /** Background of the dark tiles and the dark card, a token. Black without it. */
  ground?: string;
  /** The large tile first, then the two small ones. */
  tiles: readonly Tile[];
}

const round = (value: number) => Math.round(value * 100) / 100;
const scale = ([x, y, width, height, radius = 0]: Box, factor: number): Box => [
  round(x * factor),
  round(y * factor),
  round(width * factor),
  round(height * factor),
  round(radius * factor)
];

type Place = readonly [x: number, y: number, width: number];

/** A device with one screenshot, or several to leaf through. Its place says where and how wide it is. */
const device =
  (frame: "phone" | "tablet", outside: Box, screen: Box) =>
  (picture: Layer["picture"], wide: Place, phone: Place): Layer => {
    const place = ([x, y, width]: Place): Box => {
      const [, , w, h, radius] = scale(outside, width / outside[2]);
      return [x, y, w, h, radius];
    };
    return {
      frame,
      wide: place(wide),
      phone: place(phone),
      inside: [{ picture, wide: scale(screen, wide[2] / outside[2]), phone: scale(screen, phone[2] / outside[2]) }]
    };
  };

const iPhone = device("phone", [0, 0, 291, 607, 50.5], [10.5, 10.5, 270, 586, 40]);
const iPad = device("tablet", [0, 0, 895, 636, 36], [17.5, 17.5, 860, 601, 18]);

/** One view without a name, for tiles that have nothing to choose. */
const still = (...layers: Layer[]): Pick<Tile, "views"> => ({ views: [{ name: "", alt: "", layers }] });

/** Puts another picture first, so devices next to each other never show the same one. */
const from = (start: number, pictures: readonly PictureName[]) => [
  ...pictures.slice(start),
  ...pictures.slice(0, start)
];

const looks = (["paper-sky", "postcards", "top-plate", "iris"] as const).map((look) => `sunny16-${look}-main` as const);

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
        arrows: "Fieldbook screenshot",
        views: [
          {
            name: "Fieldbook",
            alt: "Fieldbook on iPad and iPhone",
            layers: [
              iPad(
                ["fieldbook-ipad", "fieldbook-padDusk", "fieldbook-padGate", "fieldbook-padSea"],
                [176, 56, 960],
                [72, 24, 460]
              ),
              iPhone(
                ["fieldbook-screenFilter", "fieldbook-screenPhoto", "fieldbook-screenShare", "fieldbook-screenStats"],
                [56, 150, 268],
                [20, 84, 132]
              )
            ]
          }
        ]
      },
      still(
        iPhone("fieldbook-screenGear", [216, 76, 232], [78, 52, 118]),
        iPhone("fieldbook-screenPhoto", [48, 32, 232], [14, 20, 118])
      ),
      still(iPhone("fieldbook-screenStats", [92, 36, 440], [30, 24, 210]))
    ]
  },
  {
    slug: "sunny16",
    title: "Sunny16",
    label: "Public beta",
    text: "A trusty old photo rule in your pocket.",
    url: "https://getsunny16.app",
    action: "Visit website",
    fill: "--fill-sunny",
    tiles: [
      {
        glow: "--glow-sunny",
        arrows: "Sunny16 look",
        views: [
          {
            name: "Looks",
            alt: "The four looks of Sunny16 on iPhone",
            names: ["Paper Sky", "Postcards", "Top Plate", "Iris"],
            layers: [
              iPhone(from(2, looks), [640, 176, 320], [226, 92, 158]),
              iPhone(from(1, looks), [372, 116, 320], [118, 60, 158]),
              iPhone(looks, [104, 56, 320], [10, 28, 158])
            ]
          }
        ]
      },
      { isDark: true, drawing: "aperture" },
      { isDark: true, drawing: "exposure" }
    ]
  },
  {
    slug: "casquette",
    title: "Casquette",
    label: "Open source",
    text: "A training dashboard for your Strava rides.",
    url: "https://casquette.es",
    action: "Visit website",
    fill: "--fill-casquette",
    ground: "--ground-casquette",
    tiles: [
      {
        isDark: true,
        glow: "--glow-casquette",
        arrows: "Casquette page",
        views: [
          {
            name: "Casquette",
            alt: "Casquette in a browser",
            names: ["Dashboard", "Ride", "Map"],
            layers: [
              {
                frame: "browser",
                address: "casquette.es",
                wide: [64, 64, 1000, 680, 18],
                phone: [24, 28, 440, 360, 14],
                inside: [
                  {
                    picture: ["casquette-dashboard", "casquette-ride", "casquette-map"],
                    wide: [0, 0, 1000, 625],
                    phone: [0, 0, 540, 337.5]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        isDark: true,
        glow: "--glow-casquette",
        ...still({
          frame: "window",
          wide: [48, 48, 640, 400, 16],
          phone: [16, 24, 260, 260, 12],
          inside: [{ picture: "casquette-streams", wide: [-214, -40, 1080, 675], phone: [-88, -18, 480, 300] }]
        })
      },
      {
        isDark: true,
        glow: "--glow-casquette",
        ...still(
          iPhone("casquette-phone-ride", [216, 76, 232], [78, 52, 118]),
          iPhone("casquette-phone-dashboard", [48, 32, 232], [14, 20, 118])
        )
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
        arrows: "Best Website Gallery page",
        views: [
          {
            name: "Website",
            alt: "Best Website Gallery in a browser",
            names: ["Start page", "Page of a website", "Links"],
            layers: [
              {
                frame: "browser",
                address: "bestwebsite.gallery",
                wide: [64, 64, 960, 700, 18],
                phone: [24, 28, 400, 340, 14],
                inside: [
                  {
                    picture: ["best-website-gallery-home", "best-website-gallery-site", "best-website-gallery-links"],
                    wide: [0, 0, 960, 900],
                    phone: [0, 0, 400, 375]
                  }
                ]
              }
            ]
          }
        ]
      },
      still({
        frame: "browser",
        address: "bestwebsite.gallery",
        wide: [40, 44, 640, 400, 14],
        phone: [16, 24, 260, 260, 10],
        inside: [
          { picture: "best-website-gallery-sites", wide: [-56, -408, 960, 900], phone: [-22, -161, 380, 356.25] }
        ]
      }),
      still(
        {
          frame: "window",
          wide: [150, 60, 620, 480, 14],
          phone: [62, 40, 310, 300, 12],
          inside: [
            { picture: "best-website-gallery-tags", wide: [-125, -56, 1000, 625], phone: [-39, -24, 420, 262.5] }
          ]
        },
        iPhone("best-website-gallery-phone", [40, 96, 210], [14, 44, 104])
      )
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
        glow: "--glow-orrery",
        switchLabel: "Orrery view",
        views: [
          {
            name: "Graph",
            alt: "Orrery, the content model as a graph",
            layers: [
              {
                frame: "browser",
                isDark: true,
                address: "Orrery",
                wide: [64, 64, 1000, 680, 18],
                phone: [24, 28, 440, 360, 14],
                inside: [
                  { picture: "orrery-banner-16x10", wide: [-800, -210, 1760, 1100], phone: [-380, -110, 860, 537.5] }
                ]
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
                wide: [64, 64, 1000, 680, 18],
                phone: [24, 28, 440, 360, 14],
                inside: [{ picture: "orrery-screenshot-layout", wide: [0, 0, 1000, 625], phone: [0, 0, 540, 337.5] }]
              }
            ]
          }
        ]
      },
      {
        isDark: true,
        glow: "--glow-orrery",
        ...still({
          frame: "browser",
          isDark: true,
          address: "Orrery",
          wide: [48, 44, 560, 400, 14],
          phone: [16, 24, 260, 260, 10],
          inside: [{ picture: "orrery-layout", wide: [0, -8, 1240, 839.6], phone: [0, -4, 600, 406.25] }]
        })
      },
      {
        isDark: true,
        glow: "--glow-orrery",
        ...still({
          frame: "window",
          isDark: true,
          wide: [-60, -40, 440, 312, 16],
          phone: [-20, -20, 160, 200, 12],
          inside: [{ picture: "orrery-layout", wide: [-320, -80, 1084.8, 734.5], phone: [-150, -32, 542.4, 367.3] }]
        })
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
        glow: "--glow-primer",
        switchLabel: "Primer view",
        views: [
          {
            name: "Presets",
            alt: "Primer, a list of presets and one of them open",
            layers: [
              {
                frame: "browser",
                address: "Primer",
                wide: [64, 56, 1000, 700, 18],
                phone: [24, 28, 440, 360, 14],
                inside: [{ picture: "primer-1-index", wide: [0, 0, 1000, 625], phone: [0, 0, 540, 337.5] }]
              },
              {
                frame: "window",
                wide: [400, 190, 640, 520, 18],
                phone: [120, 104, 330, 300, 12],
                inside: [{ picture: "primer-preset", wide: [0, 0, 768, 520], phone: [0, 0, 443, 300] }]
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
                wide: [64, 56, 1240, 800, 18],
                phone: [24, 28, 560, 372, 14],
                inside: [{ picture: "primer-2-new-entry-filled", wide: [0, 0, 1240, 775], phone: [0, 0, 560, 350] }]
              }
            ]
          }
        ]
      },
      {
        glow: "--glow-primer",
        ...still({
          frame: "window",
          wide: [-40, -40, 444, 316, 16],
          phone: [-12, -12, 168, 196, 12],
          inside: [{ picture: "primer-preset", wide: [-650, -60, 1100, 744.9], phone: [-242, -24, 412.4, 279.3] }]
        })
      },
      {
        glow: "--glow-primer",
        ...still({
          frame: "window",
          wide: [48, 48, 560, 360, 16],
          phone: [16, 24, 260, 260, 12],
          inside: [{ picture: "primer-preset", wide: [0, -50, 1000, 677.1], phone: [0, -26, 600, 406.3] }]
        })
      }
    ]
  }
];
