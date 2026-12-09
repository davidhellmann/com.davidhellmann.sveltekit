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

  /** The drawn portrait is the whole brand; the name is only the link's accessible label. */
  const LOGO: IllustrationName = "logo-david-glasses";

  const srcset = (name: IllustrationName, format: "avif" | "webp") =>
    illustrations[name].sources.map((s) => `${s[format]} ${s.width}w`).join(", ");
</script>

<header class={cx("header ink-band fluid-grid", className)} data-comp={compName}>
  <div class="inner span-content">
    <a class="brand" href={resolve("/")} aria-label="David Hellmann, home">
      <picture class="logo">
        <source type="image/avif" srcset={srcset(LOGO, "avif")} sizes="6rem" />
        <source type="image/webp" srcset={srcset(LOGO, "webp")} sizes="6rem" />
        <img src={illustrations[LOGO].sources[0].webp} alt="" width="128" height="128" decoding="async" />
      </picture>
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
      display: block;
      flex: none;
      border-radius: 50%;
    }

    /* A white disc on the black masthead: the drawing keeps its own black, no inversion.
       It is laid out at its hover size and scaled down at rest, so the hover scale ends at
       the image's real raster size and stays sharp. Negative margins give back the space,
       so the header keeps the footprint of the resting size. */
    .logo {
      --logo-rest: clamp(3.25rem, 2vw + 2.5rem, 4rem);

      display: block;
      inline-size: calc(var(--logo-rest) * 1.5);
      aspect-ratio: 1;
      margin: calc(var(--logo-rest) * -0.25);
      border-radius: 50%;
      overflow: hidden;
      background-color: var(--color-paper);
      scale: calc(2 / 3);

      & img {
        display: block;
        inline-size: 100%;
        block-size: 100%;
      }
    }

    .brand:is(:hover, :focus-visible) .logo {
      scale: 1;
      rotate: -6deg;
    }

    @media (prefers-reduced-motion: no-preference) {
      .logo {
        transition:
          scale 0.3s var(--ease-out),
          rotate 0.3s var(--ease-out);
      }
    }
  }
</style>
