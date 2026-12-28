<script lang="ts">
  import "@fontsource/poppins/latin-500.css";
  import "@fontsource/poppins/latin-700.css";
  import "#lib/styles/webfonts.css";
  import "#lib/styles/app.css";
  import { onNavigate } from "$app/navigation";
  import { page } from "$app/state";
  import Header from "#lib/components/sections/Header.svelte";
  import Footer from "#lib/components/sections/Footer.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
  let isScrolled = $state(false);

  let isPhotos = $derived(page.url.pathname.startsWith("/photos"));
  let theme = $derived(page.data.theme);
  let isHome = $derived(page.url.pathname === "/");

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

<svelte:body class:is-home={isHome} class:is-photos={isPhotos}></svelte:body>
<Header {isScrolled} {isPhotos} surface={theme?.nav} />
{@render children?.()}
<Footer {isPhotos} surface={theme?.footer} />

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

  /* Body background styles - dynamically applied based on route */
  :global(body.is-home) {
    background-color: var(--color-neutral-300);
    background-image: url("../lib/images/bg-triangle-gray.avif");
    background-attachment: fixed;
  }

  :global(body.is-photos) {
    background-color: var(--color-white);
    background-image: none;
  }
</style>
