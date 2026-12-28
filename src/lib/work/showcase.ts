import type { WorkDesign, WorkEdge } from "#lib/data/work-design.js";
import type { ImageAsset, WorkEntry } from "#lib/types/content.js";
import { resolveWorkMediaGroups } from "#lib/components/sections/work-media.js";
import { createWorkPalette } from "./palette.js";

export type Surface = { background: string; ink: string };
export type DeviceColors = { frame: string; dots: string };
export type ShowcaseImage = { asset: ImageAsset; caption?: string };

type RoomContent =
  | { type: "passage"; image: ImageAsset; until: number }
  | { type: "statement"; title: string; lead?: string; copy: string; image?: ImageAsset }
  | { type: "comparison"; title: string; copy: string; images: ShowcaseImage[] }
  | { type: "phones"; title: string; copy: string; images: ImageAsset[] }
  | { type: "text"; copy: string };

export type ShowcaseRoom = RoomContent & {
  surface: Surface;
  /** Colour of the room below, which the edge at the bottom leads into. */
  next: string;
  device: DeviceColors;
};

export type WorkShowcase = {
  title: string;
  edge: WorkEdge;
  dot: string;
  opening: Surface;
  rooms: ShowcaseRoom[];
  album: Surface;
  images: ImageAsset[];
};

/** What the site header and footer need to know about a page that brings its own colours. */
export type PageTheme = { nav: Surface; footer: Surface };

export const isPhoneImage = ({ width, height }: ImageAsset) =>
  Boolean(width && height && width <= 600 && height > width);

const fileName = (url: string | undefined) => decodeURIComponent(url?.split(/[?#]/)[0].split("/").pop() ?? "");

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** Splits the project text into paragraphs, without the sentences that already stand as headlines. */
export function splitProjectText(html: string | undefined, headlines: string[]): string[] {
  let text = html ?? "";
  for (const headline of headlines) text = text.replace(escapeHtml(headline), "");
  return text
    .split(/(?<=<\/p>)/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.replace(/<[^>]*>|&nbsp;/g, "").trim());
}

/** Hands the paragraphs out in reading order, earlier blocks take the larger share. */
export function distribute(paragraphs: string[], blocks: number): string[] {
  const result: string[] = [];
  let start = 0;
  for (let index = 0; index < blocks; index++) {
    const end = start + Math.ceil((paragraphs.length - start) / (blocks - index));
    result.push(paragraphs.slice(start, end).join(""));
    start = end;
  }
  return result;
}

/**
 * Merges the CMS entry with its design. Returns nothing for projects without one, they keep the
 * classic page. A block whose image is missing is left out, its text moves on to the others.
 */
export function createWorkShowcase(
  entry: WorkEntry,
  design: WorkDesign | undefined
): { showcase: WorkShowcase; theme: PageTheme } | undefined {
  if (!design) return undefined;

  const images = resolveWorkMediaGroups(entry)
    .flatMap((group) => group.images as (ImageAsset | undefined)[])
    .filter((image): image is ImageAsset => Boolean(image?.url && image.width && image.height));
  const byFile = new Map(images.map((image) => [fileName(image.url), image]));

  const blocks = design.blocks.flatMap((block): RoomContent[] => {
    switch (block.type) {
      case "passage": {
        const image = byFile.get(block.image);
        return image ? [{ type: "passage", image, until: Math.min(100, Math.max(1, block.until ?? 100)) }] : [];
      }
      case "statement": {
        const image = block.image ? byFile.get(block.image) : undefined;
        return [{ type: "statement", title: block.title, lead: block.lead, copy: "", image }];
      }
      case "comparison": {
        const found = block.images.flatMap(({ file, caption }) => {
          const asset = byFile.get(file);
          return asset ? [{ asset, caption }] : [];
        });
        return found.length === block.images.length
          ? [{ type: "comparison", title: block.title, copy: "", images: found }]
          : [];
      }
      case "phones": {
        const found = block.images.flatMap((file) => byFile.get(file) ?? []);
        return found.length > 0 ? [{ type: "phones", title: block.title, copy: "", images: found }] : [];
      }
    }
  });

  const headlines = blocks.flatMap((block) =>
    "title" in block ? [block.title, ...("lead" in block && block.lead ? [block.lead] : [])] : []
  );
  const paragraphs = splitProjectText(entry.projectDescription as string | undefined, headlines);
  // A statement with a lead is all display type, everything else with a title has room for copy.
  let copyBlocks = blocks.filter(
    (block): block is Extract<RoomContent, { copy: string }> =>
      block.type !== "passage" && !(block.type === "statement" && block.lead)
  );
  if (paragraphs.length > 0 && copyBlocks.length === 0) {
    const text: RoomContent = { type: "text", copy: "" };
    blocks.push(text);
    copyBlocks = [text];
  }
  distribute(paragraphs, copyBlocks.length).forEach((copy, index) => (copyBlocks[index].copy = copy));

  const palette = createWorkPalette(
    (entry.colors ?? []).map((color) => color?.color?.toLowerCase()),
    design.primary,
    design.accent
  );
  const surfaces = palette.surfaces(blocks.map((block) => "copy" in block && Boolean(block.copy)));
  const album = surfaces.at(-1) === palette.lightest ? palette.primary : palette.lightest;
  const surface = (background: string, large = false): Surface => ({ background, ink: palette.ink(background, large) });

  return {
    showcase: {
      title: (entry.customTitle ?? entry.title ?? "").replaceAll("$", " ").replace(/\s+/g, " ").trim(),
      edge: design.edge,
      dot: palette.dot,
      opening: surface(design.primary),
      album: surface(album),
      images,
      rooms: blocks.map((block, index) => {
        const background = surfaces[index];
        const frame = block.type === "passage" ? palette.device : palette.deviceOn(background);
        return {
          ...block,
          surface: surface(background, !("copy" in block && block.copy)),
          next: surfaces[index + 1] ?? album,
          device: { frame, dots: frame === palette.device ? palette.deviceDots : palette.ink(frame, true) }
        };
      })
    },
    theme: { nav: palette.nav, footer: surface(album) }
  };
}
