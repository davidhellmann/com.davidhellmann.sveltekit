<script lang="ts">
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<main id="content" class="photos-main fluid-grid" use:useWaypoint data-waypoint>
  {@render children?.()}
</main>

<style>
  @layer components {
    .photos-main {
      position: relative;
      align-content: start;
      row-gap: clamp(2.5rem, 6vw, 6rem);
      /* The black PageBand opener sits flush under the header. */
      padding-block: 0 clamp(4rem, 10vw, 9rem);
      color: var(--color-ink);
    }
  }
</style>
