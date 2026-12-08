<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { page } from "$app/state";
  import { afterNavigate } from "$app/navigation";
  import { currentFor, navigationItems } from "#lib/components/navigation/nav-items.js";
  import { jp } from "#lib/data/japanese.js";

  /**
   * Desktop-only floating menu: a white pill with a black rim. Once the masthead
   * has scrolled away, it rises at the bottom centre with a black 目次 (contents)
   * button; clicking it slides the chapter links out beside it. Mobile keeps the
   * fixed obi instead.
   */
  type NavigationDockProps = {
    compName?: string;
    className?: string;
    /** Scroll distance (px) after which the dock appears. */
    threshold?: number;
  };

  const { compName = "NavigationDock", className, threshold = 360 }: NavigationDockProps = $props();

  const panelId = $props.id();
  let visible = $state(false);
  let open = $state(false);
  let dock: HTMLElement | undefined = $state();
  let toggle: HTMLButtonElement | undefined = $state();

  $effect(() => {
    const update = () => {
      visible = window.scrollY > threshold;
      if (!visible) open = false;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  });

  $effect(() => {
    if (!open) return;
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      open = false;
      toggle?.focus();
    };
    const onPointerdown = (event: PointerEvent) => {
      if (dock && !dock.contains(event.target as Node)) open = false;
    };
    window.addEventListener("keydown", onKeydown);
    document.addEventListener("pointerdown", onPointerdown);
    return () => {
      window.removeEventListener("keydown", onKeydown);
      document.removeEventListener("pointerdown", onPointerdown);
    };
  });

  afterNavigate(() => {
    open = false;
  });
</script>

<div
  bind:this={dock}
  class={cx("dock", className)}
  data-comp={compName}
  data-visible={visible ? "" : undefined}
  data-open={open ? "" : undefined}
  inert={!visible}
>
  <button
    bind:this={toggle}
    class="toggle"
    type="button"
    aria-expanded={open}
    aria-controls={panelId}
    onclick={() => (open = !open)}
  >
    <span class="toggle-jp" lang="ja" aria-hidden="true">{jp.contents}</span>
    <span class="sr-only">Menu</span>
  </button>

  <nav class="panel" id={panelId} aria-label="Quick menu" inert={!open}>
    <ul class="links">
      {#each navigationItems as item (item.href)}
        <li>
          <a class="link" href={item.href} aria-current={currentFor(page.url.pathname, item.href)}>{item.label}</a>
        </li>
      {/each}
    </ul>
  </nav>
</div>

<style>
  @layer components {
    .dock {
      display: none;
    }

    @media (width >= 48rem) {
      .dock {
        position: fixed;
        inset-block-end: 1.5rem;
        inset-inline-start: 50%;
        /* Above everything but the skip link. */
        z-index: 90;
        display: flex;
        align-items: center;
        padding: 0.375rem;
        border: 2px solid var(--color-ink);
        border-radius: 999px;
        /* Solid white with a black rim: nothing underneath shows through,
           and it reads the same over paper, black bands and photos. */
        background-color: var(--color-paper);
        color: var(--color-ink);
        --focus-outline-color: var(--color-ink);
        translate: -50% calc(100% + 2rem);
        opacity: 0;

        &[data-visible] {
          translate: -50% 0;
          opacity: 1;
        }
      }

      .toggle {
        display: grid;
        place-items: center;
        flex: none;
        inline-size: 3.25rem;
        block-size: 3.25rem;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background-color: var(--color-ink);
        color: var(--color-paper);
        font-family: var(--font-jp);
        font-size: var(--text-sm);
        letter-spacing: 0.05em;
        line-height: 1;
      }

      .toggle:hover,
      .dock[data-open] .toggle {
        rotate: -6deg;
      }

      /* Slide-out: the panel grows from 0fr to its content width. */
      .panel {
        display: grid;
        grid-template-columns: 0fr;
      }

      .dock[data-open] .panel {
        grid-template-columns: 1fr;
      }

      .links {
        display: flex;
        min-inline-size: 0;
        margin: 0;
        padding: 0;
        overflow: hidden;
        list-style: none;
      }

      .links li:first-child {
        padding-inline-start: 0.375rem;
      }

      .link {
        display: block;
        padding: 0.8rem 1.1rem;
        border-radius: 999px;
        color: inherit;
        font-weight: 700;
        font-size: var(--text-sm);
        line-height: 1;
        white-space: nowrap;
        text-decoration: none;
      }

      .link:hover,
      .link:focus-visible {
        background-color: var(--color-ink);
        color: var(--color-paper);
      }

      .link[aria-current="page"] {
        text-decoration: underline 2px;
        text-underline-offset: 0.3em;
      }
    }

    @media (width >= 48rem) and (prefers-reduced-motion: no-preference) {
      .dock {
        transition:
          translate 320ms var(--ease-out),
          opacity 220ms var(--ease-out);
      }

      .panel {
        transition: grid-template-columns 320ms var(--ease-out);
      }

      .toggle {
        transition: rotate 200ms var(--ease-out);
      }

      .link {
        transition:
          background-color 150ms var(--ease-out),
          color 150ms var(--ease-out);
      }
    }
  }
</style>
