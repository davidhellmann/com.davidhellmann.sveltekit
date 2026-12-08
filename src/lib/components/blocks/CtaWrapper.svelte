<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";

  /**
   * A tinted "spread" for calls to action: a full-bleed butter page with the
   * content set in the reading column and a brushed rule on top.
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
    .cta-wrapper {
      position: relative;
      padding-block: clamp(3rem, 8vw, 6.5rem);
      color: var(--color-ink);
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
