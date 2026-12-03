<script lang="ts">
  import type { Action } from "svelte/action";
  import { cx } from "#lib/utils/classNames.js";
  import type { SplitTextOptions } from "#lib/actions/action.splitText.js";

  type HeadlineTags = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  type HeadlinePreset = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  type HeadlineFamily = "decorative" | "sans" | "serif" | "mono";
  type SplitTextAction = Action<HTMLElement, SplitTextOptions | undefined>;

  const noAction: SplitTextAction = () => {};

  type HeadlineProps = {
    compName?: string;
    tag?: HeadlineTags;
    text?: string;
    preset?: HeadlinePreset;
    family?: HeadlineFamily;
    className?: string;
    splitTextAction?: SplitTextAction;
    splitText?: SplitTextOptions;
  };

  const {
    compName = "Headline",
    tag = "h2",
    text,
    preset = "h2",
    family = "serif",
    className,
    splitTextAction = noAction,
    splitText,
    ...rest
  }: HeadlineProps = $props();

  let hasSplitText = $derived(splitTextAction !== noAction);
</script>

{#if text}
  <!-- SplitText replaces the text node Svelte would update, so remount on text change. -->
  {#key text}
    <svelte:element
      this={tag}
      data-comp={compName}
      data-preset={preset}
      data-family={family}
      data-split-text={hasSplitText ? "" : undefined}
      class={cx("headline", className)}
      use:splitTextAction={splitText}
      {...rest}
    >
      {text}
    </svelte:element>
  {/key}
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

      &[data-family="decorative"] {
        font-family: var(--font-decorative);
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
