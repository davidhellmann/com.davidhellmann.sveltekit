<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import StackPhotos from "#lib/components/stacks/Photos.svelte";
  import DiaryOpener from "#lib/components/blog/DiaryOpener.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import { cleanTitle } from "#lib/components/blog/diary.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const photosEntry = $derived(data.photosEntry);
  const entries = $derived(data.entries);
  const page = $derived(data.page);
  const entryCount = $derived(data.entryCount ?? 0);
  const totalPages = $derived(data.totalPages ?? 1);

  /** Same opener as the blog: the CMS title is the headline, "Photos" only as a fallback. */
  const title = $derived(cleanTitle(photosEntry?.customTitle) || "Photos");
  /** Until the CMS entry has a description, a short line keeps the opener from being only a title. */
  const intro = $derived(
    photosEntry?.description ||
      "<p>Collections from trips, bike rides and everyday walks. A handful of frames from each, in colour.</p>"
  );
</script>

{#if photosEntry?.seomatic}
  <Seo seo={photosEntry.seomatic} />
{/if}

<PageBand>
  <DiaryOpener
    className="span-content"
    {title}
    jp={jp.photos}
    kicker="Photos · pictures in collections"
    html={intro}
    illustration="chapter-photos"
    totalItems={entryCount}
    itemLabel={["collection", "collections"]}
    {page}
    {totalPages}
  />
</PageBand>

<StackPhotos {entries} showPagination={true} totalItems={entryCount} {totalPages} {page} className="span-full" />
