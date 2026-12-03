<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";
  import { formatDate, toDateTimeString, type DateFormat } from "#lib/utils/date.js";

  type TimeProps = {
    compName?: string;
    className?: string;
    timestamp?: unknown;
    text?: string;
    format?: DateFormat | (string & {});
    icon?: HeroiconsIcons | false;
  };

  const {
    compName = "Time",
    className,
    timestamp,
    text,
    format = "DD. MMM YYYY",
    icon = "calendar-outline"
  }: TimeProps = $props();

  const formattedTimestamp = $derived(toDateTimeString(timestamp));
  const formattedLabel = $derived(formatDate(formattedTimestamp, format));
</script>

{#if formattedTimestamp || text}
  <div data-comp={compName} class={cx("time", className)}>
    {#if icon}
      <IconSprite {icon} size="relative" />
    {/if}
    {#if text && !formattedTimestamp}{text}{/if}
    {#if formattedTimestamp && !text}
      <time datetime={formattedTimestamp}>{formattedLabel ?? formattedTimestamp}</time>
    {/if}
  </div>
{/if}

<style>
  @layer components {
    .time {
      display: flex;
      align-items: center;
      gap: calc(var(--spacing) * 2);
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);

      & :global([data-comp="IconSprite"]) {
        translate: 0 -1px;
      }
    }
  }
</style>
