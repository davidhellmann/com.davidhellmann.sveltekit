<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HomeCover from "#lib/components/home/HomeCover.svelte";
  import HomeContents from "#lib/components/home/HomeContents.svelte";
  import HomeLatestWork from "#lib/components/home/HomeLatestWork.svelte";
  import HomeLatestBlog from "#lib/components/home/HomeLatestBlog.svelte";
  import HomeLatestPhotos from "#lib/components/home/HomeLatestPhotos.svelte";
  import { buildChapters, buildCoverBlurb } from "#lib/components/home/home-content.js";

  let { data }: PageProps = $props();
  let entry = $derived(data.entry);
  let counts = $derived(data.counts);
  let chapters = $derived(buildChapters(counts));
  let blurb = $derived(buildCoverBlurb(counts));
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<main id="content" class="home-main">
  <PageBand>
    <HomeCover
      className="span-content"
      customTitle={entry?.customTitle}
      description={entry?.description}
      {blurb}
      nextId="contents"
    />
  </PageBand>

  <HomeContents id="contents" {chapters} />

  <HomeLatestWork entries={data.workEntries} total={counts.work} />
  <HomeLatestBlog entries={data.blogEntries} total={counts.blog} />
  <HomeLatestPhotos entries={data.photoEntries} total={counts.photos} />
</main>

<style>
  @layer components {
    .home-main {
      position: relative;
      background-color: var(--color-paper);
      color: var(--color-ink);
      overflow-x: clip;
    }
  }
</style>
