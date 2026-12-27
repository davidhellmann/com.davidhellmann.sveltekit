import type { ContentBlock } from "#lib/types/content.js";

type MaybeBlock = ContentBlock | Record<PropertyKey, never> | null | undefined;

export const isContentBlockType = <TType extends ContentBlock["__typename"]>(
  block: MaybeBlock,
  type: TType
): block is Extract<ContentBlock, { __typename: TType }> =>
  Boolean(block && "__typename" in block) && block?.__typename === type;
