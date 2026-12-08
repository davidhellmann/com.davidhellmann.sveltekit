<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /**
   * The black banner with white Japanese characters (book cover / section openers).
   * `text` must come from `#lib/data/japanese.js` (the font is subset to those glyphs).
   * `label` is the English meaning; it is exposed to assistive tech, the Japanese is not.
   */
  type KanjiTagProps = {
    compName?: string;
    className?: string;
    text: string;
    label?: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    orientation?: "vertical" | "horizontal";
    tone?: "ink" | "paper";
  };

  const {
    compName = "KanjiTag",
    className,
    text,
    label,
    size = "md",
    orientation = "vertical",
    tone = "ink"
  }: KanjiTagProps = $props();
</script>

<span
  class={cx("kanji-tag", className)}
  data-comp={compName}
  data-size={size}
  data-orientation={orientation}
  data-tone={tone}
>
  <span class="glyphs" lang="ja" aria-hidden="true">{text}</span>
  {#if label}<span class="sr-only">{label}</span>{/if}
</span>

<style>
  @layer components {
    .kanji-tag {
      --tag-size: 1.25rem;
      --tag-pad: 0.45em;
      --tag-rough: 3px;

      display: inline-flex;
      justify-content: center;
      align-items: center;
      flex: none;
      background-color: var(--color-ink);
      color: var(--color-paper);
      font-family: var(--font-jp);
      font-weight: 400;
      font-size: var(--tag-size);
      line-height: 1;
      padding: var(--tag-pad) calc(var(--tag-pad) * 0.8);
      /* Brushed, slightly torn ends like the printed banner. */
      clip-path: polygon(
        0 var(--tag-rough),
        22% 0,
        48% calc(var(--tag-rough) * 0.6),
        76% 0,
        100% calc(var(--tag-rough) * 0.9),
        100% calc(100% - var(--tag-rough) * 0.5),
        80% 100%,
        53% calc(100% - var(--tag-rough)),
        24% 100%,
        0 calc(100% - var(--tag-rough) * 0.7)
      );

      &[data-orientation="vertical"] .glyphs {
        writing-mode: vertical-rl;
        text-orientation: upright;
        letter-spacing: 0.18em;
        /* trailing letter-spacing would leave a gap at the bottom */
        margin-block-end: -0.18em;
      }

      &[data-orientation="horizontal"] {
        padding: calc(var(--tag-pad) * 0.55) var(--tag-pad);
        clip-path: polygon(
          var(--tag-rough) 0,
          100% calc(var(--tag-rough) * 0.4),
          calc(100% - var(--tag-rough) * 0.6) 100%,
          0 calc(100% - var(--tag-rough) * 0.3)
        );

        .glyphs {
          letter-spacing: 0.12em;
          margin-inline-end: -0.12em;
        }
      }

      &[data-tone="paper"] {
        background-color: var(--color-paper);
        color: var(--color-ink);
      }

      &[data-size="xs"] {
        --tag-size: 0.75rem;
        --tag-rough: 1.5px;
      }

      &[data-size="sm"] {
        --tag-size: 1rem;
        --tag-rough: 2px;
      }

      &[data-size="md"] {
        --tag-size: clamp(1.25rem, 1vw + 1rem, 1.75rem);
      }

      &[data-size="lg"] {
        --tag-size: clamp(1.75rem, 2.2vw + 1rem, 3rem);
        --tag-rough: 5px;
      }

      &[data-size="xl"] {
        --tag-size: clamp(2.25rem, 4vw + 1rem, 4.75rem);
        --tag-pad: 0.4em;
        --tag-rough: 8px;
      }
    }
  }
</style>
