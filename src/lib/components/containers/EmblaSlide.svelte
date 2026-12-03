<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";

  type EmblaSlideWidth = "full" | "half" | "third" | "quarter" | "fifth";
  type EmblaSlideGap = "unset" | 0 | 4 | 8 | 16 | 32 | "fluid";

  type EmblaSlideProps = {
    compName?: string;
    className?: string;
    width?: EmblaSlideWidth;
    gap?: EmblaSlideGap;
    children: Snippet;
    index?: number;
  };

  let {
    compName = "EmblaSlide",
    width = "third",
    gap = "fluid",
    className,
    index,
    children,
    ...rest
  }: EmblaSlideProps = $props();

  const getOffsetVariant = (idx: number | undefined): string | undefined => {
    if (!idx) return undefined;
    const step = Math.floor(Math.random() * 4) + 1;
    return `${idx % 2 === 0 ? "pos" : "neg"}-${step}`;
  };

  const offsetVariant = getOffsetVariant(index);
</script>

{#if children}
  <div
    class={cx("embla__slide", className)}
    data-comp={compName}
    data-width={width}
    data-gap={gap}
    data-offset={offsetVariant}
    {...rest}
  >
    {@render children()}
  </div>
{/if}

<style>
  @layer components {
    .embla__slide {
      flex-shrink: 0;
      flex-grow: 0;
      inline-size: 100%;
      min-inline-size: 0;

      &[data-width="full"] {
        flex-basis: 100%;
      }

      &[data-width="half"] {
        flex-basis: 66.6667%;
        @media (width >= 48rem) {
          flex-basis: 50%;
        }
      }

      &[data-width="third"] {
        flex-basis: 33.3333%;
      }

      &[data-width="quarter"] {
        flex-basis: 33.3333%;
        @media (width >= 48rem) {
          flex-basis: 25%;
        }
      }

      &[data-width="fifth"] {
        flex-basis: 33.3333%;
        @media (width >= 48rem) {
          flex-basis: 20%;
        }
      }

      &[data-gap="0"] {
        margin-inline-end: 0;
      }
      &[data-gap="4"] {
        margin-inline-end: calc(var(--spacing) * 4);
      }
      &[data-gap="8"] {
        margin-inline-end: calc(var(--spacing) * 8);
      }
      &[data-gap="16"] {
        margin-inline-end: calc(var(--spacing) * 16);
      }
      &[data-gap="32"] {
        margin-inline-end: calc(var(--spacing) * 32);
      }
      &[data-gap="fluid"] {
        margin-inline-end: var(--spacing-fluid);
      }

      &[data-offset="pos-1"] {
        margin-block-start: calc(var(--spacing) * 4);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * 8);
        }
      }
      &[data-offset="pos-2"] {
        margin-block-start: calc(var(--spacing) * 6);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * 12);
        }
      }
      &[data-offset="pos-3"] {
        margin-block-start: calc(var(--spacing) * 8);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * 16);
        }
      }
      &[data-offset="pos-4"] {
        margin-block-start: calc(var(--spacing) * 10);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * 20);
        }
      }

      &[data-offset="neg-1"] {
        margin-block-start: calc(var(--spacing) * -4);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * -8);
        }
      }
      &[data-offset="neg-2"] {
        margin-block-start: calc(var(--spacing) * -6);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * -12);
        }
      }
      &[data-offset="neg-3"] {
        margin-block-start: calc(var(--spacing) * -8);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * -16);
        }
      }
      &[data-offset="neg-4"] {
        margin-block-start: calc(var(--spacing) * -10);
        @media (width >= 48rem) {
          margin-block-start: calc(var(--spacing) * -20);
        }
      }
    }
  }
</style>
