import type { ContentBlock } from "#lib/types/content.js";

export type HighlightedCodeBlock = Extract<ContentBlock, { __typename: "block_code_Entry" }> & {
  highlightedHtml?: string;
};

export type RenderableContentBlock = Exclude<ContentBlock, { __typename: "block_code_Entry" }> | HighlightedCodeBlock;

export type ContentBuilderBlock = RenderableContentBlock | Record<PropertyKey, never> | null | undefined;

export const isContentBlock = (block: ContentBuilderBlock): block is RenderableContentBlock =>
  Boolean(block && "__typename" in block);

export function isContentBlockType<TType extends RenderableContentBlock["__typename"]>(
  block: ContentBuilderBlock,
  type: TType
): block is Extract<RenderableContentBlock, { __typename: TType }> {
  return isContentBlock(block) && block.__typename === type;
}

export const getContentBlockKey = (block: ContentBuilderBlock, index: number): string => {
  if (isContentBlock(block)) {
    return "id" in block && block.id ? `${block.__typename}-${block.id}` : `${block.__typename}-${index}`;
  }

  return `empty-${index}`;
};
