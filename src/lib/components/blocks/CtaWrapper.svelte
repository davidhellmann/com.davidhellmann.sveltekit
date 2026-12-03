<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";

  type CtaWrapperProps = {
    compName?: string;
    className?: string | undefined;
    children: Snippet;
  };

  const { compName = "CtaWrapper", className, children }: CtaWrapperProps = $props();
</script>

{#if children}
  <div data-comp={compName} class={cx("cta-wrapper", className)}>
    <div class="inner stack-2">
      {@render children()}
    </div>
  </div>
{/if}

<style>
  @layer components {
    .cta-wrapper {
      isolation: isolate;
      position: relative;
      z-index: 10;
      background-image: linear-gradient(
        to bottom,
        color-mix(in oklch, var(--color-neutral-50) 20%, transparent),
        color-mix(in oklch, var(--color-white) 50%, transparent)
      );
      -webkit-backdrop-filter: blur(var(--blur-sm));
      backdrop-filter: blur(var(--blur-sm));
      box-shadow: 0 0 0 4px color-mix(in oklch, var(--color-white) 50%, transparent);
      border-radius: var(--radius-3xl);
      padding: calc(var(--spacing) * 4);
    }

    .inner {
      background-image: linear-gradient(to bottom, var(--color-accent-purple-400), var(--color-accent-purple-500));
      box-shadow: 0 0 0 8px color-mix(in oklch, var(--color-accent-purple-400) 90%, transparent);
      border-radius: var(--radius-xl);
      padding-inline: calc(var(--spacing) * 6);
      padding-block: calc(var(--spacing) * 6);
      color: var(--color-white);

      @media (width >= 48rem) {
        padding-inline: calc(var(--spacing) * 16);
        padding-block: calc(var(--spacing) * 12);
      }

      @media (width >= 64rem) {
        padding-inline: calc(var(--spacing) * 24);
        padding-block: calc(var(--spacing) * 14);
      }
    }
  }
</style>
