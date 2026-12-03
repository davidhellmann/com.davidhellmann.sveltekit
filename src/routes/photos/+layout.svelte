<script lang="ts">
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<main class="photos-main fluid-grid stack-24" use:useWaypoint data-waypoint>
  {@render children?.()}
</main>

<style>
  @layer components {
    .photos-main {
      margin-inline: auto;
      position: relative;
      z-index: 10;
      padding-block-start: calc(var(--spacing) * 40);
      background-color: var(--color-white);

      @media (width >= 64rem) {
        padding-block-start: calc(var(--spacing) * 80);
      }
    }
  }
</style>
