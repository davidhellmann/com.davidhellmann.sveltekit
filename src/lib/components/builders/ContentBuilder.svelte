<script lang="ts">
  import RichText from "#lib/components/builders/_blocks/RichText.svelte";
  import Code from "#lib/components/builders/_blocks/Code.svelte";
  import Quote from "#lib/components/builders/_blocks/Quote.svelte";
  import Image from "#lib/components/builders/_blocks/Image.svelte";
  import Images from "#lib/components/builders/_blocks/Images.svelte";
  import Cta from "#lib/components/builders/_blocks/Cta.svelte";
  import { getContentBlockKey, isContentBlockType, type ContentBuilderBlock } from "./content-blocks";
  import type { ComponentProps } from "svelte";
  import type { ContentBlock } from "#lib/types/content.js";
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Article body laid out like a book spread. Each block marks its measure with
   * `data-width` and this grid places it:
   *   text    → the reading column (col 4 → 10/11 on wide screens, left margin kept free)
   *   code    → reading column, running to the content edge
   *   pull    → pull quotes, hanging into the left margin
   *   content → images aligned with the text column
   *   wide    → all twelve columns
   *   popout  → slightly wider than the content (image plates)
   *   full    → edge to edge (full-bleed plates, tinted spreads)
   * Figure captions are numbered "Fig. 01 …" with a CSS counter.
   */
  type ContentBuilder = {
    compName?: string;
    blockTypes?: ContentBuilderBlock[];
    className?: string;
  };

  type ImageBlock = Extract<ContentBlock, { __typename: "block_image_Entry" }>;
  type ImagesBlock = Extract<ContentBlock, { __typename: "block_images_Entry" }>;

  const { compName = "ContentBuilder", blockTypes, className }: ContentBuilder = $props();

  const getImage = (blockType: ImageBlock): ComponentProps<typeof Image>["image"] =>
    blockType.image[0] as ComponentProps<typeof Image>["image"];

  const getImages = (blockType: ImagesBlock): ComponentProps<typeof Images>["images"] =>
    blockType.images as ComponentProps<typeof Images>["images"];
</script>

{#if blockTypes && blockTypes.length > 0}
  <div class={cx("content-builder fluid-grid", className)} data-comp={compName}>
    {#each blockTypes as blockType, index (getContentBlockKey(blockType, index))}
      {#if isContentBlockType(blockType, "block_text_Entry") && blockType?.richText}
        <RichText html={blockType.richText} />
      {:else if isContentBlockType(blockType, "block_code_Entry") && blockType?.codeSnippet?.value && blockType?.codeSnippet?.language}
        <Code
          code={blockType.codeSnippet.value}
          language={blockType.codeSnippet.language}
          name={blockType.codeSnippetName}
          html={blockType.codeSnippetDescription}
          highlightedHtml={blockType.highlightedHtml}
        />
      {:else if isContentBlockType(blockType, "block_quote_Entry") && blockType?.quote}
        <Quote quote={blockType.quote} source={blockType.source} link={blockType.hyperLink[0]} />
      {:else if isContentBlockType(blockType, "block_image_Entry") && blockType?.image[0]}
        <Image
          image={getImage(blockType)}
          width={blockType.imageWidth}
          showCaption={blockType.showCaption}
          className={blockType.imageRatio}
        />
      {:else if isContentBlockType(blockType, "block_images_Entry") && blockType?.images}
        <Images
          images={getImages(blockType)}
          ratio={blockType.imageRatio}
          showCaption={blockType.showCaption}
          imagesViewMode={blockType.imagesViewMode}
        />
      {:else if isContentBlockType(blockType, "block_cta_Entry") && blockType?.hyperLinks}
        <Cta headline={blockType.headline} description={blockType.description} links={blockType.hyperLinks} />
      {/if}
    {/each}
  </div>
{/if}

<style>
  @layer components {
    .content-builder {
      --block-space: clamp(1.75rem, 3.5vw, 3rem);
      --plate-space: clamp(2.5rem, 6vw, 5rem);

      grid-column: full;
      counter-reset: plate;
    }

    .content-builder > :global(*) {
      grid-column: content;
      min-inline-size: 0;
    }

    .content-builder > :global(* + *) {
      margin-block-start: var(--block-space);
    }

    /* Plates and spreads get more air than running text. */
    .content-builder > :global(:is([data-width="wide"], [data-width="popout"], [data-width="full"])),
    .content-builder > :global(:is([data-width="wide"], [data-width="popout"], [data-width="full"]) + *) {
      margin-block-start: var(--plate-space);
    }

    .content-builder > :global([data-width="full"]) {
      grid-column: full;
    }

    .content-builder > :global([data-width="popout"]) {
      @media (width >= 64rem) {
        grid-column: popout;
      }
    }

    .content-builder > :global(:is([data-width="text"], [data-width="code"], [data-width="content"])) {
      @media (width >= 48rem) {
        grid-column: col-2 / content-end;
      }

      @media (width >= 64rem) {
        grid-column: col-4 / content-end;
      }
    }

    .content-builder > :global([data-width="text"]) {
      @media (width >= 80rem) {
        grid-column: col-4 / span 7;
      }
    }

    .content-builder > :global([data-width="pull"]) {
      @media (width >= 48rem) {
        grid-column: col-2 / span 10;
      }

      @media (width >= 64rem) {
        grid-column: col-3 / span 8;
      }
    }

    /* Numbered, handwritten plate captions: "FIG. 01" + Kalam text. */
    .content-builder :global(.plate-caption::before) {
      counter-increment: plate;
      content: "Fig. " counter(plate, decimal-leading-zero);
      display: block;
      margin-block-end: 0.15em;
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      font-variant-numeric: tabular-nums;
    }
  }
</style>
