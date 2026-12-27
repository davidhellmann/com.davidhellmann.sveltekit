<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import { useWaypoint } from "#lib/actions/action.waypoint.js";
  import { useFullWidthText } from "#lib/actions/action.fullWidthText.js";

  type FooterServiceIcon = "github" | "instagram" | "twitter" | "linkedin" | "rss";
  type FooterServiceLink = {
    label: string;
    href?: string;
    icon: FooterServiceIcon;
    planned?: boolean;
  };

  const serviceLinks: FooterServiceLink[] = [
    { label: "GitHub", href: "https://github.com/davidhellmann/", icon: "github" },
    { label: "Instagram", href: "https://instagram.com/davidhellmann/", icon: "instagram" },
    { label: "Twitter", href: "https://twitter.com/davidhellmann/", icon: "twitter" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/davidhellmann/", icon: "linkedin" },
    { label: "RSS", href: "/rss.xml", icon: "rss" }
  ];

  const legalLinks = [
    { label: "Legal notice", href: "/legal-notice" },
    { label: "Privacy policy", href: "/privacy-policy" }
  ];

  type FooterProps = {
    compName?: string;
    className?: string;
    isPhotos?: boolean;
  };

  let { compName = "Footer", className, isPhotos = false }: FooterProps = $props();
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

<footer
  class={cx("footer fluid-grid", className)}
  data-comp={compName}
  data-photos={isPhotos ? "" : undefined}
  use:useWaypoint
  data-waypoint
>
  <div class="content span-content">
    <nav aria-label="Footer service links">
      <ul class="links">
        {#each serviceLinks as item (item.label)}
          <li>
            <svelte:element
              this={item.href ? "a" : "span"}
              href={item.href}
              target={item.href ? "_blank" : undefined}
              rel={item.href ? "noreferrer" : undefined}
              aria-disabled={item.planned ? "true" : undefined}
              title={item.planned ? "RSS feed planned" : undefined}
              data-waypoint-target
              data-planned={item.planned ? "" : undefined}
              class="service-link"
            >
              {@render serviceIcon(item.icon)}
              <span>{item.label}</span>
            </svelte:element>
          </li>
        {/each}
      </ul>
    </nav>

    <nav aria-label="Legal">
      <ul class="links">
        {#each legalLinks as item (item.href)}
          <li><a href={item.href} class="legal-link">{item.label}</a></li>
        {/each}
      </ul>
    </nav>
  </div>

  <div class="inner span-full is-zoomInUp" aria-hidden="true">
    <div class="big-text" use:useFullWidthText>
      <span class="big-text-base">
        LÄUFT
        <span class="big-text-overlay">
          <span data-waypoint-target class="big-text-letter is-blurInLeftDown">L</span><span
            data-waypoint-target
            class="big-text-letter is-blurInLeftDown"
          >
            Ä
          </span><span data-waypoint-target class="big-text-letter is-blurInLeftDown">U</span><span
            data-waypoint-target
            class="big-text-letter is-blurInLeftDown"
          >
            F
          </span><span data-waypoint-target class="big-text-letter is-blurInLeftDown">T</span>
        </span>
      </span>
    </div>
  </div>
</footer>

<style>
  @layer components {
    .footer {
      inline-size: 100%;
      position: relative;
      inset-inline-start: 50%;
      translate: -50% 0;
      margin-block-start: calc(var(--spacing) * 40);
      z-index: 20;
      overflow: hidden;
      content-visibility: auto;
      contain-intrinsic-block-size: auto 32rem;
      background-color: rgba(255, 255, 255, 0.025);
      border-block-start: 1px solid color-mix(in oklch, var(--color-neutral-500) 20%, transparent);

      @media (width >= 64rem) {
        max-inline-size: min(calc(100% - 4vw), 2000px);
      }

      &[data-photos] {
        border-block-start-width: 0;
      }
    }

    .content {
      position: relative;
      z-index: 10;
      display: flex;
      min-block-size: calc(var(--spacing) * 52);
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: calc(var(--spacing) * 6);
      padding-block: calc(var(--spacing) * 20);

      @media (width >= 48rem) {
        min-block-size: calc(var(--spacing) * 64);
        padding-block: calc(var(--spacing) * 24);
      }
    }

    .links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: calc(var(--spacing) * 3);
    }

    .service-link {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--spacing) * 2);
      border-radius: var(--radius-full);
      border: 1px solid color-mix(in oklch, var(--color-neutral-500) 20%, transparent);
      background-color: color-mix(in oklch, var(--color-neutral-950) 10%, transparent);
      padding-inline: calc(var(--spacing) * 4);
      padding-block: calc(var(--spacing) * 2);
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      font-weight: var(--font-weight-semibold);
      color: var(--color-neutral-700);
      backdrop-filter: blur(var(--blur-sm));
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        translate: 0 calc(var(--spacing) * -0.5);
        border-color: color-mix(in oklch, var(--color-neutral-500) 40%, transparent);
        background-color: color-mix(in oklch, var(--color-white) 20%, transparent);
        color: var(--color-neutral-950);
      }

      &:focus-visible {
        outline: 2px solid var(--color-accent-purple-700);
        outline-offset: 4px;
      }

      :global(:where([data-theme="dark"], [data-theme="dark"] *)) & {
        color: var(--color-neutral-300);

        &:hover {
          color: var(--color-white);
        }
      }

      &[data-planned] {
        pointer-events: none;
        border-style: dashed;
        opacity: 0.45;
        filter: grayscale(100%);
      }
    }

    .legal-link {
      display: inline-block;
      padding: calc(var(--spacing) * 1);
      font-family: var(--font-mono);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      color: var(--color-neutral-700);
      text-decoration: underline transparent;
      text-underline-offset: 0.3em;
      transition: all var(--default-transition-duration) var(--default-transition-timing-function);

      &:hover {
        color: var(--color-neutral-950);
        text-decoration-color: currentColor;
      }

      &:focus-visible {
        outline: 2px solid var(--color-accent-purple-700);
        outline-offset: 4px;
      }

      :global(:where([data-theme="dark"], [data-theme="dark"] *)) & {
        color: var(--color-neutral-300);

        &:hover {
          color: var(--color-white);
        }
      }
    }

    .service-icon {
      inline-size: calc(var(--spacing) * 4);
      block-size: calc(var(--spacing) * 4);
      flex-shrink: 0;
    }

    .inner {
      pointer-events: none;
      inset-inline: 0;
      inset-block-end: 0;
      z-index: 0;
      /* Room for the umlaut dots, which rise above the 1cap line box. Percent tracks the fitted text width. */
      padding-block-start: 6%;
      overflow: clip;
    }

    .big-text {
      translate: 0 25%;
      scale: 1.05;
      text-transform: uppercase;
      font-family: var(--font-decorative);
      font-weight: var(--font-weight-extrabold);
      color: transparent;
      text-align: center;
    }

    .big-text-base {
      line-height: 1;
    }

    .big-text-overlay {
      position: absolute;
      inset-inline-start: 50%;
      translate: -50% 0;
      inset-block-end: 0;
      color: color-mix(in oklch, var(--color-neutral-500) 5%, transparent);
      display: inline;
    }

    .big-text-letter {
      translate: 0 -1.75cap;
    }
  }
</style>
