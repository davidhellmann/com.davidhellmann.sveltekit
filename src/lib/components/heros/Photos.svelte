<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Headline from "#lib/components/text/Headline.svelte";
  import { useSplitText } from "#lib/actions/action.splitText.js";

  type HeroPhotosProps = {
    compName?: string;
    className?: string;
    headline?: string;
    exif?: { cameras?: string[]; lenses?: string[] };
    imageCount?: number;
  };

  const { compName = "HeroPhotos", className, headline, exif, imageCount }: HeroPhotosProps = $props();

  const _headline = $derived(headline?.split(" (")?.[0] ?? headline);
</script>

{#if _headline}
  <header data-comp={compName} class={cx("hero-photos span-xl", className)}>
    <div>
      {#if imageCount}
        <span class="count-badge">
          {imageCount}
        </span>
      {/if}
      <Headline
        text={_headline}
        tag="h1"
        className="hero-headline"
        splitTextAction={useSplitText}
        splitText={{ direction: "fromBottom", jumpingLetters: false }}
      />
      <div class="gear">
        {#if exif?.cameras}
          <span class="gear-list">{exif?.cameras.join(", ")}</span>
        {/if}
        {#if exif?.lenses}
          <span class="gear-list">{exif?.lenses.join(", ")}</span>
        {/if}
      </div>
    </div>
  </header>
{/if}

<style>
  @layer components {
    .hero-photos {
      color: var(--color-black);
      display: flex;
      align-items: flex-start;
      gap: calc(var(--spacing) * 8);
    }

    .count-badge {
      font-family: var(--font-mono);
      font-size: var(--text-base);
      font-weight: var(--font-weight-bold);
      margin-block-end: calc(var(--spacing) * 2);
      background-color: red;
      align-self: flex-start;
      line-height: 1cap;
      inline-size: calc(var(--spacing) * 14);
      block-size: calc(var(--spacing) * 14);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--radius-full);
      color: var(--color-white);
    }

    .gear {
      display: flex;
      gap: calc(var(--spacing) * 8);
      margin-block-start: calc(var(--spacing) * 2);
    }

    .gear-list {
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      font-weight: var(--font-weight-medium);
      color: var(--color-neutral-400);
    }
  }

  @layer utilities {
    .hero-photos :global(.hero-headline) {
      max-inline-size: 20ch;
      font-size: var(--text-3xl);
      line-height: var(--text-3xl--line-height);
      font-family: var(--font-sans);
      font-weight: var(--font-weight-extrabold);
    }
  }
</style>
