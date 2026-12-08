<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Vermilion seal stamp. The only place the shu red appears.
   * `text` must come from `#lib/data/japanese.js`. 1–4 glyphs read best.
   */
  type HankoProps = {
    compName?: string;
    className?: string;
    text: string;
    size?: "sm" | "md" | "lg";
    shape?: "square" | "round";
    label?: string;
  };

  const { compName = "Hanko", className, text, size = "md", shape = "square", label }: HankoProps = $props();

  let glyphs = $derived([...text]);
</script>

<span
  class={cx("hanko", className)}
  data-comp={compName}
  data-size={size}
  data-shape={shape}
  data-count={Math.min(glyphs.length, 4)}
  role={label ? "img" : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : "true"}
>
  <span class="face" lang="ja">
    {#each glyphs as glyph, i (i)}<span>{glyph}</span>{/each}
  </span>
</span>

<style>
  @layer components {
    .hanko {
      --hanko: 3.5rem;

      display: inline-grid;
      place-items: center;
      flex: none;
      inline-size: var(--hanko);
      block-size: var(--hanko);
      color: var(--color-shu);
      border: calc(var(--hanko) * 0.06) solid currentColor;
      border-radius: 0.3rem;
      rotate: -4deg;
      mix-blend-mode: multiply;
      /* worn ink: speckle the stamp with a radial noise mask */
      mask-image:
        radial-gradient(circle at 20% 30%, transparent 0 1.5px, #000 2px),
        radial-gradient(circle at 70% 80%, transparent 0 1px, #000 1.5px), linear-gradient(#000, #000);
      mask-size:
        9px 11px,
        13px 7px,
        100% 100%;
      mask-composite: intersect;

      &[data-shape="round"] {
        border-radius: 50%;
      }

      &[data-size="sm"] {
        --hanko: 2.5rem;
      }

      &[data-size="lg"] {
        --hanko: 5.5rem;
      }
    }

    .face {
      display: grid;
      place-items: center;
      font-family: var(--font-jp);
      line-height: 1;
      font-size: calc(var(--hanko) * 0.58);
    }

    [data-count="2"] .face {
      font-size: calc(var(--hanko) * 0.36);
    }

    [data-count="3"] .face,
    [data-count="4"] .face {
      grid-template-columns: 1fr 1fr;
      grid-auto-flow: column;
      grid-template-rows: 1fr 1fr;
      direction: rtl;
      font-size: calc(var(--hanko) * 0.32);
    }

    :global(:where([data-theme="dark"])) .hanko {
      mix-blend-mode: normal;
    }
  }
</style>
