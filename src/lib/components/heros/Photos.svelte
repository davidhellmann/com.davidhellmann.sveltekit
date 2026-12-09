<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import { splitPhotoTitle } from "#lib/components/photos/photoTitle.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * Opener of a photo series: back link on top, brush caps title with the 写真集 watermark, then a quiet
   * meta row without rules (date · photos · camera · lens) and the intro text.
   */
  type HeroPhotosProps = {
    compName?: string;
    className?: string;
    headline?: string;
    exif?: { cameras?: string[]; lenses?: string[] };
    imageCount?: number;
    date?: unknown;
    description?: string | null;
    /** Link back to the overview, set above the title like on blog posts. */
    backLink?: { title: string; url: string };
  };

  const {
    compName = "HeroPhotos",
    className,
    headline,
    exif,
    imageCount,
    date,
    description,
    backLink
  }: HeroPhotosProps = $props();

  const parts = $derived(splitPhotoTitle(headline));
  /** A bare ISO date in the title repeats the Date row below, so it is not shown again. */
  const note = $derived(parts.note && !/^\d{4}-\d{2}-\d{2}$/.test(parts.note) ? parts.note : undefined);
  const cameras = $derived(exif?.cameras?.filter(Boolean) ?? []);
  const lenses = $derived(exif?.lenses?.filter(Boolean) ?? []);
</script>

{#if parts.title}
  <header data-comp={compName} class={cx("hero-photos", className)}>
    <div class="opener">
      {#if backLink}
        <a class="back marker" href={backLink.url}><span aria-hidden="true">←</span> {backLink.title}</a>
      {/if}
      <SectionTitle tag="h1" jp={jp.photoSet} title={parts.title} size="xl" className="hero-title">
        {#if note}
          <HandNote size="lg" className="hero-note">{note}</HandNote>
        {/if}
      </SectionTitle>

      <div class="aside">
        <dl class="meta">
          {#if date}
            <div class="meta-item">
              <dt>Date</dt>
              <dd><Time timestamp={date} icon={false} /></dd>
            </div>
          {/if}
          {#if imageCount}
            <div class="meta-item">
              <dt>Photos</dt>
              <dd class="tabular">{imageCount}</dd>
            </div>
          {/if}
          {#if cameras.length > 0}
            <div class="meta-item">
              <dt>{cameras.length > 1 ? "Cameras" : "Camera"}</dt>
              <dd>{cameras.join(", ")}</dd>
            </div>
          {/if}
          {#if lenses.length > 0}
            <div class="meta-item">
              <dt>{lenses.length > 1 ? "Lenses" : "Lens"}</dt>
              <dd>{lenses.join(", ")}</dd>
            </div>
          {/if}
        </dl>

        {#if description}
          <RichText html={description} className="hero-description" />
        {/if}
      </div>
    </div>
  </header>
{/if}

<style>
  @layer components {
    .hero-photos {
      color: var(--color-ink);
    }

    .opener {
      display: grid;
      justify-items: start;
      gap: clamp(1.5rem, 3vw, 2.5rem);
    }

    .back {
      margin-block-end: clamp(-1rem, -1vw, -0.25rem);
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: inherit;
    }

    .aside {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      min-inline-size: 0;
    }

    /* One quiet row: label over value, no rules. */
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem clamp(1.5rem, 3vw, 2.5rem);
      margin: 0;
      font-size: var(--text-sm);
      line-height: 1.35;
    }

    .meta-item {
      display: grid;
      gap: 0.2rem;
      align-content: start;
    }

    dt {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: var(--color-ink-soft);
    }

    dd {
      margin: 0;
      font-weight: 600;
      overflow-wrap: break-word;
    }

    .tabular {
      font-variant-numeric: tabular-nums;
    }
  }

  @layer utilities {
    .hero-photos :global(.hero-note) {
      margin-block-start: 0.75rem;
    }

    .hero-photos :global(.hero-description) {
      max-inline-size: var(--measure);
      font-size: var(--text-base);
      line-height: var(--leading-relaxed);
    }
  }
</style>
