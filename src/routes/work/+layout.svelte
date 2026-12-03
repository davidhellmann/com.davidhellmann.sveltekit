<script lang="ts">
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<main class="work-main fluid-grid stack-24" use:useWaypoint data-waypoint data-theme="dark">
  {@render children?.()}
</main>

<style>
  @layer components {
    .work-main {
      margin-inline: auto;
      position: relative;
      z-index: 10;
      padding-block-start: calc(var(--spacing) * 40);

      @media (width >= 64rem) {
        max-inline-size: min(calc(100% - 4vw), 2000px);
        padding-block-start: calc(var(--spacing) * 80);
      }

      &::before {
        content: "";
        background-color: var(--color-neutral-900);
        background-attachment: fixed;
        inset: 0;
        position: fixed;
        z-index: -10;
      }

      &::after {
        content: "";
        background-color: var(--color-neutral-950);
        background-image: linear-gradient(to bottom right, var(--color-neutral-800), var(--color-neutral-950));
        isolation: isolate;
        backdrop-filter: blur(var(--blur-sm));
        position: fixed;
        inset-block-start: 0;
        block-size: 100dvh;
        z-index: -10;
        inline-size: 100%;
        inset-inline-start: 50%;
        translate: -50% 0;
        box-shadow:
          rgba(0, 0, 0, 1) 0 0 0 0,
          rgba(0, 0, 0, 1) 0 0 0 1px,
          rgba(0, 0, 0, 0) 0 0 0 0;

        @media (width >= 64rem) {
          max-inline-size: min(calc(100% - 4vw), 2000px);
        }
      }
    }
  }
</style>
