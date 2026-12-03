<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";
  import Tape from "#lib/components/decorative/Tape.svelte";
  import type { HTMLAttributes } from "svelte/elements";

  type PolaroidProps = {
    compName?: string;
    className?: string | undefined;
    preset?: "polaroid";
    children: Snippet;
  } & HTMLAttributes<HTMLDivElement>;

  const { compName = "Polaroid", className, preset = "polaroid", children, ...rest }: PolaroidProps = $props();
</script>

{#if children}
  <div data-comp={compName} data-preset={preset} class={cx("polaroid", className)} {...rest}>
    {@render children()}
    <Tape className="polaroid-tape" />
  </div>
{/if}

<style>
  @layer components {
    .polaroid {
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      position: relative;
      block-size: 100%;
      z-index: 20;

      &[data-preset="polaroid"] {
        background-color: var(--color-neutral-900);
        box-shadow: 0 25px 50px -12px color-mix(in oklch, var(--color-neutral-700) 30%, transparent);

        &:nth-child(-n + 2) {
          z-index: 30;
        }
      }

      & :global(.polaroid-tape) {
        --tape-translate-x: -50%;
        inset-inline-start: 50%;
        inset-block-start: 0;
        z-index: 50;
        transform-origin: 50% 50%;
        scale: 0.8;

        @media (width >= 48rem) {
          scale: 1;
        }
      }
    }
  }
</style>
