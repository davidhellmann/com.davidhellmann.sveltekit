<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import type { PageProps } from "./$types";
  import StackPhotos from "#lib/components/stacks/Photos.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import Seo from "#lib/components/seo/Seo.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import InkIllustration from "#lib/components/diary/InkIllustration.svelte";
  import { jp } from "#lib/data/japanese.js";

  let { data }: PageProps = $props();

  const photosEntry = $derived(data.photosEntry);
  const entries = $derived(data.entries);
  const page = $derived(data.page);
  const entryCount = $derived(data.entryCount ?? 0);
  const totalPages = $derived(data.totalPages ?? 1);

  /** The CMS custom title uses `$` as a line break; here it becomes a handwritten aside. */
  const noteLines = $derived(
    photosEntry?.customTitle
      ?.split("$")
      .map((line) => line.trim())
      .filter(Boolean) ?? []
  );
  const collections = $derived(`${entryCount} ${entryCount === 1 ? "collection" : "collections"}`);
  const kicker = $derived(totalPages > 1 ? `${collections} · Page ${page} of ${totalPages}` : collections);
</script>

{#if photosEntry?.seomatic}
  <Seo seo={photosEntry.seomatic} />
{/if}

<PageBand>
  <header class="photos-opener span-content">
    <div class="opener-grid">
      <SectionTitle tag="h1" jp={jp.photos} title="Photos" {kicker} size="xl" className="opener-title" />

      <div class="opener-aside">
        {#if page === 1 && photosEntry?.description}
          <RichText className="photos-intro" html={photosEntry.description} />
        {/if}
        <div class="opener-sketch">
          <InkIllustration name="chapter-photos" className="opener-drawing" sizes="(min-width: 64rem) 30vw, 90vw" />
          {#if page === 1 && noteLines.length > 0}
            <HandNote size="lg" arrow="up" className="opener-note">
              {#each noteLines as line, index (`${line}-${index}`)}
                {#if index > 0}<br />{/if}{line}
              {/each}
            </HandNote>
          {/if}
        </div>
      </div>
    </div>
  </header>
</PageBand>

<StackPhotos {entries} showPagination={true} totalItems={entryCount} {totalPages} {page} className="span-full" />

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
      display: grid;
      justify-items: end;
      gap: 0.5rem;
      max-inline-size: 34rem;
    }
  }

  @layer utilities {
    .photos-opener :global(.photos-intro) {
      max-inline-size: var(--measure);
      font-size: var(--text-lg);
      line-height: var(--leading-relaxed);
    }

    .opener-sketch :global(.opener-drawing) {
      inline-size: 100%;
    }

    .opener-sketch :global(.opener-note) {
      margin-inline-end: 10%;
      rotate: -2deg;
    }
  }
</style>
