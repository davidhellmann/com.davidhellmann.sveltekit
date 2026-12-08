<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { page } from "$app/state";
  import { jp } from "#lib/data/japanese.js";

  /**
   * One nav landmark, two presentations (CSS only):
   * - ≥ 48rem: inline links in the header, Japanese label set small above.
   * - < 48rem: fixed black "obi" (book belly band) along the bottom edge.
   */
  type NavigationMainProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "NavigationMain", className }: NavigationMainProps = $props();

  const navigationItems = [
    { href: "/", label: "Index", jp: jp.contents, mobileOnly: true },
    { href: "/work", label: "Work", jp: jp.work, mobileOnly: false },
    { href: "/blog", label: "Blog", jp: jp.blog, mobileOnly: false },
    { href: "/photos", label: "Photos", jp: jp.photos, mobileOnly: false },
    { href: "/about", label: "About", jp: jp.about, mobileOnly: false }
  ] as const;

  const isCurrentPage = (href: string) => {
    const pathname = page.url.pathname;
    const matches = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
    return matches ? "page" : undefined;
  };
</script>

<nav aria-label="Primary" class={cx("nav-main", className)} data-comp={compName}>
  <ul class="nav-list">
    {#each navigationItems as item (item.href)}
      <li class="nav-item" data-mobile-only={item.mobileOnly ? "" : undefined}>
        <a class="nav-link" aria-current={isCurrentPage(item.href)} href={item.href}>
          <span class="nav-jp" lang="ja" aria-hidden="true">{item.jp}</span>
          <span class="nav-label">{item.label}</span>
        </a>
      </li>
    {/each}
  </ul>
</nav>

<style>
  @layer components {
    .nav-list {
      display: flex;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .nav-link {
      position: relative;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 0.3rem;
      color: inherit;
      text-decoration: none;
      line-height: 1;
    }

    .nav-jp {
      font-family: var(--font-jp);
      font-size: 0.625rem;
      letter-spacing: 0.15em;
      margin-inline-end: -0.15em;
    }

    .nav-label {
      font-family: var(--font-body);
      font-weight: 700;
    }

    /* ── Mobile: obi ─────────────────────────────────────────── */
    @media (width < 48rem) {
      .nav-main {
        position: fixed;
        inset-inline: 0;
        inset-block-end: 0;
        z-index: 60;
        background-color: var(--color-ink);
        color: var(--color-paper);
        --focus-outline-color: var(--color-paper);
        --focus-outline-offset: -4px;
        padding-block-end: env(safe-area-inset-bottom, 0);
        box-shadow: 0 -1px 0 color-mix(in oklch, var(--color-paper) 12%, transparent);
      }

      .nav-list {
        justify-content: space-around;
        block-size: var(--obi-height, 3.75rem);
      }

      .nav-item {
        display: flex;
        flex: 1;
      }

      .nav-link {
        flex: 1;
        justify-content: center;
        color: color-mix(in oklch, var(--color-paper) 62%, transparent);
      }

      .nav-label {
        font-size: 0.6875rem;
        letter-spacing: var(--tracking-wider);
        text-transform: uppercase;
      }

      .nav-jp {
        font-size: 0.8125rem;
      }

      .nav-link[aria-current="page"] {
        color: var(--color-paper);

        &::before {
          content: "";
          position: absolute;
          inset-block-start: 0;
          inset-inline: 28%;
          block-size: 3px;
          background-color: var(--color-paper);
        }
      }
    }

    /* ── Desktop: header links ───────────────────────────────── */
    @media (width >= 48rem) {
      .nav-list {
        gap: clamp(1.25rem, 2.5vw, 2.75rem);
      }

      .nav-item[data-mobile-only] {
        display: none;
      }

      .nav-link {
        align-items: flex-start;
        padding-block: 0.25rem 0.55rem;
      }

      .nav-jp {
        color: var(--color-graphite);
      }

      .nav-label {
        font-size: var(--text-sm);
      }

      .nav-link::after {
        content: "";
        position: absolute;
        inset-inline: 0;
        inset-block-end: 0;
        block-size: 4px;
        background-color: currentColor;
        clip-path: polygon(0 30%, 4% 0, 97% 15%, 100% 70%, 95% 100%, 2% 85%);
        scale: 0 1;
        transform-origin: left;
      }

      .nav-link:hover::after,
      .nav-link[aria-current="page"]::after {
        scale: 1 1;
      }

      @media (prefers-reduced-motion: no-preference) {
        .nav-link::after {
          transition: scale 260ms var(--ease-out);
        }
      }
    }
  }
</style>
