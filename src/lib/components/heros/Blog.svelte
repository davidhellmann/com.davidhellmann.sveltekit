<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import { useSplitText } from "#lib/actions/action.splitText.js";

  type HeroBlogProps = {
    compName?: string;
    className?: string;
    headline?: string;
    backButton?: {
      title?: string;
      url?: string;
    };
    category?: (
      | {
          title?: string;
          url?: string;
        }
      | undefined
    )[];
    topics?: (
      | {
          title?: string;
          url?: string;
        }
      | undefined
    )[];
  };

  const { compName = "HeroBlog", className, headline, category, topics, backButton }: HeroBlogProps = $props();
</script>

{#if headline}
  <header data-comp={compName} class={cx("hero-blog stack-12 span-xl", className)}>
    {#if backButton?.url && backButton?.title}
      <a class="back" href={backButton?.url}>
        <IconSprite icon="arrow-left-outline" size={20} className="back-icon" />
        {backButton?.title}
      </a>
    {/if}
    <Headline
      text={headline}
      tag="h1"
      className="hero-headline"
      splitTextAction={useSplitText}
      splitText={{ direction: "fromBottom", jumpingLetters: false }}
    />
    {#if (category && category.length > 0) || (topics && topics.length > 0)}
      <div class="meta stack-1">
        {#if category && category.length > 0}
          <ul class="meta-list">
            <li class="meta-label">category:&nbsp;</li>
            {#each category as cat, i (cat?.url ?? i)}
              {#if cat}
                <li>
                  <a class="meta-link" href={cat.url}>{cat.title}</a>{#if i < category.length - 1},&nbsp;{/if}
                </li>
              {/if}
            {/each}
          </ul>
        {/if}

        {#if topics && topics.length > 0}
          <ul class="meta-list">
            <li class="meta-label">topics:&nbsp;</li>
            {#each topics as topic, i (topic?.url ?? i)}
              {#if topic}
                <li>
                  <a class="meta-link" href={topic.url}>{topic.title}</a>{#if i < topics.length - 1},&nbsp;{/if}
                </li>
              {/if}
            {/each}
          </ul>
        {/if}
      </div>
    {/if}
  </header>
{/if}

<style>
  @layer components {
    .back {
      display: flex;
      align-items: center;
      gap: calc(var(--spacing) * 3);
      font-family: var(--font-mono);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
      color: var(--color-neutral-500);
    }

    .meta {
      display: flex;
      flex-direction: column;
      border-block: 1px dashed var(--color-neutral-400);
      padding-block: calc(var(--spacing) * 3);
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
    }

    .meta-list {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
    }

    .meta-label {
      text-transform: uppercase;
      font-weight: var(--font-weight-bold);
      letter-spacing: var(--tracking-widest);
      color: var(--color-neutral-500);
    }

    .meta-link {
      text-transform: uppercase;
      font-weight: var(--font-weight-bold);
      letter-spacing: var(--tracking-widest);
      color: var(--color-accent-purple-700);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        color: var(--color-accent-purple-500);
      }
    }
  }

  @layer utilities {
    .hero-blog :global(.back-icon) {
      background-color: var(--color-neutral-300);
      color: var(--color-neutral-500);
      border-radius: var(--radius-full);
      inline-size: calc(var(--spacing) * 8);
      block-size: calc(var(--spacing) * 8);
      padding: calc(var(--spacing) * 2);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .back:hover :global(.back-icon) {
      color: var(--color-white);
      background-color: var(--color-accent-purple-700);
    }

    .hero-blog :global(.hero-headline) {
      max-inline-size: 20ch;
      font-size: var(--text-5xl);
      line-height: var(--text-5xl--line-height);
    }
  }
</style>
