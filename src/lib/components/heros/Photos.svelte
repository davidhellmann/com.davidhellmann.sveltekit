<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import InkRule from "#lib/components/diary/InkRule.svelte";
  import Time from "#lib/components/text/Time.svelte";
  import RichText from "#lib/components/text/RichText.svelte";
  import { splitPhotoTitle } from "#lib/components/photos/photoTitle.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * Opener spread of a photo series: brush caps title with the 写真集 banner,
   * a recipe-style meta row (date · plates · camera · lens) and the intro text.
   */
  type HeroPhotosProps = {
    compName?: string;
    className?: string;
    headline?: string;
    exif?: { cameras?: string[]; lenses?: string[] };
    imageCount?: number;
    date?: unknown;
    description?: string | null;
  };

  const {
    compName = "HeroPhotos",
    className,
    headline,
    exif,
    imageCount,
    date,
    description
  }: HeroPhotosProps = $props();

  const parts = $derived(splitPhotoTitle(headline));
  const cameras = $derived(exif?.cameras?.filter(Boolean) ?? []);
  const lenses = $derived(exif?.lenses?.filter(Boolean) ?? []);
</script>

{#if parts.title}
  <header data-comp={compName} class={cx("hero-photos", className)}>
    <div class="opener">
      <SectionTitle
        tag="h1"
        jp={jp.photoSet}
        title={parts.title}
        kicker="Photo series"
        size="xl"
        className="hero-title"
      >
        {#if parts.note}
          <HandNote size="lg" className="hero-note">{parts.note}</HandNote>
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
              <dt>Plates</dt>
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

    <InkRule weight="thick" />
  </header>
{/if}

<style>
  @layer components {
    .hero-photos {
      display: grid;
      gap: clamp(1.5rem, 3vw, 2.5rem);
      color: var(--color-ink);
    }

    .opener {
      display: grid;
      gap: clamp(2rem, 4vw, 3rem);

      @media (width >= 64rem) {
        grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
        column-gap: var(--col-gap);
        align-items: end;
      }
    }

    .aside {
      display: grid;
      gap: clamp(1.25rem, 2.5vw, 2rem);
      min-inline-size: 0;
    }

    .meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
      margin: 0;
      border-block-start: var(--rule-thin) solid currentColor;
    }

    .meta-item {
      display: grid;
      gap: 0.3rem;
      align-content: start;
      padding-block: 0.75rem;
      padding-inline-end: 1rem;
      border-block-end: var(--rule-hair) solid var(--color-pencil);
    }

    dt {
      font-size: var(--text-2xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    dd {
      margin: 0;
      font-size: var(--text-sm);
      font-weight: 800;
      line-height: var(--leading-snug);
      overflow-wrap: anywhere;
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
