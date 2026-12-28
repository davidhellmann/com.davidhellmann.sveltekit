<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import IconSprite from "#lib/components/media/IconSprite.svelte";
  import type { Surface } from "#lib/work/showcase.js";
  import { page } from "$app/state";

  type NavigationMainTheme = "default" | "photos" | "project";

  type NavigationMainProps = {
    compName?: string;
    className?: string;
    theme?: NavigationMainTheme;
    surface?: Surface;
  };

  const { compName = "NavigationMain", className, theme = "default", surface }: NavigationMainProps = $props();

  const navigationItems = [
    { href: "/", label: "home.", icon: "home-modern-outline" },
    { href: "/work", label: "work.", icon: "rectangle-group-outline" },
    { href: "/projects", label: "projects.", icon: "folder-open-outline" },
    { href: "/blog", label: "blog.", icon: "document-text-outline" },
    { href: "/photos", label: "photos.", icon: "photo-outline" },
    { href: "/about", label: "about.", icon: "identification-outline" }
  ] as const;

  const matchesPath = (pathname: string, matcher: string) => {
    if (matcher === "/") {
      return pathname === matcher;
    }

    return pathname.startsWith(matcher);
  };

  const isCurrentPage = (matcher: string | string[]) => {
    const pathname = page.url.pathname;
    const matches = Array.isArray(matcher)
      ? matcher.some((prefix) => prefix.length > 1 && pathname.startsWith(prefix))
      : matchesPath(pathname, matcher);

    return matches ? "page" : undefined;
  };
</script>

<nav
  aria-label="Primary"
  class={cx("nav-main", className)}
  data-comp={compName}
  data-theme={theme}
  style:--nav-background={surface?.background}
  style:--nav-ink={surface?.ink}
>
  <ul class="nav-list">
    {#each navigationItems as item (item.href)}
      <li data-waypoint-target class="is-zoomInDown">
        <a class="nav-link" aria-current={isCurrentPage(item.href)} href={item.href}>
          <IconSprite className="nav-icon" size={20} icon={item.icon} />
          <span class="nav-label">{item.label}</span>
        </a>
      </li>
    {/each}
  </ul>
</nav>

<style>
  @layer components {
    .nav-main {
      block-size: 100%;

      &[data-theme="default"] .nav-list {
        color: var(--color-white);
        background-color: color-mix(in oklch, var(--color-accent-purple-600) 75%, transparent);
        box-shadow:
          inset 0 0 0 1px color-mix(in oklch, var(--color-white) 50%, transparent),
          0 20px 80px color-mix(in oklch, var(--color-neutral-900) 30%, transparent);
      }

      &[data-theme="project"] .nav-list {
        color: var(--nav-ink);
        background-color: var(--nav-background);
        box-shadow: inset 0 0 0 1px color-mix(in oklch, var(--nav-ink) 30%, transparent);
      }

      &[data-theme="photos"] .nav-list {
        background-color: color-mix(in oklch, var(--color-white) 50%, transparent);
        color: var(--color-black);
        box-shadow:
          inset 0 0 0 1px color-mix(in oklch, var(--color-black) 5%, transparent),
          var(--shadow-md);
      }
    }

    .nav-list {
      display: flex;
      border-radius: var(--radius-full);
      padding-inline: calc(var(--spacing) * 2);
      backdrop-filter: blur(var(--blur-sm));
      block-size: 100%;

      @media (width >= 40rem) {
        gap: calc(var(--spacing) * 2);
        padding-inline: calc(var(--spacing) * 4);
      }

      @media (width >= 80rem) {
        gap: calc(var(--spacing) * 4);
        padding-inline: calc(var(--spacing) * 8);
      }
    }

    .nav-link {
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding-inline: calc(var(--spacing) * 2.5);
      line-height: 1;
      font-size: var(--text-2xs);
      column-gap: calc(var(--spacing) * 2.5);
      row-gap: calc(var(--spacing) * 1);
      font-weight: var(--font-weight-bold);
      font-family: var(--font-sans);
      block-size: 100%;
      position: relative;
      transition: none;

      @media (width >= 30rem) {
        font-size: var(--text-xs);
      }

      @media (width >= 40rem) {
        padding-block-start: calc(var(--spacing) * 1);
        font-size: var(--text-sm);
      }

      @media (width >= 48rem) {
        font-weight: var(--font-weight-normal);
        font-family: var(--font-decorative);
      }

      @media (width >= 80rem) {
        flex-direction: row;
        font-size: var(--text-base);
      }
    }

    .nav-label {
      display: inline-block;
      white-space: pre;
    }

    a[aria-current="page"]::before {
      content: "";
      position: absolute;
      width: calc(100% - 20px);
      height: 3px;
      border-radius: 8px;
      background-color: currentColor;
      bottom: 0;
      left: 50%;
      translate: -50% 2px;
      view-transition-name: active-page;
    }
  }

  @layer utilities {
    .nav-main :global(.nav-icon) {
      inline-size: calc(var(--spacing) * 6);
      block-size: calc(var(--spacing) * 6);

      @media (width >= 30rem) {
        inline-size: calc(var(--spacing) * 5);
        block-size: calc(var(--spacing) * 5);
      }

      @media (width >= 80rem) {
        translate: 0 calc(var(--spacing) * -0.5);
      }
    }
  }
</style>
