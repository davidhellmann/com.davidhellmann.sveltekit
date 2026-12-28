<script lang="ts">
  import { resolve } from "$app/paths";
  import { cx } from "#lib/utils/classNames.js";
  import NavigationMain from "#lib/components/navigation/Main.svelte";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { Surface } from "#lib/work/showcase.js";
  import meHi from "#lib/images/me-hi.avif";

  type HeaderProps = {
    compName?: string;
    className?: string;
    isScrolled?: boolean;
    isPhotos?: boolean;
    /** Colours of a page that brings its own, such as a project page. */
    surface?: Surface;
  };

  let { compName = "Header", className, isScrolled = false, isPhotos = false, surface }: HeaderProps = $props();
</script>

<header class={cx("header fluid-grid", className)} data-comp={compName} data-scrolled={isScrolled ? "" : undefined}>
  <div class="wrapper span-content" use:useWaypoint data-waypoint>
    <div class="logo">
      <a data-waypoint-target class="logo-link is-zoomInDown" href={resolve("/")} aria-label="Home">
        <img src={meHi} alt="" width="64" height="64" decoding="async" />
      </a>
    </div>
    <NavigationMain theme={isPhotos ? "photos" : surface ? "project" : "default"} {surface} className="header-nav" />
  </div>
</header>

<!-- <style>
  [data-comp="Header"] {
    view-transition-name: header;
  }
</style> -->

<style>
  @layer components {
    .header {
      position: fixed;
      inset-inline: 0;
      z-index: 50;
      margin-inline: auto;
      inset-block-end: calc(var(--spacing) * 8);
      block-size: calc(var(--spacing) * 12);

      @media (width >= 30rem) {
        block-size: calc(var(--spacing) * 16);
      }

      @media (width >= 48rem) {
        inset-block-end: auto;
        inset-block-start: calc(var(--spacing) * 12);
      }

      @media (width >= 64rem) {
        max-inline-size: min(calc(100% - 4vw), 2000px);
        inset-block-start: calc(var(--spacing) * 16);
      }
    }

    .wrapper {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .logo {
      transition: all 200ms var(--default-transition-timing-function);
      display: block;
      position: fixed;
      inset-inline-start: var(--spacing-fluid);
      inset-block-start: var(--spacing-fluid);
      border-radius: var(--radius-full);
      box-shadow: var(--shadow-sm);
      backdrop-filter: blur(var(--blur-sm));
      background-color: color-mix(in oklch, var(--color-white) 10%, transparent);
      inline-size: calc(var(--spacing) * 16);
      block-size: calc(var(--spacing) * 16);

      @media (width >= 48rem) {
        position: absolute;
        inset-inline-start: 0;
        inset-block: 0;
      }

      &:hover {
        scale: 1.25;
        rotate: 3deg;
      }
    }

    .header[data-scrolled] .logo {
      pointer-events: none;
      translate: 0 calc(var(--spacing) * -4);
      scale: 0.9;
      opacity: 0;

      @media (width >= 48rem) {
        pointer-events: auto;
        translate: 0 calc(var(--spacing) * -10);
        opacity: 1;
      }
    }

    .logo-link {
      display: flex;
      justify-content: center;
      align-items: center;
      inline-size: calc(var(--spacing) * 16);
      block-size: calc(var(--spacing) * 16);
    }
  }

  @layer utilities {
    .header :global(.header-nav) {
      transition: all 200ms var(--default-transition-timing-function);
    }

    .header[data-scrolled] :global(.header-nav) {
      translate: 0 calc(var(--spacing) * 2);
      scale: 0.9;

      @media (width >= 48rem) {
        translate: 0 calc(var(--spacing) * -10);
      }
    }
  }
</style>
