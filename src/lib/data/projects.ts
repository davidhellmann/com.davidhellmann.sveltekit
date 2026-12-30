import { getUrl } from "#lib/content/blocks.js";
import { getImages } from "#lib/content/images.js";
import type { ImageAsset, ProjectCardEntry } from "#lib/types/content.js";
import { deck, type DeckCard } from "./deck.js";
import { fillCard, fillTiles, getScreens } from "./screens.js";
import { showcases, type Showcase, type Tile } from "./showcases.js";

export type Project = Omit<Showcase, "tiles"> & {
  title: string;
  url: string;
  label?: string;
  text?: string;
  icon?: ImageAsset;
  /** Made for this project. Without them, or without their screens in Craft, it shows its picture instead. */
  tiles?: readonly Tile<ImageAsset>[];
  image?: ImageAsset;
  /** What the project shows on the home page, if it stands there. */
  card?: DeckCard<ImageAsset>;
};

/**
 * Texts, links, order and pictures come from Craft, the look from showcases.ts and deck.ts. Entries without title,
 * link or anything to see are left out.
 */
export const toProjects = (entries: readonly ProjectCardEntry[]): Project[] =>
  entries.flatMap(({ slug, title, label, descriptionPlain, hyperLink, ...entry }): Project[] => {
    const url = getUrl(hyperLink);
    const screens = getScreens(entry.screens, slug ?? "");
    const { tiles: look, ...showcase } = showcases.find((item) => item.slug === slug) ?? {};
    const card = deck.find((item) => item.slug === slug);
    const tiles = look && fillTiles(look, screens);
    const [image] = getImages(entry.image);
    if (!slug || !title || !url || (!tiles && !image)) return [];

    return [
      {
        action: "Visit website",
        fill: "--fill-gallery",
        ...showcase,
        slug,
        title,
        url,
        label: label || undefined,
        text: descriptionPlain?.trim() || undefined,
        icon: getImages(entry.icon)[0],
        image,
        tiles,
        card: card && fillCard(card, screens)
      }
    ];
  });
