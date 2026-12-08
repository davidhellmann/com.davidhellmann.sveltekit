<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import KanjiTag from "#lib/components/diary/KanjiTag.svelte";

  /**
   * Section opener: vertical kanji banner + brush display title, like
   * "旅行 OUR ITINERARY". The kanji is decorative; the heading carries meaning.
   */
  type SectionTitleProps = {
    compName?: string;
    className?: string;
    tag?: "h1" | "h2" | "h3";
    title: string;
    jp?: string;
    kicker?: string;
    size?: "md" | "lg" | "xl";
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
    id,
    children
  }: SectionTitleProps = $props();
</script>

<div class={cx("section-title", className)} data-comp={compName} data-size={size}>
  {#if jp}
    <KanjiTag text={jp} size={size === "xl" ? "lg" : size === "lg" ? "md" : "sm"} className="section-title-tag" />
  {/if}
  <div class="text">
    {#if kicker}<p class="kicker">{kicker}</p>{/if}
    <svelte:element this={tag} class="title" {id}>{title}</svelte:element>
    {@render children?.()}
  </div>
</div>

<style>
  @layer components {
    .section-title {
      display: flex;
      align-items: flex-end;
      gap: clamp(0.75rem, 1.5vw, 1.5rem);
    }

    .text {
      min-inline-size: 0;
    }

    .kicker {
      font-size: var(--text-xs);
      font-weight: 700;
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      margin-block-end: 0.5em;
    }

    .title {
      font-family: var(--font-display);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.86;
      letter-spacing: 0.005em;
      font-size: var(--text-4xl);
      overflow-wrap: anywhere;
      hyphens: manual;
      /* sit on the baseline of the banner */
      margin-block-end: -0.06em;
    }

    [data-size="md"] .title {
      font-size: var(--text-3xl);
    }

    [data-size="xl"] .title {
      font-size: var(--text-6xl);
    }
  }
</style>
