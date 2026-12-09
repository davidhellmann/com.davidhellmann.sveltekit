<script lang="ts">
  import InkIllustration from "#lib/components/diary/InkIllustration.svelte";
  import type { IllustrationName } from "#lib/illustrations/manifest.js";
  import { cx } from "#lib/utils/classNames.js";
  import { jp } from "#lib/data/japanese.js";
  import SectionTitle from "#lib/components/diary/SectionTitle.svelte";
  import NumberDot from "#lib/components/diary/NumberDot.svelte";
  import HandNote from "#lib/components/diary/HandNote.svelte";

  /**
   * "Basic tools" spread: a numbered
   * key on the left page, matching ink drawings on the right. The objects are generic;
   * each entry points to the chapter of this site it belongs to.
   */
  type AboutToolsProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "AboutTools", className }: AboutToolsProps = $props();

  type Tool = {
    id: string;
    name: string;
    before: string;
    link?: { href: string; text: string };
    after?: string;
    drawing: IllustrationName;
  };

  const tools: Tool[] = [
    {
      id: "laptop",
      name: "Laptop",
      before: "The workbench. Design files and code for everything in the ",
      link: { href: "/work", text: "Work" },
      after: " chapter.",
      drawing: "tool-laptop"
    },
    {
      id: "keyboard",
      name: "Keyboard",
      before: "For typing code, and the longer notes in the ",
      link: { href: "/blog", text: "Blog" },
      after: ".",
      drawing: "tool-keyboard"
    },
    {
      id: "camera",
      name: "Camera",
      before: "Behind the photos in the ",
      link: { href: "/photos", text: "Photos" },
      after: " chapter.",
      drawing: "tool-camera"
    },
    {
      id: "notebook",
      name: "Notebook & pen",
      before: "First sketches and loose ideas, before the first pixel.",
      drawing: "tool-notebook"
    },
    {
      id: "coffee",
      name: "Coffee",
      before: "Keeps the rest running.",
      drawing: "tool-coffee"
    },
    {
      id: "bike",
      name: "Bike",
      before: "For the hours away from the desk.",
      drawing: "tool-bike"
    }
  ];
</script>

<section
  class={cx("about-tools page-butter cut-sheet", className)}
  data-cut="mirror"
  data-comp={compName}
  aria-labelledby="about-tools-title"
>
  <div class="spread fluid-grid">
    <div class="page page-verso">
      <SectionTitle
        className="tools-title"
        id="about-tools-title"
        title="Basic tools"
        kicker="The everyday kit"
        jp={jp.tools}
        size="lg"
      />
      <p class="tools-intro">What is on the desk every day, drawn opposite, and where each one shows up on the blog.</p>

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
      <div
        class="drawings"
        role="img"
        aria-label="Ink drawings of a laptop, a keyboard, a camera, a notebook with a pen, a coffee machine, and a bike"
      >
        {#each tools as tool (tool.id)}
          <div class="drawing" data-tool={tool.id}>
            <InkIllustration
              name={tool.drawing}
              className="drawing-art"
              sizes={tool.id === "bike" ? "(min-width: 64rem) 45vw, 92vw" : "(min-width: 64rem) 24vw, 46vw"}
            />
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
      padding-block: calc(clamp(3rem, 8vw, 7rem) + var(--cut-tilt));
    }

    .spread {
      row-gap: clamp(3rem, 8vw, 5rem);

      /* Gutter rule between the two pages on wide screens, set slightly askew. */
      @media (width >= 64rem) {
        &::after {
          content: "";
          grid-column: col-6 / span 1;
          grid-row: 1;
          justify-self: center;
          inline-size: var(--rule-hair);
          background-color: currentColor;
          opacity: 0.25;
          rotate: 1.2deg;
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
      padding-block: 0.75rem;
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

    /*
     * Drawings laid out like objects on a table, roughly at their real size relative
     * to each other (loosely; the note says "not to scale"): laptop, coffee machine,
     * keyboard and notebook about the same width, the camera somewhat smaller, the
     * bike leaning across the whole bottom.
     */
    .drawings {
      display: grid;
      grid-template-columns: repeat(24, minmax(0, 1fr));
      align-items: end;
      gap: clamp(1.5rem, 4vw, 3rem) clamp(0.25rem, 0.75vw, 0.75rem);
    }

    .drawing {
      position: relative;

      &[data-tool="laptop"] {
        grid-column: 1 / span 12;
        grid-row: 1;
      }

      &[data-tool="coffee"] {
        grid-column: 14 / span 10;
        grid-row: 1;
      }

      &[data-tool="keyboard"] {
        grid-column: 1 / span 9;
        grid-row: 2;
      }

      &[data-tool="camera"] {
        grid-column: 10 / span 8;
        grid-row: 2;
        /* Dropped a little below the row's base line, so the table looks used rather than set.
           An offset, not translate: a transform would start a stacking context and the
           drawing's multiply blend would show its white paper instead of the page tint. */
        inset-block-start: clamp(0.75rem, 2.5vw, 2rem);
      }

      &[data-tool="notebook"] {
        grid-column: 18 / span 7;
        grid-row: 2;
      }

      &[data-tool="bike"] {
        grid-column: 1 / -1;
        grid-row: 3;
      }
    }
  }

  @layer utilities {
    .about-tools :global(.tools-scale) {
      align-self: flex-end;
      rotate: -2deg;
    }
  }
</style>
