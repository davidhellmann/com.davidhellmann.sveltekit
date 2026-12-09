<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HeroBlog from "#lib/components/heros/Blog.svelte";
  import ContentBuilder from "#lib/components/builders/ContentBuilder.svelte";
  import PrevNext from "#lib/components/navigation/PrevNext.svelte";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import { estimateReadingMinutes } from "#lib/components/blog/diary.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const entry = $derived(data.entry);
  const readingMinutes = $derived(estimateReadingMinutes(entry?.contentBuilder));
  const author = $derived(entry?.authors?.[0]?.fullName ?? undefined);
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<article class="blog-article">
  <PageBand>
    <HeroBlog
      headline={entry?.customTitle ?? entry?.title}
      backButton={{ title: "Blog overview", url: "/blog" }}
      category={entry?.category}
      topics={entry?.topics}
      postDate={entry?.postDate}
      updatedDate={entry?.postUpdateDate}
      lede={entry?.description}
      {author}
      {readingMinutes}
    />
  </PageBand>

  <ContentBuilder blockTypes={entry?.contentBuilder} />

  <p class="end-mark">
    <KanjiTag text={jp.end} label="End of entry" size="sm" orientation="horizontal" />
  </p>
</article>

<PrevNext prev={entry?.prev} next={entry?.next} className="span-content" />

<style>
  @layer components {
    .blog-article {
      grid-column: full;
      display: grid;
      grid-template-columns: subgrid;
      row-gap: clamp(2.5rem, 6vw, 5rem);
    }

    .end-mark {
      grid-column: content;

      @media (width >= 48rem) {
        grid-column: col-2 / content-end;
      }

      @media (width >= 64rem) {
        grid-column: col-4 / content-end;
      }
    }
  }
</style>
