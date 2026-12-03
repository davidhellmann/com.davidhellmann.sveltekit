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
    .pill {
      display: inline-block;
      letter-spacing: var(--tracking-widest);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      border-radius: var(--radius-full);

      &[data-color="pink"] {
        background-color: var(--color-accent-pink-500);
        color: var(--color-white);
      }

      &[data-size="sm"] {
        padding-inline: calc(var(--spacing) * 2);
        padding-block: calc(var(--spacing) * 1);
      }

      &[data-size="base"] {
        padding-inline: calc(var(--spacing) * 3);
        padding-block: calc(var(--spacing) * 1.5);
      }

      &[data-size="lg"] {
        padding-inline: calc(var(--spacing) * 4);
        padding-block: calc(var(--spacing) * 2);
      }

      &[data-transform="uppercase"] {
        text-transform: uppercase;
      }

      &[data-transform="normal"] {
        text-transform: none;
      }
    }
  }
</style>
