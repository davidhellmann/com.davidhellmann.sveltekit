<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import Hanko from "#lib/components/diary/Hanko.svelte";
  import { jp } from "#lib/data/japanese.js";

  type FooterServiceIcon = "github" | "instagram" | "twitter" | "linkedin" | "rss";
  type FooterServiceLink = { label: string; href: string; icon: FooterServiceIcon };

  const serviceLinks: FooterServiceLink[] = [
    { label: "GitHub", href: "https://github.com/davidhellmann/", icon: "github" },
    { label: "Instagram", href: "https://instagram.com/davidhellmann/", icon: "instagram" },
    { label: "Twitter", href: "https://twitter.com/davidhellmann/", icon: "twitter" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/davidhellmann/", icon: "linkedin" },
    { label: "RSS", href: "/rss.xml", icon: "rss" }
  ];

  const indexLinks = [
    { href: "/", label: "Index", jp: jp.contents },
    { href: "/work", label: "Work", jp: jp.work },
    { href: "/blog", label: "Blog", jp: jp.blog },
    { href: "/photos", label: "Photos", jp: jp.photos },
    { href: "/about", label: "About", jp: jp.about }
  ];

  type FooterProps = {
    compName?: string;
    className?: string;
  };

  let { compName = "Footer", className }: FooterProps = $props();

  const year = new Date().getFullYear();
</script>

{#snippet serviceIcon(icon: FooterServiceIcon)}
  <svg viewBox="0 0 24 24" class="service-icon" aria-hidden="true">
    {#if icon === "github"}
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.19-3.37-1.19-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.35 1.08 2.92.83.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.55 9.55 0 0 1 12 7c.85 0 1.7.11 2.5.34 1.9-1.3 2.74-1.03 2.74-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.58c0 .27.18.58.69.48A10 10 0 0 0 12 2"
      />
    {:else if icon === "instagram"}
      <path
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Z"
      />
      <path fill="none" stroke="currentColor" stroke-width="2" d="M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" />
      <path fill="currentColor" d="M17.6 6.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0" />
    {:else if icon === "twitter"}
      <path
        fill="currentColor"
        d="M4.5 4h3.73l4.53 6.1L17.95 4h1.86l-6.2 7.28L20.5 20h-3.73l-4.93-6.64L6.19 20H4.34l6.65-7.82L4.5 4Zm2.73 1.37 10.2 13.26h.34L7.58 5.37h-.35Z"
      />
    {:else if icon === "linkedin"}
      <path
        fill="currentColor"
        d="M5.5 8.75H9V20H5.5V8.75Zm1.76-5a2.03 2.03 0 1 1 0 4.06 2.03 2.03 0 0 1 0-4.06ZM11 8.75h3.35v1.54h.05c.47-.89 1.61-1.83 3.31-1.83 3.54 0 4.19 2.33 4.19 5.36V20h-3.49v-5.48c0-1.31-.02-2.99-1.82-2.99-1.82 0-2.1 1.42-2.1 2.89V20H11V8.75Z"
      />
    {:else}
      <path fill="currentColor" d="M6.2 17.35a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z" />
      <path fill="none" stroke="currentColor" stroke-width="2.25" d="M4.5 10.25A9.25 9.25 0 0 1 13.75 19.5" />
      <path fill="none" stroke="currentColor" stroke-width="2.25" d="M4.5 4.25A15.25 15.25 0 0 1 19.75 19.5" />
    {/if}
  </svg>
{/snippet}

<footer class={cx("footer fluid-grid", className)} data-comp={compName} data-theme="dark">
  <div class="opener span-content">
    <KanjiTag text={jp.end} label="The end" size="xl" tone="paper" className="footer-end-tag" />
    <div class="opener-text">
      <p class="display-caps closing">Thanks for<br />reading.</p>
      <HandNote size="lg" arrow="down" className="footer-note">Say hello — any of these will reach me</HandNote>
    </div>
    <Hanko text={jp.monogram} size="lg" className="footer-hanko" />
  </div>

  <div class="columns span-content">
    <nav class="column" aria-label="Footer">
      <h2 class="column-title">Index</h2>
      <ul class="index-list">
        {#each indexLinks as item (item.href)}
          <li>
            <a class="index-link" href={item.href}>
              <span>{item.label}</span>
              <span class="index-leader" aria-hidden="true"></span>
              <span class="index-jp" lang="ja" aria-hidden="true">{item.jp}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <nav class="column" aria-label="Elsewhere">
      <h2 class="column-title">Elsewhere</h2>
      <ul class="service-list">
        {#each serviceLinks as item (item.label)}
          <li>
            <a class="service-link" href={item.href} target="_blank" rel="noreferrer">
              {@render serviceIcon(item.icon)}
              <span>{item.label}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>

    <div class="column colophon">
      <h2 class="column-title">Colophon</h2>
      <p>
        Set in Londrina Solid, Figtree and Kalam, with Japanese in Dela Gothic One. Built with SvelteKit and Craft CMS,
        drawn in black ink on white paper.
      </p>
    </div>
  </div>

  <div class="imprint span-content">
    <span>© {year} David Hellmann</span>
    <span class="imprint-jp" lang="ja" aria-hidden="true">{jp.titleShort}</span>
    <span>Fin.</span>
  </div>
</footer>

<style>
  @layer components {
    .footer {
      position: relative;
      margin-block-start: clamp(5rem, 10vw, 10rem);
      padding-block: clamp(3.5rem, 7vw, 7rem) calc(2rem + var(--obi-offset, 0px));
      row-gap: clamp(3rem, 6vw, 5.5rem);
      background-color: var(--color-ink);
      color: var(--color-neutral-300);
      content-visibility: auto;
      contain-intrinsic-block-size: auto 40rem;

      /* Brushed top edge: paper painted into the black, inside the box
         (content-visibility clips anything outside it). */
      &::before {
        content: "";
        position: absolute;
        inset-inline: 0;
        inset-block-start: -1px;
        block-size: var(--ink-edge-size);
        background-color: var(--color-paper);
        mask: var(--ink-edge) repeat-x right top / var(--ink-edge-width) 100%;
        pointer-events: none;
      }
    }

    .opener {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: end;
      gap: clamp(1.25rem, 3vw, 3rem);
      position: relative;
    }

    .opener-text {
      display: grid;
      gap: 1.5rem;
    }

    .closing {
      color: var(--color-paper);
      font-size: var(--text-6xl);
      line-height: 0.84;
    }

    .columns {
      display: grid;
      gap: 2.5rem 3rem;
      border-block-start: 1.5px solid var(--color-neutral-700);
      padding-block-start: 2rem;

      @media (width >= 40rem) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @media (width >= 64rem) {
        grid-template-columns: 1.2fr 1fr 1.4fr;
      }
    }

    .column-title {
      font-family: var(--font-body);
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: var(--color-neutral-400);
      margin-block-end: 1.25rem;
    }

    .index-list,
    .service-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 0.65rem;
    }

    .index-link {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
      color: var(--color-paper);
      text-decoration: none;
      font-size: var(--text-lg);
      font-weight: 800;
      line-height: 1.1;
    }

    .index-leader {
      flex: 1;
      border-block-end: 1px solid var(--color-neutral-600);
      translate: 0 -0.3em;
    }

    .index-jp {
      font-family: var(--font-jp);
      font-weight: 400;
      font-size: var(--text-xs);
      color: var(--color-neutral-400);
      letter-spacing: 0.15em;
    }

    .index-link:hover .index-leader {
      border-color: var(--color-paper);
    }

    .service-link {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--color-paper);
      font-weight: 600;
      text-decoration: none;

      &:hover span {
        text-decoration: underline;
        text-underline-offset: 0.2em;
      }
    }

    .service-icon {
      inline-size: 1.15rem;
      block-size: 1.15rem;
      flex: none;
    }

    .colophon p {
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      max-inline-size: 42ch;
    }

    .imprint {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 1rem;
      font-size: var(--text-xs);
      font-weight: 600;
      color: var(--color-neutral-400);

      & > :last-child {
        justify-self: end;
        font-style: italic;
      }
    }

    .imprint-jp {
      font-family: var(--font-jp);
      font-weight: 400;
      letter-spacing: 0.3em;
    }
  }
  /* Child-component overrides must beat the child's own @layer components rules. */
  @layer utilities {
    .opener :global(.footer-hanko) {
      position: absolute;
      inset-inline-end: 0;
      inset-block-start: 0;
      rotate: 8deg;

      @media (width < 40rem) {
        display: none;
      }
    }

    .opener :global(.footer-note) {
      color: var(--color-paper);
    }
  }
</style>
