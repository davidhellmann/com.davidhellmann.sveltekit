<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import Category from "#lib/components/text/Category.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import PlainText from "#lib/components/text/PlainText.svelte";

  type CardBlogTheme = "high" | "middle" | "low" | "default" | "dark";
  type CardBlogSize = "large" | "default";

  /**
   * A diary entry as a printed card: square, ruled, ink on paper.
   * `theme` sets the weight of the top rule (high → thick brush, low → hairline);
   * `dark` renders an ink page. Props are unchanged from the previous card.
   */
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

  const title = $derived(headline?.replaceAll("$", " "));
</script>

{#if headline && url}
  <a
    href={url}
    class={cx("card-blog", className)}
    data-comp={compName}
    data-tone={theme}
    data-theme={theme === "dark" ? "dark" : undefined}
    data-size={size}
    data-waypoint-target
  >
    <div class="meta">
      <Category title={categoryTitle} />
      <span class="leader" aria-hidden="true"></span>
      <Time timestamp={postDate} className="card-time" />
    </div>
    <Headline preset={size === "large" ? "h3" : "h5"} text={title} className="card-headline" />
    {#if descriptionPlain}
      <PlainText text={descriptionPlain} className="card-excerpt" />
    {/if}
    <span class="read" aria-hidden="true">Read entry →</span>
  </a>
{/if}

<style>
  @layer components {
    .card-blog {
      container-type: inline-size;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 0.9rem;
      block-size: 100%;
      padding-block: 1.1rem 1.4rem;
      border-block-start: var(--rule-thin) solid currentColor;
      color: var(--color-ink);
      text-decoration: none;

      &[data-tone="high"] {
        border-block-start-width: var(--rule-thick);
      }

      &[data-tone="low"],
      &[data-tone="default"] {
        border-block-start-width: var(--rule-hair);
      }

      &[data-tone="dark"] {
        padding-inline: clamp(1rem, 3vw, 1.75rem);
        background-color: var(--color-ink);
        color: var(--color-paper);
      }

      &[data-size="large"] {
        gap: 1.1rem;
        padding-block-end: 1.75rem;
      }
    }

    .meta {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
    }

    .leader {
      flex: 1 1 1rem;
      min-inline-size: 1rem;
      border-block-end: var(--leader);
      translate: 0 -0.3em;
    }

    .read {
      margin-block-start: auto;
      font-family: var(--font-hand);
      font-size: var(--text-sm);
      transition: translate var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .card-blog:hover .read,
    .card-blog:focus-visible .read {
      translate: 0.35em 0;
    }

    @media (prefers-reduced-motion: reduce) {
      .read {
        transition: none;
      }
    }
  }

  @layer utilities {
    .card-blog :global(.card-headline) {
      max-inline-size: 24ch;
      color: inherit;
      font-weight: 800;
      letter-spacing: -0.015em;
      text-wrap: balance;
    }

    .card-blog:is(:hover, :focus-visible) :global(.card-headline) {
      text-decoration: underline var(--rule-thin);
      text-underline-offset: 0.18em;
    }

    .card-blog :global(.card-time) {
      font-size: var(--text-xs);
    }

    .card-blog :global(.card-excerpt) {
      max-inline-size: var(--measure);
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      display: -webkit-box;
      -webkit-line-clamp: 3;
      line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
</style>
