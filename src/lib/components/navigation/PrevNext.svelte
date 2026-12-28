<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { ContentLink } from "#lib/types/content.js";

  type PrevNextTheme = "default" | "photos" | "work" | "project";

  type PrevNextProps = {
    prev?: ContentLink;
    next?: ContentLink;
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

  const getShortTitle = (title?: string) => {
    return title?.split(" (")[0];
  };
</script>

<nav aria-label="Entry navigation" data-comp={compName} data-theme={theme} class={cx("prev-next", className)}>
  {#if prev}
    <a href="/{prev.uri}" class="prev-next-link" data-single={!next ? "" : undefined}>
      <IconSprite icon="arrow-left-outline" size={20} className="prev-next-icon" />
      <span class="prev-next-text">
        <span class="prev-next-label">Previous</span>
        <span class="prev-next-title">{getShortTitle(prev.title)}</span>
      </span>
    </a>
  {/if}

  {#if next}
    <a href="/{next.uri}" class="prev-next-link is-next" data-single={!prev ? "" : undefined}>
      <IconSprite icon="arrow-right-outline" size={20} className="prev-next-icon" />
      <span class="prev-next-text is-end">
        <span class="prev-next-label">Next</span>
        <span class="prev-next-title">{getShortTitle(next.title)}</span>
      </span>
    </a>
  {/if}
</nav>

<style>
  @layer components {
    .prev-next {
      --divider-color: var(--color-neutral-300);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-block: calc(var(--spacing) * 16) calc(var(--spacing) * 24);
      inline-size: 100%;
      max-inline-size: var(--container-2xl);
      margin-inline: auto;
      border: 1px solid var(--divider-color);
      border-radius: var(--radius-4xl);
      box-shadow: var(--shadow-xs);
      overflow: hidden;

      @media (width >= 48rem) {
        flex-direction: row;
        border-radius: var(--radius-full);
      }

      &[data-theme="default"] {
        background-color: var(--color-neutral-100);
        box-shadow: var(--shadow-xs);

        .prev-next-link:hover {
          color: var(--color-black);
          background-color: var(--color-neutral-50);
        }
      }

      &[data-theme="photos"] {
        .prev-next-link:hover {
          color: var(--color-black);
          background-color: var(--color-neutral-50);
        }
      }

      &[data-theme="work"] {
        --divider-color: var(--color-neutral-700);
        background-color: var(--color-neutral-800);
        border-color: var(--color-neutral-700);

        .prev-next-link:hover {
          background-color: var(--color-neutral-700);
        }
      }

      /* Takes the text colour of the surface it sits on. */
      &[data-theme="project"] {
        --divider-color: color-mix(in oklch, currentColor 25%, transparent);
        box-shadow: none;

        .prev-next-link:hover {
          background-color: color-mix(in oklch, currentColor 8%, transparent);
        }

        .prev-next-label {
          color: inherit;
        }
      }
    }

    .prev-next-link {
      display: flex;
      align-items: center;
      gap: calc(var(--spacing) * 4);
      font-size: var(--text-sm);
      line-height: var(--text-sm--line-height);
      font-family: var(--font-mono);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
      inline-size: 100%;
      padding: calc(var(--spacing) * 4);
      block-size: 100%;

      @media (width >= 48rem) {
        inline-size: 50%;
      }

      &[data-single] {
        inline-size: 100%;
      }

      &.is-next {
        flex-direction: row-reverse;
      }

      & + & {
        border-block-start: 1px solid var(--divider-color);

        @media (width >= 48rem) {
          border-block-start: 0;
          border-inline-start: 1px solid var(--divider-color);
        }
      }
    }

    .prev-next-text {
      display: flex;
      flex-direction: column;

      &.is-end {
        text-align: end;
      }
    }

    .prev-next-label {
      font-size: var(--text-2xs);
      line-height: var(--text-2xs--line-height);
      color: var(--color-neutral-500);
      text-transform: uppercase;
      letter-spacing: var(--tracking-widest);
    }

    .prev-next-title {
      font-weight: var(--font-weight-semibold);
      overflow-wrap: break-word;
    }
  }

  @layer utilities {
    .prev-next :global(.prev-next-icon) {
      flex-shrink: 0;
      border-radius: var(--radius-full);
      inline-size: calc(var(--spacing) * 12);
      block-size: calc(var(--spacing) * 12);
      padding: calc(var(--spacing) * 4);
      color: var(--color-white);
      background-color: var(--color-black);
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);
    }

    .prev-next[data-theme="default"] .prev-next-link:hover :global(.prev-next-icon) {
      background-color: var(--color-accent-purple-700);
    }

    .prev-next[data-theme="photos"] .prev-next-link:hover :global(.prev-next-icon) {
      background-color: red;
    }

    .prev-next[data-theme="work"] .prev-next-link:hover :global(.prev-next-icon) {
      background-color: var(--color-white);
      color: var(--color-neutral-950);
    }

    .prev-next[data-theme="project"] :global(.prev-next-icon) {
      background-color: var(--ink, var(--color-black));
      color: var(--surface, var(--color-white));
    }
  }
</style>
