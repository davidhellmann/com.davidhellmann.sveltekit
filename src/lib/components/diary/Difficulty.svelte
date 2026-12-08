<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /** Recipe-style rating: ●●○. */
  type DifficultyProps = {
    compName?: string;
    className?: string;
    level: number;
    max?: number;
    label?: string;
  };

  const { compName = "Difficulty", className, level, max = 3, label = "Difficulty" }: DifficultyProps = $props();

  let clamped = $derived(Math.max(0, Math.min(max, Math.round(level))));
</script>

<span class={cx("difficulty", className)} data-comp={compName}>
  <span class="label">{label}</span>
  <span class="dots" role="img" aria-label={`${clamped} of ${max}`}>
    {#each Array.from({ length: max }, (_, i) => i) as i (i)}
      <span class="dot" data-filled={i < clamped ? "" : undefined}></span>
    {/each}
  </span>
</span>

<style>
  @layer components {
    .difficulty {
      display: inline-flex;
      align-items: center;
      gap: 0.75em;
      font-size: var(--text-xs);
      font-weight: 600;
    }

    .dots {
      display: inline-flex;
      gap: 0.2em;
    }

    .dot {
      inline-size: 0.7em;
      block-size: 0.7em;
      border-radius: 50%;
      box-shadow: inset 0 0 0 1.25px currentColor;

      &[data-filled] {
        background-color: currentColor;
      }
    }
  }
</style>
