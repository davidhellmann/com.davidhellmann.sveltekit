<script lang="ts">
  import type { PageProps } from "./$types";
  import StackPhotos from "#lib/components/stacks/Photos.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import PhotosCamera from "#lib/components/illustrations/PhotosCamera.svelte";
  import { toFolio } from "#lib/components/photos/plates.js";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const photosEntry = $derived(data.photosEntry);
  const entries = $derived(data.entries);
  const page = $derived(data.page);
  const entryCount = $derived(data.entryCount ?? 0);
  const totalPages = $derived(data.totalPages ?? 1);
  const startIndex = $derived((page - 1) * (data.limit ?? entries.length));

  /** The CMS custom title uses `$` as a line break; here it becomes a handwritten aside. */
  const noteLines = $derived(
    photosEntry?.customTitle
      ?.split("$")
      .map((line) => line.trim())
      .filter(Boolean) ?? []
  );
  const collections = $derived(`${entryCount} ${entryCount === 1 ? "collection" : "collections"}`);
  const kicker = $derived(
    totalPages > 1 ? `${collections} · Page ${toFolio(page)} of ${toFolio(totalPages)}` : collections
  );
</script>

{#if photosEntry?.seomatic}
  <Seo seo={photosEntry.seomatic} />
{/if}

<RunningHead className="span-content" section="Photos" jp={jp.photos} folio={page} />

<header class="photos-opener span-content">
  <div class="opener-grid">
    <SectionTitle tag="h1" jp={jp.photos} title="Photos" {kicker} size="xl" className="opener-title" />

    <div class="opener-aside">
      {#if page === 1 && photosEntry?.description}
        <RichText className="photos-intro" html={photosEntry.description} />
      {/if}
      <div class="opener-sketch">
        <PhotosCamera className="opener-camera" />
        {#if page === 1 && noteLines.length > 0}
          <HandNote size="lg" arrow="left" className="opener-note">
            {#each noteLines as line, index (`${line}-${index}`)}
              {#if index > 0}<br />{/if}{line}
            {/each}
          </HandNote>
        {/if}
      </div>
    </div>
  </div>

  <InkRule weight="thick" />
</header>

<StackPhotos
  {entries}
  showPagination={true}
  totalItems={entryCount}
  {totalPages}
  {page}
  {startIndex}
  className="span-full"
/>

<style>
  @layer components {
    .photos-opener {
      display: grid;
      gap: clamp(1.5rem, 3vw, 2.5rem);
    }

    .opener-grid {
      display: grid;
      gap: clamp(2rem, 5vw, 3rem);

      @media (width >= 64rem) {
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        column-gap: var(--col-gap);
        align-items: end;
      }
    }

    .opener-aside {
      display: grid;
      gap: clamp(1.5rem, 3vw, 2.5rem);
      min-inline-size: 0;
    }

    .opener-sketch {
      display: flex;
      align-items: center;
      gap: clamp(0.75rem, 2vw, 1.5rem);
    }
  }

  @layer utilities {
    .photos-opener :global(.photos-intro) {
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      line-height: var(--leading-relaxed);
    }

    .opener-sketch :global(.opener-camera) {
      inline-size: clamp(6.5rem, 14vw, 10rem);
      flex: none;
    }
  }
</style>
