import type { WorkEntry } from "#lib/types/content.js";

type WorkEntryMedia = Pick<WorkEntry, "contentBuilderWork" | "images"> | undefined;
type WorkMediaSourceBlock = NonNullable<NonNullable<WorkEntryMedia>["contentBuilderWork"]>[number] | null | undefined;
type WorkImages = NonNullable<NonNullable<WorkEntryMedia>["images"]>;

export type WorkMediaGroup = {
  images: WorkImages;
  ratio?: string;
  /** Builder blocks can switch captions off; fallback images always allow them. */
  showCaption?: boolean;
};

export type NumberedWorkMediaGroup = WorkMediaGroup & {
  /** Plate number of the group's first image; numbering runs on across groups. */
  firstPlate: number;
};

const isWorkImageBlock = (
  block: WorkMediaSourceBlock
): block is Extract<WorkMediaSourceBlock, { __typename: "block_image_Entry" }> =>
  Boolean(block && "__typename" in block && block.__typename === "block_image_Entry");

const isWorkImagesBlock = (
  block: WorkMediaSourceBlock
): block is Extract<WorkMediaSourceBlock, { __typename: "block_images_Entry" }> =>
  Boolean(block && "__typename" in block && block.__typename === "block_images_Entry");

export const resolveWorkMediaGroups = (entry: WorkEntryMedia): WorkMediaGroup[] => {
  if (!entry) return [];

  const builderGroups = (entry.contentBuilderWork ?? []).flatMap((block): WorkMediaGroup[] => {
    if (isWorkImageBlock(block) && block.image[0]) {
      return [
        {
          images: [block.image[0]],
          ratio: block.imageRatio,
          showCaption: block.showCaption
        }
      ];
    }

    if (isWorkImagesBlock(block) && block.images.length > 0) {
      return [
        {
          images: block.images,
          ratio: block.imageRatio,
          showCaption: block.showCaption
        }
      ];
    }

    return [];
  });

  if (builderGroups.length > 0) {
    return builderGroups;
  }

  if (entry.images?.length) {
    return [
      {
        images: entry.images
      }
    ];
  }

  return [];
};

/** Give every group the plate number of its first image (1-based, continuous). */
export const numberWorkMediaGroups = (groups: WorkMediaGroup[]): NumberedWorkMediaGroup[] => {
  let next = 1;
  return groups.map((group) => {
    const firstPlate = next;
    next += group.images.length;
    return { ...group, firstPlate };
  });
};
