<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Filled ink circle with a white numeral (❶), as used for ingredient keys. */
  type NumberDotProps = {
    compName?: string;
    className?: string;
    n: number | string;
    size?: "sm" | "md" | "lg";
    tone?: "ink" | "paper" | "outline";
    decorative?: boolean;
  };

  const {
    compName = "NumberDot",
    className,
    n,
    size = "md",
    tone = "ink",
    decorative = false
  }: NumberDotProps = $props();
</script>

<span
  class={cx("number-dot", className)}
  data-comp={compName}
  data-size={size}
  data-tone={tone}
  aria-hidden={decorative ? "true" : undefined}
>
  {n}
</span>

<style>
  @layer components {
    .number-dot {
      --dot: 1.5em;

      display: inline-grid;
      place-items: center;
      flex: none;
      inline-size: var(--dot);
      block-size: var(--dot);
      border-radius: 50%;
      background-color: var(--color-ink);
      color: var(--color-paper);
      font-family: var(--font-body);
      font-size: 0.75rem;
      font-weight: 800;
      line-height: 1;
      font-variant-numeric: tabular-nums;

      &[data-size="sm"] {
        font-size: 0.625rem;
      }

      &[data-size="lg"] {
        font-size: 1rem;
      }

      &[data-tone="paper"] {
        background-color: var(--color-paper);
        color: var(--color-ink);
      }

      &[data-tone="outline"] {
        background-color: transparent;
        color: currentColor;
        box-shadow: inset 0 0 0 1.5px currentColor;
      }
    }
  }
</style>
