<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  type PillColor = "pink";
  type PillSize = "sm" | "base" | "lg";
  type PillTextTransform = "uppercase" | "normal";

  type PillProps = {
    compName?: string;
    className?: string;
    text: string;
    url?: string;
    color?: PillColor;
    size?: PillSize;
    textTransform?: PillTextTransform;
  };

  const {
    compName = "Pill",
    className,
    text,
    url,
    color = "pink",
    size = "lg",
    textTransform = "uppercase"
  }: PillProps = $props();
</script>

{#if text}
  <svelte:element
    this={url ? "a" : "span"}
    href={url ? url : undefined}
    data-comp={compName}
    data-color={color}
    data-size={size}
    data-transform={textTransform}
    class={cx("pill", className)}
  >
    {text}
  </svelte:element>
{/if}

<style>
  @layer components {
    /* A printed label: square, ink. `color="pink"` is kept for compatibility and renders ink. */
    .pill {
      display: inline-block;
      font-family: var(--font-body);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      font-size: var(--text-xs);
      line-height: 1.2;
      color: inherit;
      text-decoration: none;
      border: var(--rule-thin) solid currentColor;

      &[data-color="pink"] {
        background-color: var(--color-ink);
        border-color: var(--color-ink);
        color: var(--color-paper);
      }

      &[data-size="sm"] {
        padding: 0.3em 0.55em 0.25em;
      }

      &[data-size="base"] {
        padding: 0.45em 0.75em 0.4em;
      }

      &[data-size="lg"] {
        padding: 0.65em 1em 0.6em;
      }

      &[data-transform="uppercase"] {
        text-transform: uppercase;
      }

      &[data-transform="normal"] {
        text-transform: none;
        letter-spacing: 0;
      }
    }

    a.pill:hover,
    a.pill:focus-visible {
      background-color: var(--color-paper);
      color: var(--color-ink);
    }
  }
</style>
