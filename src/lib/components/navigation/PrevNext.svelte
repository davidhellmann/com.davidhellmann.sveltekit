<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ContentLink } from "#lib/types/content.js";

  type PrevNextTheme = "default" | "photos" | "work";

  /**
   * Entry navigation in the same bold voice as the pagination: a small label
   * and the neighbouring entry's title set large in the brush face, no rules.
   *   ← PREVIOUS                                   NEXT →
   *   TITLE OF THE PREVIOUS                 TITLE OF THE NEXT
   * Uses currentColor, so it also works inside black bands.
   */
  type PrevNextProps = {
    prev?: ContentLink;
    next?: ContentLink;
    /** Kept for backwards compatibility; all variants share the book style. */
    theme?: PrevNextTheme;
    compName?: string;
    className?: string;
  };

  let {
    prev = undefined,
    next = undefined,
    theme = "default",
    compName = "PrevNext",
    className = ""
  }: PrevNextProps = $props();

  const getShortTitle = (title?: string) => title?.split(" (")[0]?.replaceAll("$", " ");
</script>

{#if prev || next}
  <nav aria-label="Entry navigation" data-comp={compName} data-variant={theme} class={cx("prev-next", className)}>
    {#if prev}
      <a href="/{prev.uri}" class="link" data-dir="prev">
        <span class="label">
          <span class="arrow" aria-hidden="true">←</span>
          Previous
        </span>
        <span class="title marker">{getShortTitle(prev.title)}</span>
      </a>
    {:else}
      <span class="link" data-dir="prev" data-empty="" aria-hidden="true"></span>
    {/if}

    {#if next}
      <a href="/{next.uri}" class="link" data-dir="next">
        <span class="label">
          Next
          <span class="arrow" aria-hidden="true">→</span>
        </span>
        <span class="title marker">{getShortTitle(next.title)}</span>
      </a>
    {:else}
      <span class="link" data-dir="next" data-empty="" aria-hidden="true"></span>
    {/if}
  </nav>
{/if}

<style>
  @layer components {
    .prev-next {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: clamp(2rem, 5vw, 3rem) var(--col-gap);
      color: inherit;

      @media (width >= 48rem) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .link {
      display: grid;
      align-content: start;
      justify-items: start;
      gap: 0.75rem;
      color: inherit;
      text-decoration: none;

      &[data-dir="next"] {
        justify-items: end;
        text-align: end;
      }

      &[data-empty] {
        display: none;

        @media (width >= 48rem) {
          display: block;
        }
      }
    }

    .label {
      display: inline-flex;
      align-items: baseline;
      gap: 0.5em;
      font-size: var(--text-sm);
      font-weight: 800;
      letter-spacing: var(--tracking-wider);
      text-transform: uppercase;
    }

    .arrow {
      font-size: 1.3em;
      letter-spacing: 0;
      transition: translate var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .title {
      max-inline-size: 16ch;
      font-family: var(--font-display);
      font-size: var(--text-4xl);
      font-weight: 900;
      line-height: 0.9;
      letter-spacing: 0.005em;
      text-transform: uppercase;
      text-wrap: balance;
      overflow-wrap: break-word;
    }

    a.link[data-dir="prev"]:hover .arrow {
      translate: -0.25em 0;
    }

    a.link[data-dir="next"]:hover .arrow {
      translate: 0.25em 0;
    }

    @media (prefers-reduced-motion: reduce) {
      .arrow {
        transition: none;
      }
    }
  }
</style>
