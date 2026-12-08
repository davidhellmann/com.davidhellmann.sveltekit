<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Section opener: a small eyebrow, a large brush display title and, behind
   * it, the Japanese word set huge and very faint as a watermark. The kanji
   * is decorative; the heading carries the meaning.
   */
  type SectionTitleProps = {
    compName?: string;
    className?: string;
    tag?: "h1" | "h2" | "h3";
    title: string;
    jp?: string;
    kicker?: string;
    size?: "md" | "lg" | "xl";
    /**
     * `title`: the watermark sits behind the title. `section`: it is centred on
     * the nearest positioned ancestor (the section must be `position: relative`
     * and `isolation: isolate`), reaches up into the previous section and may
     * run past the viewport edges.
     */
    watermark?: "title" | "section";
    id?: string;
    children?: Snippet;
  };

  const {
    compName = "SectionTitle",
    className,
    tag = "h2",
    title,
    jp,
    kicker,
    size = "lg",
    watermark = "title",
    id,
    children
  }: SectionTitleProps = $props();

  /** A small, stable tilt per title (−4°…+4°), so watermarks never repeat the same angle. */
  const tilt = $derived(`${([...title].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 9) - 4}deg`);
  const glyphs = $derived(jp ? [...jp].length : 1);
</script>

<div class={cx("section-title", className)} data-comp={compName} data-size={size} data-watermark={watermark}>
  {#if jp}
    <span class="watermark" lang="ja" aria-hidden="true" style:--wm-tilt={tilt} style:--wm-glyphs={glyphs}>{jp}</span>
  {/if}
  {#if kicker}<p class="kicker">{kicker}</p>{/if}
  <svelte:element this={tag} class="title" {id}>{title}</svelte:element>
  {@render children?.()}
</div>

<style>
  @layer components {
    .section-title {
      position: relative;
      isolation: isolate;
      min-inline-size: 0;
    }

    /* Huge, faint kanji behind the title, sized to nearly fill the content
       width, pulled up and cut off at the top, tilted a little. Never affects layout. */
    .watermark {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: -0.06em;
      z-index: -1;
      translate: 0 -42%;
      rotate: var(--wm-tilt, -2deg);
      transform-origin: left bottom;
      font-family: var(--font-jp);
      font-size: clamp(7rem, calc(88vw / var(--wm-glyphs, 2)), 26rem);
      line-height: 1;
      white-space: nowrap;
      color: color-mix(in oklch, currentColor 3.5%, transparent);
      clip-path: inset(28% -5% 0 -5%);
      pointer-events: none;
      user-select: none;
    }

    /* Section scope: centred on the section, larger, reaching into the one before. */
    [data-watermark="section"] {
      position: static;
      isolation: auto;
    }

    [data-watermark="section"] .watermark {
      inset-inline: 0;
      inset-block-start: 0;
      translate: 0 -38%;
      transform-origin: center;
      font-size: clamp(9rem, calc(112vw / var(--wm-glyphs, 2)), 42rem);
      text-align: center;
      clip-path: none;
    }

    .kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      margin-block-end: 0.75em;
    }

    .title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.86;
      letter-spacing: 0.005em;
      font-size: var(--text-5xl);
      overflow-wrap: break-word;
      hyphens: manual;
      text-wrap: balance;
    }

    [data-size="md"] .title {
      font-size: var(--text-4xl);
    }

    [data-size="xl"] .title {
      font-size: var(--text-6xl);
    }
  }
</style>
