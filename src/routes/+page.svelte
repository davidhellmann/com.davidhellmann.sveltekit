<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HomeCover from "#lib/components/home/HomeCover.svelte";
  import HomeContents from "#lib/components/home/HomeContents.svelte";
  import HomeLatestWork from "#lib/components/home/HomeLatestWork.svelte";
  import HomeLatestBlog from "#lib/components/home/HomeLatestBlog.svelte";
  import HomeLatestPhotos from "#lib/components/home/HomeLatestPhotos.svelte";
  import { buildChapters } from "#lib/components/home/home-content.js";

  let { data }: PageProps = $props();
  let entry = $derived(data.entry);
  let counts = $derived(data.counts);
  let chapters = $derived(buildChapters(counts));
</script>

{#if entry?.seomatic}
  <Seo seo={entry.seomatic} />
{/if}

<main id="content" class="home-main">
  <HomeCover customTitle={entry?.customTitle} description={entry?.description} nextId="contents" />

  <HomeContents id="contents" {chapters} nextId="latest-work" />

  <HomeLatestWork id="latest-work" entries={data.workEntries} total={counts.work} nextId="latest-blog" />
  <HomeLatestBlog id="latest-blog" entries={data.blogEntries} total={counts.blog} nextId="latest-photos" />
  <HomeLatestPhotos id="latest-photos" entries={data.photoEntries} total={counts.photos} />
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
