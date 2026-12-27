import type { ImageAsset, ProjectCardEntry } from "#lib/types/content.js";

const devices = ["phone", "tablet", "screen"] as const;

export type ProjectDevice = (typeof devices)[number];

export type Project = {
  slug: string;
  title: string;
  label?: string;
  text?: string;
  url: string;
  device: ProjectDevice;
  image: ImageAsset;
};

/** Turns Craft entries into bento cards. Entries without a title, link or image are left out. */
export const toProjects = (entries: readonly ProjectCardEntry[]): Project[] =>
  entries.flatMap(({ slug, title, label, descriptionPlain, device, image, hyperLink }) => {
    const url = hyperLink?.[0]?.linkUrl;
    const asset = image?.[0];

    if (!slug || !title || !url || !asset) return [];

    return [
      {
        slug,
        title,
        label: label ?? undefined,
        text: descriptionPlain?.trim() || undefined,
        url,
        device: devices.find((name) => name === device) ?? "screen",
        image: asset
      }
    ];
  });
