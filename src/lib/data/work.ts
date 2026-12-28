/*
 * What Craft does not know about the projects yet: the opening sentence, the team, names of the screens and
 * which part of a screenshot the overview shows. Every value is optional, a new project works without an entry here.
 */

export interface WorkNote {
  /** The opening sentence: the first part stands in ink, the rest in grey. */
  lead?: string;
  text?: string;
  team?: string;
  /** File name of the screenshot in the large window, when it is not the main picture. */
  hero?: string;
  /** Screenshots that stay out, by file name. */
  hidden?: readonly string[];
  /** Names of the pages by file name. */
  screens?: Record<string, string>;
  /** Background and text of the phone status bar. */
  phoneBar?: readonly [background: string, text: string];
}

const leipzig = (number: string) => `rb-leipzig-website-relaunch-2017-image-${number}`;

export const workNotes: Record<string, WorkNote> = {
  "zahnarzt-wernitz": {
    text: "is the website of a dental practice. I designed and built it in 2023."
  },
  "rb-leipzig": {
    text: "relaunched its website in 2017. I worked on design and frontend at Red Bull Creative.",
    team: "Matthias, Stefan, Roland",
    hero: leipzig("02"),
    hidden: [leipzig("01"), "red-bull_die-roten-bullen-design-v1", "red-bull_die-roten-bullen-design-v2"],
    phoneBar: ["#dd013f", "#ffffff"],
    screens: Object.fromEntries(
      Object.entries({
        "02": "Home",
        "03": "News",
        "04": "Article",
        "05": "Videos",
        "06": "First team",
        "07": "Squad",
        "08": "Player",
        "09": "Fixtures",
        "10": "Training",
        "11": "Table",
        "12": "Matchday",
        "13": "Youth teams",
        "14": "Academy",
        "15": "Youth centre",
        "16": "About us",
        "17": "Club",
        "18": "Bulli",
        "19": "Football school",
        "20": "Emotions",
        "21": "Tickets",
        "22": "Fan clubs",
        "23": "Facts and figures",
        "24": "Ticket prices",
        "25": "Stadium tour",
        "26": "Hospitality"
      }).map(([number, name]) => [leipzig(number), name])
    )
  },
  "auto-raum-zeit-salzburg": {
    text: "needed a new website. I designed and built it in 2016.",
    phoneBar: ["#0b274f", "#ffffff"]
  },
  "red-bull-world": {
    text: "in Salzburg needed a website that works on every screen. I built it in 2016 at Red Bull Creative."
  },
  "hospitality-die-roten-bullen": {
    text: "is a small one-page site about VIP tickets and events at RB Leipzig. I designed and built it in 2016.",
    phoneBar: ["#0b1e46", "#ffffff"]
  },
  fanatic: {
    text: "relaunched its website for surfers in 2016. I worked on design and frontend at Fork Unstable Media."
  },
  "concept-schwarzkopf": {
    text: "is a pitch from 2010 that never went online. I designed it at nexum AG."
  },
  "best-website-gallery": {
    text: "collects the best websites. It is one of my largest side projects, online since 2008."
  },
  "best-website-gallery-2026": {
    text: "got a new design in 2026. I have run this gallery of hand-picked websites since 2008.",
    screens: {
      "best-website-gallery-2026-01-home": "Home",
      "best-website-gallery-2026-02-sites": "Sites",
      "best-website-gallery-2026-03-site-detail": "Site",
      "best-website-gallery-2026-04-links": "Links",
      "best-website-gallery-2026-05-tags": "Tags",
      "best-website-gallery-2026-06-mobile": "Home on a phone"
    }
  },
  "initiative-ich-kann-was": {
    text: "wanted a fresh look with little effort behind it. I worked on design and frontend at Fork Unstable Media."
  },
  millhaus: {
    text: "wanted a website in black and white. I designed and built it at Fork Unstable Media."
  },
  "home-on-earth": {
    text: "is about nature and beautiful things. I designed and built the website."
  },
  betterdoc: {
    text: "went online in 2013. I worked on the design and on parts of the frontend.",
    team: "Frank, Thomas"
  },
  "deutsches-obst-und-gemuse": {
    text: "got a website with earthy colours, wood and grass. I designed it as a freelancer in 2012.",
    team: "Christian, Indra"
  },
  stempelwiese: {
    text: "wanted a very feminine website, with pink in it. I designed and built it in 2011."
  }
};

/**
 * The small picture in the overview. The screenshot is laid out 620 px wide, `scale` shrinks it and `x`/`y` move the
 * interesting part into the frame. The second set is for the phone, where every picture has the same size.
 */
export interface WorkThumb {
  width: number;
  x: number;
  y: number;
  scale: number;
  phone: readonly [x: number, y: number, scale: number];
}

const fallback: WorkThumb = { width: 120, x: -107, y: -42, scale: 0.5371, phone: [-123, -45, 0.5371] };

const thumbs: Record<string, WorkThumb> = {
  "zahnarzt-wernitz": { width: 120, x: 0, y: -33, scale: 0.5371, phone: [-8, -33, 0.5371] },
  "rb-leipzig": { width: 150, x: -82, y: -42, scale: 0.5371, phone: [-113, -45, 0.5371] },
  "red-bull-world": { width: 88, x: -29, y: -23, scale: 0.4726, phone: [-29, -26, 0.4726] },
  "hospitality-die-roten-bullen": { width: 72, x: -54, y: -28, scale: 0.2903, phone: [-49.5, -33.5, 0.3016] },
  "auto-raum-zeit-salzburg": { width: 120, x: -107, y: -354, scale: 0.5371, phone: [-123, -357, 0.5371] },
  "home-on-earth": { width: 180, x: -99, y: -60, scale: 0.4839, phone: [-145, -63, 0.4839] },
  betterdoc: { width: 150, x: -52, y: -89, scale: 0.5371, phone: [-83, -92, 0.5371] },
  "deutsches-obst-und-gemuse": { width: 88, x: -103, y: -77, scale: 0.4726, phone: [-103, -80, 0.4726] },
  stempelwiese: { width: 72, x: -101, y: -10, scale: 0.2903, phone: [-98.3, -14.8, 0.3016] },
  fanatic: { width: 120, x: -107, y: -64, scale: 0.5371, phone: [-123, -67, 0.5371] },
  "initiative-ich-kann-was": { width: 180, x: -60, y: -18, scale: 0.4839, phone: [-106, -21, 0.4839] },
  millhaus: { width: 150, x: -92, y: -41, scale: 0.5371, phone: [-123, -44, 0.5371] },
  "concept-schwarzkopf": { width: 88, x: -88, y: -43, scale: 0.4726, phone: [-88, -46, 0.4726] },
  "best-website-gallery": { width: 72, x: -14, y: -54, scale: 0.2903, phone: [-7.9, -60.5, 0.3016] }
};

export const getWorkThumb = (slug: string | null | undefined): WorkThumb => thumbs[slug ?? ""] ?? fallback;
