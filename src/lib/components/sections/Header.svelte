<script lang="ts">
  import { resolve } from "$app/paths";
  import { cx } from "#lib/utils/classNames.js";
  import NavigationMain from "#lib/components/navigation/Main.svelte";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import { jp } from "#lib/data/japanese.js";

  type HeaderProps = {
    compName?: string;
    className?: string;
    isScrolled?: boolean;
  };

  let { compName = "Header", className, isScrolled = false }: HeaderProps = $props();
</script>

<header class={cx("header fluid-grid", className)} data-comp={compName} data-scrolled={isScrolled ? "" : undefined}>
  <div class="inner span-content">
    <a class="brand" href={resolve("/")} aria-label="David Hellmann, home">
      <KanjiTag text={jp.monogram} size="xs" className="brand-tag" />
      <span class="brand-text">
        <span class="wordmark">David Hellmann</span>
        <span class="tagline">Design &amp; Code — a travel diary</span>
      </span>
    </a>
    <NavigationMain className="header-nav" />
  </div>
</header>

<style>
  @layer components {
    .header {
      position: relative;
      z-index: 50;
      padding-block: clamp(1rem, 2vw, 1.75rem);
      color: var(--color-ink);

      @media (width >= 48rem) {
        position: sticky;
        inset-block-start: 0;
        padding-block: 1.25rem;
        transition:
          background-color 200ms var(--ease-out),
          box-shadow 200ms var(--ease-out),
          padding 200ms var(--ease-out);
      }
    }

    @media (width >= 48rem) {
      .header[data-scrolled] {
        padding-block: 0.65rem;
        background-color: color-mix(in oklch, var(--color-paper) 94%, transparent);
        backdrop-filter: blur(var(--blur-sm));
        box-shadow: 0 1px 0 var(--color-ink);
      }
    }

    .inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      color: inherit;
      text-decoration: none;
    }

    .brand-text {
      display: grid;
      gap: 0.25rem;
    }

    .wordmark {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      font-size: clamp(1.35rem, 1.2vw + 1rem, 1.85rem);
      line-height: 0.85;
      letter-spacing: 0.01em;
    }

    .tagline {
      font-size: 0.6875rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: var(--color-ink-soft);
    }

    .brand:hover .wordmark {
      text-decoration: underline;
      text-decoration-thickness: 3px;
      text-underline-offset: 0.12em;
    }
  }
</style>
