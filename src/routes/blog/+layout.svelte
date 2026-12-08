<script lang="ts">
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<main id="content" class="blog-main fluid-grid">
  {@render children?.()}
</main>

<style>
  @layer components {
    .blog-main {
      position: relative;
      row-gap: clamp(3rem, 7vw, 6.5rem);
      padding-block: clamp(1.5rem, 3vw, 3rem) clamp(4rem, 8vw, 8rem);
      background-color: var(--color-paper);
      color: var(--color-ink);
      overflow-x: clip;
    }
  }
</style>
