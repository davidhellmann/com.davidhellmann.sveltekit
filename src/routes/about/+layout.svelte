<script lang="ts">
  import type { LayoutProps } from "./$types";
  let { children }: LayoutProps = $props();
</script>

<main id="content" class="about-main" data-section="about">
  {@render children?.()}
</main>

<style>
  @layer components {
    .about-main {
      display: flex;
      flex-direction: column;
      gap: clamp(4.5rem, 11vw, 10rem);
      inline-size: 100%;
      /* The black PageBand cover sits flush under the header. */
      padding-block: 0 clamp(4.5rem, 11vw, 10rem);
      overflow-x: clip;
    }
  }
</style>
