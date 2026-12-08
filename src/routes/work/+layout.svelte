<script lang="ts">
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<main id="content" class="work-main fluid-grid">
  {@render children?.()}
</main>

<style>
  @layer components {
    .work-main {
      position: relative;
      row-gap: clamp(4rem, 9vw, 9rem);
      /* Pages own their top spacing so the project spread can sit flush under the header. */
      padding-block: 0 clamp(4rem, 8vw, 8rem);
      background-color: var(--color-paper);
      color: var(--color-ink);
      overflow-x: clip;
    }
  }
</style>
