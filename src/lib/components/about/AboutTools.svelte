<script lang="ts">
  import type { Component } from "svelte";
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import RunningHead from "#lib/components/diary/RunningHead.svelte";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";
  import AboutLaptop from "#lib/components/illustrations/AboutLaptop.svelte";
  import AboutKeyboard from "#lib/components/illustrations/AboutKeyboard.svelte";
  import AboutCamera from "#lib/components/illustrations/AboutCamera.svelte";
  import AboutNotebook from "#lib/components/illustrations/AboutNotebook.svelte";
  import AboutCoffee from "#lib/components/illustrations/AboutCoffee.svelte";

  /**
   * "Basic tools" spread, after the cookbook's "Basic ingredients" page: a numbered
   * key on the left page, matching ink drawings on the right. The objects are generic;
   * each entry points to the chapter of this site it belongs to.
   */
  type AboutToolsProps = {
    compName?: string;
    className?: string;
    /** Folio of the left-hand page; the right-hand page gets the next number. */
    folio?: number;
  };

  const { compName = "AboutTools", className, folio }: AboutToolsProps = $props();

  type Tool = {
    id: string;
    name: string;
    before: string;
    link?: { href: string; text: string };
    after?: string;
    drawing: Component<{ className?: string }>;
  };

  const tools: Tool[] = [
    {
      id: "laptop",
      name: "Laptop",
      before: "The workbench. Design files and code for everything in the ",
      link: { href: "/work", text: "Work" },
      after: " chapter.",
      drawing: AboutLaptop
    },
    {
      id: "keyboard",
      name: "Keyboard",
      before: "For typing code, and the longer notes in the ",
      link: { href: "/blog", text: "Blog" },
      after: ".",
      drawing: AboutKeyboard
    },
    {
      id: "camera",
      name: "Camera",
      before: "Behind the plates in the ",
      link: { href: "/photos", text: "Photos" },
      after: " chapter.",
      drawing: AboutCamera
    },
    {
      id: "notebook",
      name: "Notebook & pen",
      before: "First sketches and loose ideas, before the first pixel.",
      drawing: AboutNotebook
    },
    {
      id: "coffee",
      name: "Coffee",
      before: "Keeps the other four running.",
      drawing: AboutCoffee
    }
  ];
</script>

<section class={cx("about-tools page-butter", className)} data-comp={compName} aria-labelledby="about-tools-title">
  <div class="spread fluid-grid">
    <div class="page page-verso">
      <RunningHead className="tools-head" verso section="About" jp={jp.titleShort} {folio} />
      <SectionTitle
        className="tools-title"
        id="about-tools-title"
        title="Basic tools"
        kicker="The everyday kit"
        jp={jp.tools}
        size="lg"
      />
      <p class="tools-intro">A short key to the drawings opposite, and to the chapters they belong to.</p>

      <ol class="tool-list">
        {#each tools as tool, index (tool.id)}
          <li class="tool">
            <NumberDot n={index + 1} size="lg" decorative />
            <div class="tool-text">
              <p class="tool-name">{tool.name}</p>
              <p class="tool-note">
                {tool.before}{#if tool.link}<a href={tool.link.href}>{tool.link.text}</a>{/if}{tool.after ?? ""}
              </p>
            </div>
          </li>
        {/each}
      </ol>
    </div>

    <div class="page page-recto">
      <RunningHead
        className="tools-head"
        section="Basic tools"
        jp={jp.tools}
        folio={folio === undefined ? undefined : folio + 1}
      />
      <div
        class="drawings"
        role="img"
        aria-label="Ink drawings of a laptop, a keyboard, a camera, a notebook with a pen, and a cup of coffee"
      >
        {#each tools as tool, index (tool.id)}
          {@const Drawing = tool.drawing}
          <div class="drawing" data-tool={tool.id}>
            <NumberDot n={index + 1} decorative className="drawing-dot" />
            <Drawing className="ink-art drawing-art" />
          </div>
        {/each}
      </div>
      <HandNote size="sm" className="tools-scale">not to scale</HandNote>
    </div>
  </div>
</section>

<style>
  @layer components {
    .about-tools {
      padding-block: clamp(3rem, 8vw, 7rem);
    }

    .spread {
      row-gap: clamp(3rem, 8vw, 5rem);

      /* Gutter rule between the two pages on wide screens. */
      @media (width >= 64rem) {
        &::after {
          content: "";
          grid-column: col-6 / span 1;
          grid-row: 1;
          justify-self: center;
          inline-size: var(--rule-hair);
          background-color: currentColor;
          opacity: 0.25;
        }
      }
    }

    .page {
      grid-column: content;
      display: flex;
      flex-direction: column;
      gap: clamp(1.5rem, 3.5vw, 2.5rem);
      min-inline-size: 0;
    }

    .page-verso {
      @media (width >= 64rem) {
        grid-column: col-1 / span 5;
        grid-row: 1;
      }
    }

    .page-recto {
      @media (width >= 64rem) {
        grid-column: col-7 / span 6;
        grid-row: 1;
      }
    }

    .tools-intro {
      max-inline-size: 34ch;
      color: var(--color-ink-soft);
    }

    .tool-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .tool {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding-block: 1rem;
      border-block-start: var(--rule-hair) solid color-mix(in oklab, currentColor 30%, transparent);

      &:last-child {
        border-block-end: var(--rule-hair) solid color-mix(in oklab, currentColor 30%, transparent);
      }
    }

    .tool-text {
      min-inline-size: 0;
      padding-block-start: 0.1em;
    }

    .tool-name {
      font-size: var(--text-lg);
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -0.01em;
    }

    .tool-note {
      margin-block-start: 0.35em;
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      color: var(--color-ink-soft);

      a {
        color: var(--color-ink);
        font-weight: 700;
        text-decoration: underline;
        text-decoration-thickness: var(--rule-thin);
        text-underline-offset: 0.2em;

        &:hover {
          text-decoration-thickness: 3px;
        }
      }
    }

    /* Drawings laid out like objects on a page: a loose 6-column plate. */
    .drawings {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      align-items: end;
      gap: clamp(1.5rem, 4vw, 3rem) clamp(0.75rem, 2vw, 2rem);
    }

    .drawing {
      position: relative;
      padding-block-start: 0.5rem;
      padding-inline-start: 0.5rem;

      &[data-tool="laptop"] {
        grid-column: 1 / span 4;
        grid-row: 1;
      }

      &[data-tool="coffee"] {
        grid-column: 5 / span 2;
        grid-row: 1;
      }

      &[data-tool="camera"] {
        grid-column: 1 / span 3;
        grid-row: 2;
      }

      &[data-tool="notebook"] {
        grid-column: 4 / span 3;
        grid-row: 2;
      }

      &[data-tool="keyboard"] {
        grid-column: 2 / span 4;
        grid-row: 3;
      }
    }
  }

  @layer utilities {
    .about-tools :global(.tools-head) {
      padding-block-end: 0.75rem;
      border-block-end: var(--rule-hair) solid color-mix(in oklab, currentColor 30%, transparent);
    }

    .about-tools :global(.drawing-dot) {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      z-index: 1;
    }

    .about-tools :global(.tools-scale) {
      align-self: flex-end;
      rotate: -2deg;
    }
  }
</style>
