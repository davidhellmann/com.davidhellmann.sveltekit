<script lang="ts">
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { Snippet } from "svelte";

  let { children }: { children?: Snippet } = $props();
</script>

<!-- Page frame on beige paper, shared by the blog and the plain content pages. -->
<main use:useWaypoint={{ staggeringDelay: 100 }} data-waypoint class="paper-main fluid-grid stack-24">
  {@render children?.()}
</main>

<style>
  @layer components {
    .paper-main {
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
        background-attachment: fixed;
        background-color: #d5d3d1;
        inset: 0;
        position: fixed;
        z-index: -10;
        background-image: url("../../images/bg-triangle-beige.avif");
      }

      &::after {
        content: "";
        isolation: isolate;
        background-color: rgba(231, 229, 228, 0.9);
        box-shadow:
          rgb(255, 255, 255) 0 0 0 0,
          rgba(255, 255, 255, 0.8) 0 0 0 1px,
          rgba(0, 0, 0, 0) 0 0 0 0;
        position: fixed;
        inset-block-start: 0;
        block-size: 100dvh;
        z-index: -1;
        inline-size: 100%;
        inset-inline-start: 50%;
        translate: -50% 0;

        @media (width >= 64rem) {
          max-inline-size: min(calc(100% - 4vw), 2000px);
        }
      }
    }
  }
</style>
