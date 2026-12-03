<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import Category from "#lib/components/text/Category.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import PlainText from "#lib/components/text/PlainText.svelte";
  import Link from "#lib/components/text/Link.svelte";

  type CardBlogTheme = "high" | "middle" | "low" | "default" | "dark";
  type CardBlogSize = "large" | "default";

  type CardBlogProps = {
    compName?: string;
    className?: string;
    headline: string;
    url: string;
    categoryTitle: string;
    postDate: unknown;
    descriptionPlain?: string;
    theme?: CardBlogTheme;
    size?: CardBlogSize;
  };

  let {
    compName = "CardBlog",
    className,
    headline,
    url,
    categoryTitle,
    postDate,
    descriptionPlain,
    theme = "default",
    size = "default"
  }: CardBlogProps = $props();
</script>

{#if headline && url}
  <a
    href={url}
    class={cx("card-blog group/card stack-4", className)}
    data-comp={compName}
    data-theme={theme}
    data-size={size}
    data-waypoint-target
  >
    <div class="meta">
      <Category title={categoryTitle} />
      <Time timestamp={postDate} />
    </div>
    {#if theme}
      <Headline preset={size === "large" ? "h1" : "h5"} text={headline} className="card-headline" />
    {/if}
    {#if descriptionPlain}
      <PlainText text={descriptionPlain} className="card-excerpt" />
    {/if}
    <Link
      className="blog-fake-link"
      href={url}
      text="This way!"
      fakeLink={true}
      variant="secondary"
      icon="arrow-right-outline"
      iconPosition="right"
    />
  </a>
{/if}

<style>
  @layer components {
    .card-blog {
      container-type: inline-size;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      color: var(--color-neutral-50);
      padding-inline: calc(var(--spacing) * 8);
      padding-block: calc(var(--spacing) * 12) calc(var(--spacing) * 20);
      border-radius: var(--radius-3xl);
      transform: translateZ(0);
      box-shadow: var(--shadow-md);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      @media (width >= 48rem) {
        padding-inline: calc(var(--spacing) * 10);
      }

      &:hover {
        box-shadow: var(--shadow-xl);
        translate: 0 calc(var(--spacing) * -0.5);
      }

      &[data-theme="high"],
      &[data-theme="middle"],
      &[data-theme="low"] {
        border: 4px solid color-mix(in oklch, var(--color-accent-purple-50) 20%, transparent);

        @media (width >= 48rem) {
          padding-inline: calc(var(--spacing) * 16);
          padding-block: calc(var(--spacing) * 20);
        }
      }

      &[data-theme="high"] {
        background-color: var(--color-accent-purple-600);
      }

      &[data-theme="middle"] {
        background-color: var(--color-accent-purple-500);
      }

      &[data-theme="low"] {
        background-color: var(--color-accent-purple-400);
      }

      &[data-theme="default"] {
        background-color: color-mix(in oklch, var(--color-neutral-300) 50%, transparent);
        color: var(--color-neutral-500);
        border: 4px solid var(--color-neutral-200);
      }

      &[data-theme="dark"] {
        background-color: color-mix(in oklch, var(--color-neutral-950) 60%, transparent);
        border: 2px solid color-mix(in oklch, var(--color-neutral-800) 50%, transparent);
        box-shadow: var(--shadow-lg);
        color: var(--color-neutral-100);
      }

      @media (hover: hover) {
        &:hover :global(.blog-fake-link),
        &:focus-visible :global(.blog-fake-link) {
          translate: 0 -50%;
          scale: 1;
          opacity: 1;
        }
      }
    }

    .meta {
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      column-gap: calc(var(--spacing) * 6);

      @container (width >= 24rem) {
        flex-direction: row;
        align-items: center;
      }
    }

    .card-blog :global(.card-headline) {
      max-inline-size: 22ch;
    }

    .card-blog :global(.card-excerpt) {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-blog :global(.blog-fake-link) {
      position: absolute;
      inset-inline-end: calc(var(--spacing) * 6);
      inset-block-end: 0;
      translate: 0 50%;
      scale: 0.5;
      opacity: 0;
      transition: all 300ms var(--ease-out);
    }
  }
</style>
