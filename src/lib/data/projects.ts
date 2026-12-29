import { getUrl } from "#lib/content/blocks.js";
import type { ImageAsset, ProjectCardEntry } from "#lib/types/content.js";
import { showcases, type Showcase } from "./showcases.js";

export type Project = Omit<Showcase, "tiles" | "label" | "text"> & {
  label?: string;
  text?: string;
  /** Crops made for this project. A new project shows its picture from Craft instead. */
  tiles?: Showcase["tiles"];
  image?: ImageAsset;
};

/** Texts, links and order come from Craft, the look from showcases.ts. Entries without title or link are left out. */
export function toProjects(entries: readonly ProjectCardEntry[]): Project[] {
  const projects = entries.flatMap(({ slug, title, label, descriptionPlain, image, hyperLink }): Project[] => {
    const url = getUrl(hyperLink);
    const showcase = showcases.find((item) => item.slug === slug);
    if (!slug || !title || !url || (!showcase && !image?.[0])) return [];

    return [
      {
        action: "Visit website",
        fill: "--fill-gallery",
        image: image?.[0],
        ...showcase,
        slug,
        title,
        url,
        label: label || showcase?.label,
        text: descriptionPlain?.trim() || showcase?.text
      }
    ];
  });

  return projects.length ? projects : [...showcases];
}
