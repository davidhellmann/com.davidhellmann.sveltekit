<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Image from "#lib/components/media/Image.svelte";
  import EmblaSlider from "#lib/components/containers/EmblaSlider.svelte";
  import EmblaSlide from "#lib/components/containers/EmblaSlide.svelte";
  import Polaroid from "#lib/components/decorative/Polaroid.svelte";
  import Headline from "#lib/components/text/Headline.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import type { ComponentProps } from "svelte";
  import { getRandomNumberFromRange } from "#lib/utils/getRandomNumberFromRange.js";

  type AboutSliderProps = {
    compName?: string;
    className?: string;
    headline: string;
    html?: string;
    images: ComponentProps<typeof Image>["image"][];
    emblaOptions?: ComponentProps<typeof EmblaSlider>["emblaOptions"];
    autoScrollOptions?: ComponentProps<typeof EmblaSlider>["autoScrollOptions"];
  };

  let {
    compName = "AboutSlider",
    className,
    images,
    headline,
    html,
    emblaOptions,
    autoScrollOptions
  }: AboutSliderProps = $props();
</script>

{#if images && headline}
  <section class={cx("about-slider span-full", className)} data-comp={compName}>
    <Headline className="slider-headline span-xl" text={headline} />
    {#if html}
      <RichText className="slider-richtext span-xl" {html} />
    {/if}

    <EmblaSlider
      pluginAutoscroll={true}
      emblaOptions={{ ...emblaOptions }}
      autoScrollOptions={{ ...autoScrollOptions }}
      className="slider-track span-full"
    >
      {#each images as image, i (i)}
        {@const width = image?.width || 0}
        {@const height = image?.height || 0}
        <EmblaSlide index={i} width={width > height ? "half" : "quarter"}>
          <Polaroid className="slider-polaroid" style={`rotate: ${getRandomNumberFromRange(-3, 3)}deg;`}>
            {#if image?.width && image?.height}
              <Image
                className={image?.width > image?.height ? "aspect-landscape" : "aspect-portrait"}
                noscript={false}
                {image}
              />
            {/if}
          </Polaroid>
        </EmblaSlide>
      {/each}
    </EmblaSlider>
  </section>
{/if}

<style>
  @layer components {
    .about-slider {
      display: grid;
      /* No content-visibility here: its layout containment turns subgrid into none. */
      grid-template-columns: subgrid;
    }
  }

  @layer utilities {
    .about-slider :global(.slider-headline) {
      z-index: 10;
      padding-block-end: calc(var(--spacing) * 12);
    }

    .about-slider :global(.slider-richtext) {
      padding-block-end: calc(var(--spacing) * 12);
    }

    .about-slider :global(.slider-track) {
      z-index: 10;
      align-items: center;
      padding-block-end: var(--spacing-fluid);
      opacity: 0.9;
      overflow: clip;
    }

    .about-slider :global(.slider-polaroid) {
      padding: calc(var(--spacing) * 2);
      border-radius: var(--radius-md);

      & > :global(*) {
        border-radius: var(--radius-xs);
      }
    }
  }
</style>
