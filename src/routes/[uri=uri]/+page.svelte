<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import { jp } from "#lib/data/japanese.js";
  import Seo from "#lib/components/seo/Seo.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import RichText from "#lib/components/text/RichText.svelte";

  let { data }: PageProps = $props();
  let entry = $derived(data.entry);

  let lines = $derived(
    (entry.customTitle || entry.title || "")
      .split("$")
      .map((line) => line.trim())
      .filter(Boolean)
  );
</script>

{#if entry.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<main id="content" class="book-page fluid-grid" data-section="page">
  <article class="book-article">
    <PageBand>
      <div class="book-intro">
        <RunningHead className="book-head" section={entry.title ?? ""} jp={jp.titleShort} />

        <header class="book-header">
          <h1 class="book-title">
            {#each lines as line, index (`${line}-${index}`)}
              <span class="book-line">{line}</span>
            {/each}
          </h1>
        </header>
      </div>
    </PageBand>

    {#if entry.description}
      <RichText className="book-body" html={entry.description as string} />
    {/if}
  </article>
</main>

<style>
  @layer components {
    .book-page {
      padding-block: 0 clamp(4.5rem, 11vw, 10rem);
    }

    .book-article {
      grid-column: full;
      display: grid;
      grid-template-columns: subgrid;
      row-gap: clamp(2.5rem, 6vw, 4.5rem);
    }

    .book-intro,
    .book-article > :global(.book-body) {
      grid-column: content;
      min-inline-size: 0;

      @media (width >= 64rem) {
        grid-column: col-2 / span 10;
      }
    }

    .book-intro {
      display: grid;
      gap: clamp(2rem, 5vw, 3.5rem);
    }

    .book-header {
      container-type: inline-size;
    }

    .book-title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.86;
      letter-spacing: 0.005em;
      font-size: clamp(2.75rem, 12cqi, 9rem);
      overflow-wrap: anywhere;
      hyphens: manual;
      text-wrap: balance;
    }

    .book-line {
      display: block;
    }
  }

  @layer utilities {
    .book-page :global(.book-head) {
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    .book-page :global(.book-body) {
      max-inline-size: var(--measure);

      @media (width >= 64rem) {
        /* ~2 of the article's 10 columns, like a book's wide inner margin */
        margin-inline-start: 20%;
      }
    }
  }
</style>
