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
    /** Optional leading icon; the book style is text-only by default. */
    icon?: HeroiconsIcons | false;
  };

  let { compName = "Category", className, title, variant = "blog", icon = false }: CategoryProps = $props();
</script>

{#if title}
  <div data-comp={compName} data-variant={variant} class={cx("category", className)}>
    {#if icon}<IconSprite {icon} size="relative" />{/if}
    {title}
  </div>
{/if}

<style>
  @layer components {
    /* Small-caps kicker, like the chapter label above a recipe title. */
    .category {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--spacing) * 2);
      font-family: var(--font-body);
      font-size: var(--text-xs);
      line-height: 1.3;
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;

      & :global([data-comp="IconSprite"]) {
        translate: 0 -1px;
      }

      /* Framed label (square corners, hairline) for project types. */
      &[data-variant="work"] {
        align-self: flex-start;
        padding: 0.4em 0.65em 0.35em;
        border: var(--rule-hair) solid currentColor;
      }
    }
  }
</style>
