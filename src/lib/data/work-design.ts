export type WorkEdge = "straight" | "slope" | "teeth";

/** Images are named by their file name in Craft, which survives re-ordering. */
export type WorkDesignBlock =
  | { type: "passage"; image: string; /** Where the excerpt ends, in percent of the page height. */ until?: number }
  | { type: "statement"; title: string; lead?: string; image?: string }
  | { type: "comparison"; title: string; images: { file: string; caption?: string }[] }
  | { type: "phones"; title: string; images: string[] };

export type WorkDesign = {
  primary: string;
  accent: string;
  edge: WorkEdge;
  blocks: WorkDesignBlock[];
};

const leipzig = (name: string) => `rb-leipzig-website-relaunch-2017-image-${name}.jpg`;

/**
 * Placeholder until these fields exist in Craft. Only what Craft does not know yet belongs here:
 * running text, colours, facts and images still come from the entry. The page only calls
 * `getWorkDesign()`, so moving to the CMS means replacing its body.
 */
const designs: Record<string, WorkDesign> = {
  "rb-leipzig": {
    primary: "#03122d",
    accent: "#ff0037",
    edge: "slope",
    blocks: [
      { type: "passage", image: leipzig("02"), until: 72 },
      {
        type: "statement",
        title: "Fußball Fans sind schwierig.",
        lead: "Sie mögen was sie kennen und neues ist nicht immer gern gesehen."
      },
      {
        type: "comparison",
        title: "Irgendwann machte es klick.",
        images: [
          { file: "red-bull_die-roten-bullen-design-v1.jpg", caption: "Design v1" },
          { file: "red-bull_die-roten-bullen-design-v2.jpg", caption: "Design v2" }
        ]
      },
      {
        type: "phones",
        title: "Ein Job für Team Online!",
        images: ["28", "30", "31", "32", "35"].map(leipzig)
      }
    ]
  },
  "best-website-gallery": {
    primary: "#fafbfb",
    accent: "#1a2633",
    edge: "straight",
    blocks: [
      { type: "passage", image: "best-website-gallery_01_image_01.jpg", until: 53 },
      { type: "statement", title: "Seit 2008.", image: "best-website-gallery_01_image_03.jpg" }
    ]
  },
  stempelwiese: {
    primary: "#fbb5b9",
    accent: "#faf9f2",
    edge: "teeth",
    blocks: [
      { type: "passage", image: "stempelwiese_01_image_01.jpg", until: 48 },
      { type: "statement", title: "Definitiv Rosa.", image: "stempelwiese_01_image_05.jpg" }
    ]
  }
};

export function getWorkDesign(slug: string): WorkDesign | undefined {
  return Object.hasOwn(designs, slug) ? designs[slug] : undefined;
}
