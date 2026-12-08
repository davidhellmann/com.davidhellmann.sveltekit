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
    /* Book-style links: square ink buttons and printed underlines. No gradients, no shadows. */
    .link {
      display: inline-flex;
      align-items: center;
      font-family: var(--font-body);
      font-size: var(--text-sm);
      line-height: 1.2;
      font-weight: 700;
      text-wrap: pretty;
      color: inherit;
      text-decoration: none;
      transition:
        color var(--default-transition-duration) var(--default-transition-timing-function),
        background-color var(--default-transition-duration) var(--default-transition-timing-function),
        border-color var(--default-transition-duration) var(--default-transition-timing-function),
        text-decoration-thickness var(--default-transition-duration) var(--default-transition-timing-function);

      & :global(svg) {
        flex-shrink: 0;
      }

      &[data-gap="2"] {
        gap: calc(var(--spacing) * 2);
      }

      &[data-gap="4"] {
        gap: calc(var(--spacing) * 3);
      }

      &[data-gap="8"] {
        gap: calc(var(--spacing) * 6);
      }

      &[data-icon-position="left"] {
        flex-direction: row;
      }

      &[data-icon-position="right"] {
        flex-direction: row-reverse;
      }

      &:is([data-variant="primary"], [data-variant="secondary"], [data-variant="outline"]) {
        padding: 0.85em 1.35em 0.8em;
        border: var(--rule-thin) solid currentColor;
        letter-spacing: var(--tracking-wider);
        text-transform: uppercase;
        font-size: var(--text-xs);
      }

      /* Filled ink plate */
      &[data-variant="primary"] {
        background-color: var(--color-ink);
        border-color: var(--color-ink);
        color: var(--color-paper);

        &:hover,
        &:focus-visible,
        :global(.group:hover) & {
          background-color: var(--color-paper);
          color: var(--color-ink);
        }
      }

      /* Paper plate with ink frame */
      &[data-variant="secondary"] {
        background-color: var(--color-paper);
        border-color: var(--color-ink);
        color: var(--color-ink);

        &:hover,
        &:focus-visible,
        :global(.group:hover) & {
          background-color: var(--color-ink);
          color: var(--color-paper);
        }
      }

      /* Transparent frame in the surrounding ink (works on ink pages too) */
      &[data-variant="outline"] {
        background-color: transparent;

        &:hover,
        &:focus-visible,
        :global(.group:hover) & {
          text-decoration: underline var(--rule-thin);
          text-underline-offset: 0.3em;
        }
      }

      &[data-variant="inline"] {
        display: inline;
        font-weight: 600;
        text-decoration-line: underline;
        text-decoration-thickness: var(--rule-hair);
        text-underline-offset: 0.22em;

        &:hover,
        &:focus-visible,
        :global(.group:hover) & {
          text-decoration-thickness: 2px;
        }
      }
    }

    :global(:where([data-theme="dark"])) .link[data-variant="primary"] {
      background-color: var(--color-paper);
      border-color: var(--color-paper);
      color: var(--color-ink);

      &:hover,
      &:focus-visible {
        background-color: transparent;
        color: var(--color-paper);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .link {
        transition: none;
      }
    }
  }
</style>
