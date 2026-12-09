<script lang="ts">
  import { resolve } from "$app/paths";
  import { cx } from "#lib/utils/classNames.js";
  import NavigationMain from "#lib/components/navigation/Main.svelte";
  import { illustrations, type IllustrationName } from "#lib/illustrations/manifest.js";

  /** Black masthead; it scrolls away with the page (the dock takes over on desktop). */
  type HeaderProps = {
    compName?: string;
    className?: string;
  };

  let { compName = "Header", className }: HeaderProps = $props();

  const srcset = (name: IllustrationName, format: "avif" | "webp") =>
    illustrations[name].sources.map((s) => `${s[format]} ${s.width}w`).join(", ");
</script>

<!-- The drawn portrait; the version with glasses sits on top and fades in on hover. -->
{#snippet face(name: IllustrationName, layer: string)}
  <picture class={cx("face", layer)}>
    <source type="image/avif" srcset={srcset(name, "avif")} sizes="3.5rem" />
    <source type="image/webp" srcset={srcset(name, "webp")} sizes="3.5rem" />
    <img src={illustrations[name].sources[0].webp} alt="" width="128" height="128" decoding="async" />
  </picture>
{/snippet}

<header class={cx("header ink-band fluid-grid", className)} data-comp={compName}>
  <div class="inner span-content">
    <a class="brand" href={resolve("/")} aria-label="David Hellmann, home">
      <span class="avatar" aria-hidden="true">
        {@render face("logo-david", "plain")}
        {@render face("logo-david-glasses", "glasses")}
      </span>
      <span class="brand-text">
        <span class="wordmark marker">David Hellmann</span>
        <span class="tagline">Design, Code &amp; Photography</span>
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
      padding-block: clamp(1.25rem, 3vw, 2.25rem);

      @media (width >= 48rem) {
        padding-block: clamp(1.75rem, 3vw, 2.5rem);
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

    /* A white disc on the black masthead: the drawing keeps its own black, no inversion. */
    .avatar {
      display: grid;
      flex: none;
      inline-size: clamp(2.75rem, 2vw + 2rem, 3.5rem);
      aspect-ratio: 1;
      border-radius: 50%;
      overflow: hidden;
      background-color: var(--color-paper);
      transition: rotate 0.25s var(--ease-out);
    }

    .face {
      grid-area: 1 / 1;
      display: block;

      & img {
        display: block;
        inline-size: 100%;
        block-size: 100%;
      }
    }

    .glasses {
      opacity: 0;
      transition: opacity 0.2s ease-out;
    }

    .brand:is(:hover, :focus-visible) {
      & .avatar {
        rotate: -6deg;
      }

      & .glasses {
        opacity: 1;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .avatar,
      .glasses {
        transition: none;
      }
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
  }
</style>
