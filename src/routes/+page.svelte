<script lang="ts">
  import type { PageProps } from "./$types";
  import Seo from "#lib/components/seo/Seo.svelte";
  import HomeCover from "#lib/components/home/HomeCover.svelte";
  import HomeItinerary from "#lib/components/home/HomeItinerary.svelte";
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
  <div class="fluid-grid">
    <HomeCover
      className="span-content"
      customTitle={entry?.customTitle}
      description={entry?.description}
      heroImage={entry?.heroImage?.[0]}
      {blurb}
      nextId="itinerary"
    />
  </div>

  <HomeItinerary id="itinerary" {chapters} />

  <!-- Book folios continue from the cover (01) and the itinerary spread (02–03). -->
  <HomeLatestWork entries={data.workEntries} total={counts.work} folio={4} />
  <HomeLatestBlog entries={data.blogEntries} total={counts.blog} folio={6} />
  <HomeLatestPhotos entries={data.photoEntries} total={counts.photos} folio={8} />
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
