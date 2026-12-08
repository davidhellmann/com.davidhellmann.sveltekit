<script lang="ts">
  import "#lib/styles/webfonts.css";
  import "#lib/styles/app.css";
  import { onNavigate } from "$app/navigation";
  import Header from "#lib/components/sections/Header.svelte";
  import Footer from "#lib/components/sections/Footer.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
  let isScrolled = $state(false);

  $effect(() => {
    const updateScrollState = () => {
      const next = window.scrollY > 100;
      if (next !== isScrolled) {
        isScrolled = next;
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  });

  onNavigate((navigation) => {
    if (navigation.shallow) return;
    if (!document.startViewTransition) return;

    return new Promise((resolve) => {
      document.documentElement.classList.add("view-transition-active");

      const transition = document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });

      transition.finished.then(() => {
        document.documentElement.classList.remove("view-transition-active");
      });
    });
  });
</script>

<a class="skip-link" href="#content">Skip to content</a>
<Header {isScrolled} />
{@render children?.()}
<Footer />

<style>
  @keyframes fade-in {
    from {
      opacity: 0;
    }
  }

  @keyframes fade-out {
    to {
      opacity: 0;
    }
  }

  :root::view-transition-old(root) {
    animation: 300ms cubic-bezier(0.4, 0, 1, 1) both fade-out;
  }

  :root::view-transition-new(root) {
    animation: 300ms cubic-bezier(0, 0, 0.2, 1) 90ms both fade-in;
  }

  /* Mobile obi (fixed bottom nav) must never cover content. */
  :global(:root) {
    --obi-height: 3.75rem;
    --obi-offset: 0px;
  }

  @media (width < 48rem) {
    :global(:root) {
      --obi-offset: calc(var(--obi-height) + env(safe-area-inset-bottom, 0px));
    }
  }

  .skip-link {
    position: absolute;
    inset-inline-start: 1rem;
    inset-block-start: 1rem;
    z-index: 100;
    padding: 0.75rem 1rem;
    background-color: var(--color-ink);
    color: var(--color-paper);
    font-weight: 700;
    translate: 0 -200%;

    &:focus-visible {
      translate: 0 0;
    }
  }
</style>
