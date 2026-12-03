<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";

  type CategoryVariant = "blog" | "work";

  type CategoryProps = {
    compName?: string;
    className?: string;
    title?: string;
    variant?: CategoryVariant;
    icon?: HeroiconsIcons;
  };

  let { compName = "Category", className, title, variant = "blog", icon = "tag-outline" }: CategoryProps = $props();
</script>

{#if title}
  <div data-comp={compName} data-variant={variant} class={cx("category", className)}>
    <IconSprite {icon} size="relative" />
    {title}
  </div>
{/if}

<style>
  @layer components {
    .category {
      display: flex;
      align-items: center;
      gap: calc(var(--spacing) * 2);
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);

      & :global([data-comp="IconSprite"]) {
        translate: 0 -1px;
      }

      &[data-variant="work"] {
        background-color: color-mix(in oklch, var(--color-neutral-200) 50%, transparent);
        color: color-mix(in oklch, currentColor 60%, transparent);
        padding-inline: calc(var(--spacing) * 2.5);
        padding-block: calc(var(--spacing) * 1.5) calc(var(--spacing) * 1);
        border-radius: var(--radius-lg);
        align-self: flex-start;

        :global(:where([data-theme="dark"], [data-theme="dark"] *)) & {
          background-color: color-mix(in oklch, var(--color-neutral-950) 50%, transparent);
          color: color-mix(in oklch, currentColor 30%, transparent);
        }
      }
    }
  }
</style>
