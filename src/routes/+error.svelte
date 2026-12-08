<script lang="ts">
  import { page } from "$app/state";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import { jp } from "#lib/data/japanese.js";

  let isNotFound = $derived(page.status === 404);

  const ways = [
    { href: "/", title: "Index", description: "Back to the cover and the itinerary." },
    { href: "/work", title: "Work", description: "Projects, written up like recipes." },
    { href: "/blog", title: "Blog", description: "Notes from the road." },
    { href: "/photos", title: "Photos", description: "Plates from the camera bag." }
  ];
</script>

<svelte:head>
  <title>{isNotFound ? "Lost — page not found" : "Something went wrong"} · David Hellmann</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main id="content" class="error fluid-grid">
  <RunningHead className="error-head span-content" section="Detour" jp={jp.titleShort} folio={page.status} />

  <div class="body span-content">
    <SectionTitle
      tag="h1"
      jp={jp.lost}
      size="xl"
      title={isNotFound ? "Lost" : "Detour"}
      kicker={isNotFound ? "Page not found" : `Error ${page.status}`}
    />

    <div class="copy">
      <p class="lead">
        {#if isNotFound}
          This page isn't in the diary. Maybe it was torn out, maybe it never existed. Here are a few roads back.
        {:else}
          Something went wrong on the way to this page.
          {#if page.error?.message}<span class="message">{page.error.message}</span>{/if}
        {/if}
      </p>
      <HandNote arrow="down">pick a road</HandNote>
      <ol class="ways">
        {#each ways as way, i (way.href)}
          <TocEntry
            headingTag="h2"
            href={way.href}
            title={way.title}
            folio={String(i + 1).padStart(2, "0")}
            description={way.description}
          />
        {/each}
      </ol>
    </div>
  </div>
</main>

<style>
  @layer components {
    .error {
      padding-block: clamp(2rem, 6vw, 6rem);
      row-gap: clamp(2.5rem, 6vw, 5rem);
    }

    .body {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4rem);

      @media (width >= 64rem) {
        grid-template-columns: 1fr 1fr;
        align-items: end;
      }
    }

    .copy {
      display: grid;
      gap: 1.5rem;
      max-inline-size: 36rem;
    }

    .lead {
      font-size: var(--text-lg);
      line-height: var(--leading-normal);
    }

    .message {
      display: block;
      margin-block-start: 0.5em;
      font-size: var(--text-sm);
      color: var(--color-ink-soft);
    }

    .ways {
      display: grid;
      gap: 1.25rem;
      margin: 0;
      padding: 0;
    }
  }
</style>
