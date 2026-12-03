<script lang="ts">
  import type { LayoutProps } from "./$types";
  let { children }: LayoutProps = $props();
</script>

<main class="about-main stack-24" data-theme="dark">
  {@render children?.()}
</main>

<style>
  @layer components {
    .about-main {
      inline-size: 100%;
      margin-inline: auto;
      position: relative;
      z-index: 10;
      padding-block-start: calc(var(--spacing) * 40);
      overflow: auto;
      background-color: var(--color-neutral-900);

      @media (width >= 64rem) {
        max-inline-size: min(calc(100% - 4vw), 2000px);
        padding-block-start: calc(var(--spacing) * 80);
      }

      &::before {
        content: "";
        background-color: var(--color-neutral-300);
        background-attachment: fixed;
        inset: 0;
        position: fixed;
        z-index: -10;
        background-image: url("../../lib/images/bg-triangle-gray.avif");
      }

      &::after {
        content: "";
        background-color: var(--color-neutral-900);
        isolation: isolate;
        position: fixed;
        inset-block-start: 0;
        block-size: 100dvh;
        z-index: -10;
        inline-size: 100%;
        inset-inline-start: 50%;
        translate: -50% 0;
        box-shadow:
          rgba(255, 255, 255, 1) 0 0 0 0,
          rgba(255, 255, 255, 1) 0 0 0 1px,
          rgba(0, 0, 0, 0) 0 0 0 0;

        @media (width >= 64rem) {
          max-inline-size: min(calc(100% - 4vw), 2000px);
        }
      }
    }
  }
</style>
