<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ContentLink } from "#lib/types/content.js";
  import { jp } from "#lib/data/japanese.js";

  type PrevNextTheme = "default" | "photos" | "work";

  /**
   * Book-style entry navigation, like the last line of a spread:
   *   ← 前 PREVIOUS                         NEXT 次 →
   *   Title of the previous entry     Title of the next entry
   * Ink on whatever paper it sits on (uses currentColor), so it also works on ink pages.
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
          <span class="jp" lang="ja" aria-hidden="true">{jp.prev}</span>
          Previous
        </span>
        <span class="title">{getShortTitle(prev.title)}</span>
      </a>
    {:else}
      <span class="link" data-dir="prev" data-empty="" aria-hidden="true"></span>
    {/if}

    {#if next}
      <a href="/{next.uri}" class="link" data-dir="next">
        <span class="label">
          Next
          <span class="jp" lang="ja" aria-hidden="true">{jp.next}</span>
          <span class="arrow" aria-hidden="true">→</span>
        </span>
        <span class="title">{getShortTitle(next.title)}</span>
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
      border-block-start: var(--rule-thick) solid currentColor;
      border-block-end: var(--rule-hair) solid currentColor;
      color: inherit;

      @media (width >= 48rem) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .link {
      display: grid;
      align-content: start;
      gap: 0.6rem;
      padding-block: clamp(1.25rem, 3vw, 2rem);
      color: inherit;
      text-decoration: none;

      &[data-dir="next"] {
        justify-items: end;
        text-align: end;
        border-block-start: var(--rule-hair) solid currentColor;

        @media (width >= 48rem) {
          border-block-start: 0;
          border-inline-start: var(--rule-hair) solid currentColor;
          padding-inline-start: var(--col-gap);
        }
      }

      &[data-dir="prev"] {
        @media (width >= 48rem) {
          padding-inline-end: var(--col-gap);
        }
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
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
    }

    .arrow {
      font-size: 1.3em;
      letter-spacing: 0;
      transition: translate var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .jp {
      font-family: var(--font-jp);
      font-size: 1.15em;
      letter-spacing: 0;
    }

    .title {
      max-inline-size: 28ch;
      font-size: var(--text-lg);
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: -0.015em;
      text-wrap: balance;
      overflow-wrap: break-word;
    }

    a.link:hover .title,
    a.link:focus-visible .title {
      text-decoration: underline var(--rule-thin);
      text-underline-offset: 0.18em;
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
