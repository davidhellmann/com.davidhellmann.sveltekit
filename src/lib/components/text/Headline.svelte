<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type HeadlineTags = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  type HeadlinePreset = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  type HeadlineFamily = "display" | "body" | "hand" | "decorative" | "sans" | "serif" | "mono";

  type HeadlineProps = {
    compName?: string;
    tag?: HeadlineTags;
    text?: string;
    preset?: HeadlinePreset;
    family?: HeadlineFamily;
    className?: string;
  };

  const {
    compName = "Headline",
    tag = "h2",
    text,
    preset = "h2",
    family = "body",
    className,
    ...rest
  }: HeadlineProps = $props();
</script>

{#if text}
  <svelte:element
    this={tag}
    data-comp={compName}
    data-preset={preset}
    data-family={family}
    class={cx("headline", className)}
    {...rest}
  >
    {text}
  </svelte:element>
{/if}

<style>
  @layer components {
    .headline {
      text-wrap: balance;
      font-weight: var(--font-weight-extrabold);

      &[data-preset="h1"] {
        font-size: var(--text-4xl);
        line-height: var(--text-4xl--line-height);
      }

      &[data-preset="h2"] {
        font-size: var(--text-3xl);
        line-height: var(--text-3xl--line-height);
      }

      &[data-preset="h3"] {
        font-size: var(--text-2xl);
        line-height: var(--text-2xl--line-height);
      }

      &[data-preset="h4"] {
        font-size: var(--text-xl);
        line-height: var(--text-xl--line-height);
      }

      &[data-preset="h5"] {
        font-size: var(--text-lg);
        line-height: var(--text-lg--line-height);
      }

      &[data-preset="h6"] {
        font-size: var(--text-base);
        line-height: var(--text-base--line-height);
      }

      /* Brush caps: cover + section titles. */
      &:is([data-family="display"], [data-family="decorative"]) {
        font-family: var(--font-display);
        font-weight: 900;
        text-transform: uppercase;
        line-height: 0.88;
        letter-spacing: 0.005em;
        hyphens: manual;
      }

      &[data-family="body"] {
        font-family: var(--font-body);
        letter-spacing: -0.015em;
      }

      &[data-family="hand"] {
        font-family: var(--font-hand);
        font-weight: 700;
      }

      &[data-family="sans"] {
        font-family: var(--font-sans);
      }

      &[data-family="serif"] {
        font-family: var(--font-serif);
      }

      &[data-family="mono"] {
        font-family: var(--font-mono);
      }
    }
  }
</style>
