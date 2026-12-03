<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import { formatDate, toDateTimeString } from "#lib/utils/date.js";
  import { useSplitText } from "#lib/actions/action.splitText.js";

  type HeroWorkProps = {
    compName?: string;
    className?: string;
    headline?: string;
    description?: string;
    postDate?: unknown;
    workType?: string;
    client?: string;
    agency?: string;
    colors?: ({ color?: string } | undefined)[];
  };

  const {
    compName = "HeroWork",
    className,
    headline,
    description,
    postDate,
    workType,
    client,
    agency,
    colors
  }: HeroWorkProps = $props();

  const formattedPostDate = $derived(toDateTimeString(postDate));
</script>

<header data-comp={compName} class={cx("hero-work stack-12 span-content", className)}>
  <div class="meta">
    {#if workType}
      <div>
        <span class="category-prefix">T.</span>
        <span class="category-text">{workType}</span>
      </div>
    {/if}
    {#if formattedPostDate}
      <div>
        <span class="category-prefix">Y.</span>
        <time datetime={formattedPostDate} class="category-text">{formatDate(formattedPostDate, "YYYY")}</time>
      </div>
    {/if}
    {#if client}
      <div>
        <span class="category-prefix">C.</span>
        <span class="category-text">{client}</span>
      </div>
    {/if}
    {#if agency}
      <div>
        <span class="category-prefix">A.</span>
        <span class="category-text">{agency}</span>
      </div>
    {/if}
  </div>
  {#if colors && colors?.length > 0}
    <div class="colors stack-space-6">
      {#each colors as color (color)}
        <div class="color-field" style={`background-color: ${color?.color};`}></div>
      {/each}
    </div>
  {/if}
  {#if headline}
    <Headline
      text={headline}
      tag="h1"
      className="hero-headline"
      splitTextAction={useSplitText}
      splitText={{ direction: "fromBottom", jumpingLetters: false }}
    />
  {/if}
  {#if description}
    <RichText className="hero-description" html={description} />
  {/if}
</header>

<style>
  @layer components {
    .meta {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      column-gap: calc(var(--spacing) * 6);
      row-gap: calc(var(--spacing) * 2);
      border-style: dashed;
      border-color: var(--color-neutral-700);
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
    }

    .category-prefix {
      color: var(--color-neutral-400);
    }

    .category-text {
      font-weight: var(--font-weight-medium);
      text-transform: uppercase;
      letter-spacing: var(--tracking-wider);
      color: var(--color-neutral-600);
    }

    .colors {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: calc(var(--spacing) * 4);
      font-family: var(--font-mono);
      text-align: center;
      color: var(--color-neutral-600);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
      text-transform: uppercase;
      margin-block-end: calc(var(--spacing) * 16);
    }

    .color-field {
      aspect-ratio: 1 / 1;
      inline-size: calc(var(--spacing) * 8);
      border-radius: var(--radius-full);
      outline: 1px solid var(--color-neutral-800);
      outline-offset: 2px;
    }
  }

  @layer utilities {
    .hero-work :global(.hero-headline) {
      text-align: center;
      font-size: var(--text-6xl);
      line-height: var(--text-6xl--line-height);
    }

    .hero-work :global(.hero-description) {
      gap: var(--spacing-fluid);

      @media (width >= 48rem) {
        columns: 2;
      }

      @media (width >= 80rem) {
        inline-size: calc(5 / 6 * 100%);
        margin-inline: auto;
      }
    }
  }
</style>
