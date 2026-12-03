<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { HeroiconsIcons } from "#lib/types/heroicons-icons.js";

  type Icon = HeroiconsIcons | undefined;
  type LinkVariant = "primary" | "secondary" | "outline" | "inline";
  type LinkIconPosition = "left" | "right" | "only";
  type LinkGapSize = 2 | 4 | 8;

  type LinkProps = {
    compName?: string;
    className?: string;
    text?: string;
    href: string;
    icon?: Icon;
    fakeLink?: boolean;
    variant?: LinkVariant;
    iconPosition?: LinkIconPosition;
    gapSize?: LinkGapSize;
    target?: string;
    rel?: string;
    download?: string | boolean;
  };

  let {
    compName = "Link",
    className,
    text,
    href,
    fakeLink,
    icon,
    iconPosition,
    gapSize = 4,
    variant = "primary",
    ...rest
  }: LinkProps = $props();

  const resolvedIconPosition = $derived(!text && icon ? "only" : iconPosition);
</script>

{#snippet iconSnippet()}
  <IconSprite {icon} size="relative" />
{/snippet}

{#if href && (text || icon)}
  <svelte:element
    this={fakeLink ? "div" : "a"}
    data-comp={compName}
    data-variant={variant}
    data-icon-position={resolvedIconPosition}
    data-gap={gapSize}
    href={fakeLink ? undefined : href}
    class={cx("link", className)}
    {...rest}
  >
    {#if icon}{@render iconSnippet()}{/if}
    {text}
  </svelte:element>
{/if}

<style>
  @layer components {
    .link {
      display: inline-flex;
      align-items: center;
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
      font-weight: var(--font-weight-semibold);
      text-wrap: pretty;
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      & :global(svg) {
        flex-shrink: 0;
      }

      &[data-gap="2"] {
        gap: calc(var(--spacing) * 2);
      }

      &[data-gap="4"] {
        gap: calc(var(--spacing) * 4);
      }

      &[data-gap="8"] {
        gap: calc(var(--spacing) * 8);
      }

      &[data-icon-position="left"] {
        flex-direction: row;

        & :global(svg) {
          margin-inline-end: calc(var(--spacing) * -2);
        }
      }

      &[data-icon-position="right"] {
        flex-direction: row-reverse;

        & :global(svg) {
          margin-inline-start: calc(var(--spacing) * -2);
        }
      }

      &[data-icon-position="only"] :global(svg) {
        margin-inline: calc(var(--spacing) * -2);
      }

      &[data-variant="primary"] {
        background-image: linear-gradient(to bottom, var(--color-neutral-800), var(--color-neutral-700));
        color: var(--color-neutral-200);
        padding-inline: calc(var(--spacing) * 5);
        padding-block: calc(var(--spacing) * 3);
        border-radius: var(--radius-full);
        border: 1px solid var(--color-neutral-700);
        box-shadow:
          0 0 0 2px var(--color-neutral-900),
          0 4px 6px -1px var(--color-neutral-900),
          0 2px 4px -2px var(--color-neutral-900);

        &:hover,
        :global(.group:hover) & {
          border-color: var(--color-neutral-600);
          box-shadow: 0 0 0 2px var(--color-neutral-900);
        }
      }

      &[data-variant="secondary"] {
        background-image: linear-gradient(to bottom, var(--color-neutral-200), var(--color-neutral-50));
        padding-inline: calc(var(--spacing) * 5);
        padding-block: calc(var(--spacing) * 3);
        border-radius: var(--radius-full);
        border: 1px solid var(--color-neutral-50);
        color: color-mix(in oklch, var(--color-accent-purple-900) 70%, transparent);
        box-shadow:
          0 0 0 2px var(--color-neutral-300),
          0 4px 6px -1px color-mix(in oklch, var(--color-neutral-900) 50%, transparent),
          0 2px 4px -2px color-mix(in oklch, var(--color-neutral-900) 50%, transparent);

        &:hover,
        :global(.group:hover) & {
          border-color: var(--color-white);
          box-shadow: 0 0 0 2px var(--color-neutral-300);
        }
      }

      &[data-variant="outline"] {
        padding-inline: calc(var(--spacing) * 5);
        padding-block: calc(var(--spacing) * 3);
        border-radius: var(--radius-full);
        border: 2px solid var(--color-neutral-50);
        box-shadow: 0 0 0 2px var(--color-neutral-50);

        &:hover,
        :global(.group:hover) & {
          border-color: color-mix(in oklch, var(--color-neutral-50) 80%, transparent);
          box-shadow: 0 0 0 2px color-mix(in oklch, var(--color-neutral-50) 80%, transparent);
        }
      }

      &[data-variant="inline"] {
        text-decoration: underline wavy var(--color-neon-orange);
        text-underline-offset: 4px;
        color: var(--color-accent-purple-700);

        &:hover,
        :global(.group:hover) & {
          text-underline-offset: 2px;
        }
      }
    }
  }
</style>
