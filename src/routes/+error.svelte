<script lang="ts">
  import PageBand from "#lib/components/diary/PageBand.svelte";
  import { page } from "$app/state";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import TocEntry from "#lib/components/diary/TocEntry.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import InkIllustration from "#lib/components/diary/InkIllustration.svelte";
  import { jp } from "#lib/data/japanese.js";

  let isNotFound = $derived(page.status === 404);

  const ways = [
    { href: "/", title: "Index", description: "Back to the cover and the contents." },
    { href: "/work", title: "Work", description: "Client and side projects." },
    { href: "/blog", title: "Blog", description: "Notes on design and code." },
    { href: "/photos", title: "Photos", description: "Photographs, printed as plates." }
  ];
</script>

<svelte:head>
  <title>{isNotFound ? "Page not found" : "Something went wrong"} · David Hellmann</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<main id="content" class="error fluid-grid">
  <PageBand className="error-band">
    <div class="body span-content">
      <div class="title-col">
        <SectionTitle
          tag="h1"
          jp={jp.missing}
          size="xl"
          title={isNotFound ? "Missing page" : "Error"}
          kicker={isNotFound ? "404 · Not found" : `Error ${page.status}`}
        />
        {#if isNotFound}
          <InkIllustration name="lost-traveller" className="lost-drawing" sizes="(min-width: 64rem) 28rem, 80vw" />
        {/if}
      </div>

      <div class="copy">
        <p class="lead">
          {#if isNotFound}
            This page isn't in the notebook. Maybe it was torn out, maybe it never existed. Try one of these instead.
          {:else}
            Something went wrong on the way to this page.
            {#if page.error?.message}<span class="message">{page.error.message}</span>{/if}
          {/if}
        </p>
        <HandNote arrow="down">start here</HandNote>
        <ol class="ways">
          {#each ways as way (way.href)}
            <TocEntry headingTag="h2" href={way.href} title={way.title} description={way.description} />
          {/each}
        </ol>
      </div>
    </div>
  </PageBand>
</main>

<style>
  @layer components {
    .error {
      padding-block: 0 clamp(2rem, 6vw, 6rem);
    }

    .body {
      display: grid;
      gap: clamp(2.5rem, 5vw, 4rem);

      @media (width >= 64rem) {
        grid-template-columns: 1fr 1fr;
        align-items: end;
      }
    }

    .title-col {
      display: grid;
      gap: clamp(2rem, 4vw, 3rem);
      min-inline-size: 0;
    }

    .title-col :global(.lost-drawing) {
      inline-size: 100%;
      max-inline-size: 28rem;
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
