<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";

  /**
   * A tinted "spread" for calls to action: a full-bleed butter page with wavy,
   * brushed top and bottom edges, the content set in the reading column.
   */
  type CtaWrapperProps = {
    compName?: string;
    className?: string | undefined;
    children: Snippet;
  };

  const { compName = "CtaWrapper", className, children }: CtaWrapperProps = $props();
</script>

{#if children}
  <div data-comp={compName} class={cx("cta-wrapper page-butter fluid-grid", className)}>
    <div class="inner">
      {@render children()}
    </div>
  </div>
{/if}

<style>
  @layer components {
    /* Top and bottom edges are the same brushed wave as the ink bands (--ink-edge),
       in the butter tint; the top one is flipped and shifted so the two never match. */
    .cta-wrapper {
      position: relative;
      padding-block: clamp(3rem, 8vw, 6.5rem);
      color: var(--color-ink);

      &::before,
      &::after {
        content: "";
        position: absolute;
        inset-inline: 0;
        block-size: var(--ink-edge-size);
        background-color: inherit;
        mask: var(--ink-edge) repeat-x left top / var(--ink-edge-width) 100%;
        pointer-events: none;
      }

      &::before {
        inset-block-end: calc(100% - 1px);
        scale: 1 -1;
        mask-position: calc(var(--ink-edge-width) * -0.4) top;
      }

      &::after {
        inset-block-start: calc(100% - 1px);
      }
    }

    .inner {
      grid-column: content;
      display: grid;
      justify-items: start;
      gap: 1.5rem;
      max-inline-size: calc(var(--measure) + 10ch);

      @media (width >= 48rem) {
        grid-column: col-2 / content-end;
      }

      @media (width >= 64rem) {
        grid-column: col-4 / content-end;
      }
    }
  }
</style>
