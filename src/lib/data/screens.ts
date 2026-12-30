/*
 * Puts the screenshots from Craft into the looks from showcases.ts and deck.ts. The title of an image says which one it
 * is: "Casquette, phone ride" is `phone-ride` of Casquette. Craft makes the same title out of the file name
 * `casquette-phone-ride.png`, and keeps it when somebody replaces the file. A screen that is missing in Craft
 * leaves no empty device behind: its layer goes, and with the last layer the view and the tile.
 */
import type { ImageAsset, ProjectCardEntry } from "#lib/types/content.js";
import type { DeckCard } from "./deck.js";
import type { Layer, Tile } from "./showcases.js";

export type Screens = ReadonlyMap<string, ImageAsset>;

const toName = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getScreens = (images: ProjectCardEntry["screens"], slug: string): Screens =>
  new Map(
    images.flatMap((image) =>
      image?.url ? [[toName(image.title ?? "").replace(`${slug}-`, ""), image as ImageAsset] as const] : []
    )
  );

const find = (names: readonly string[], screens: Screens) => names.flatMap((name) => screens.get(name) ?? []);

const fillLayers = (layers: readonly Layer[], screens: Screens): Layer<ImageAsset>[] =>
  layers.flatMap(({ picture, inside, ...layer }): Layer<ImageAsset>[] => {
    const pictures = find([picture ?? []].flat(), screens);
    const filled = fillLayers(inside ?? [], screens);
    if (pictures.length) return [{ ...layer, picture: pictures }];
    return filled.length ? [{ ...layer, inside: filled }] : [];
  });

/** Nothing if a tile has no picture at all, the three of them only work together. */
export function fillTiles(tiles: readonly Tile[], screens: Screens): Tile<ImageAsset>[] | undefined {
  const filled = tiles.map(({ views = [], ...tile }) => ({
    ...tile,
    views: views
      .map((view) => ({ ...view, layers: fillLayers(view.layers ?? [], screens) }))
      .filter(({ layers }) => layers.length)
  }));
  return filled.every(({ drawing, views }) => drawing || views.length) ? filled : undefined;
}

/** Nothing without the view for small screens. */
export function fillCard(card: DeckCard, screens: Screens): DeckCard<ImageAsset> | undefined {
  const views = card.views
    .map(({ layers, phones, ...view }) => ({
      ...view,
      layers: layers && fillLayers(layers, screens),
      phones: phones && find(phones, screens)
    }))
    .filter(({ layers, phones }) => layers?.length || phones?.length);
  return views.some(({ isTile }) => isTile) ? { ...card, views } : undefined;
}
