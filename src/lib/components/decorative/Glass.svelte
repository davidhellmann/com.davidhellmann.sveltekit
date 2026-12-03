<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";

  type GlassPreset = "glass-white" | "glass-home";

  type GlassProps = {
    compName?: string;
    className?: string | undefined;
    preset?: GlassPreset;
    children: Snippet;
  };

  const { compName = "Glass", className, preset = "glass-white", children }: GlassProps = $props();
</script>

{#if children}
  <div data-comp={compName} data-preset={preset} class={cx("glass", className)}>
    {@render children()}
  </div>
{/if}

<style>
  @layer components {
    .glass {
      isolation: isolate;
      position: relative;
      z-index: 10;
      border-radius: var(--radius-3xl);
      box-shadow: 0 0 0 1px color-mix(in oklch, var(--color-black) 5%, transparent);

      &[data-preset="glass-white"] {
        background-color: color-mix(in oklch, var(--color-white) 50%, transparent);
        -webkit-backdrop-filter: blur(var(--blur-sm));
        backdrop-filter: blur(var(--blur-sm));
        box-shadow:
          0 0 0 1px color-mix(in oklch, var(--color-black) 5%, transparent),
          var(--shadow-md);
      }

      &[data-preset="glass-home"] {
        background-image: linear-gradient(
          to bottom,
          transparent,
          color-mix(in oklch, var(--color-neutral-900) 10%, transparent)
        );
        -webkit-backdrop-filter: blur(var(--blur-lg));
        backdrop-filter: blur(var(--blur-lg));
        box-shadow:
          0 0 0 1px color-mix(in oklch, var(--color-black) 5%, transparent),
          0 40px 80px color-mix(in oklch, var(--color-neutral-900) 10%, transparent);
      }
    }
  }
</style>
