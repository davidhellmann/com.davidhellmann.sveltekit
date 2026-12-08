<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";

  /**
   * Fine-liner drawing: an open sketchbook with notes and a wireframe, a yellow
   * pencil resting across it. Decorative chapter art for the Work section.
   */
  type WorkSketchbookProps = {
    compName?: string;
    className?: string;
  };

  const { compName = "WorkSketchbook", className }: WorkSketchbookProps = $props();
</script>

<svg
  class={cx("work-sketchbook", className)}
  data-comp={compName}
  viewBox="4 44 336 200"
  aria-hidden="true"
  focusable="false"
>
  <!-- back cover -->
  <path class="fill-sand" d="M14 70c48-9 100-8 152 6 52-15 104-16 158-7l-5 140c-52-8-102-6-153 9-50-14-100-16-149-8z" />
  <!-- pages -->
  <path class="fill-paper" d="M22 62c48-10 96-9 144 4l1 136c-48-14-95-14-141-5z" />
  <path class="fill-paper" d="M166 66c49-13 99-14 150-6l-4 138c-49-8-97-7-145 5z" />
  <path d="M166 66v136" />
  <path d="M26 204c46-9 92-8 140 6 48-13 97-14 146-6" />

  <!-- left page: handwritten notes -->
  <g class="thin">
    <path d="M44 88c14-2 30-2 46-1" />
    <path d="M44 104c22-3 54-3 92 0" />
    <path d="M44 117c20-2 46-2 76 0" />
    <path d="M44 130c24-2 52-2 84 1" />
    <path d="M44 150c12-2 24-2 36-1" />
    <path d="M44 163c22-2 48-2 78 0" />
    <path d="M44 176c16-2 36-2 58 0" />
  </g>
  <circle cx="142" cy="88" r="8" />
  <path class="thin" d="M138 88l3 3 6-7" />

  <!-- right page: a page wireframe -->
  <path d="M186 84c34-3 72-3 110-1l-1 92c-36 2-73 2-109 0z" />
  <path class="thin" d="M187 98c36-1 72-1 108 0" />
  <circle class="thin" cx="194" cy="91" r="1.6" />
  <circle class="thin" cx="200" cy="91" r="1.6" />
  <path class="fill-wash" d="M196 108h44v34h-44z" />
  <path class="thin" d="M196 108l44 34M240 108l-44 34" />
  <g class="thin">
    <path d="M250 110c10-1 24-1 36 0" />
    <path d="M250 120c10-1 22-1 32 0" />
    <path d="M250 130c10-1 24-1 36 0" />
    <path d="M196 154c26-1 60-1 90 0" />
    <path d="M196 164c20-1 40-1 60 0" />
  </g>

  <!-- pencil -->
  <g transform="rotate(-24 262 196)">
    <path class="fill-butter" d="M190 190h112v13H190z" />
    <path class="thin" d="M190 196.5h112" />
    <path class="fill-sand" d="M302 190l20 6.5-20 6.5z" />
    <path class="fill-ink" d="M316 194.5l6 2-6 2z" />
    <path d="M178 190h12v13h-12c-4 0-6-3-6-6.5s2-6.5 6-6.5z" />
    <path class="thin" d="M184 190v13" />
  </g>

  <!-- a little hand-drawn arrow from note to wireframe -->
  <path class="thin" d="M120 150c18 8 40 6 58-6" />
  <path class="thin" d="M170 140l9 4-6 8" />
</svg>

<style>
  @layer components {
    .work-sketchbook {
      display: block;
      inline-size: 100%;
      block-size: auto;
      overflow: visible;
      color: var(--color-ink);
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .thin {
      stroke-width: 1.35;
    }

    .fill-paper {
      fill: var(--color-paper);
    }

    .fill-sand {
      fill: var(--color-sand);
    }

    .fill-wash {
      fill: var(--color-wash);
    }

    .fill-butter {
      fill: var(--color-butter);
    }

    .fill-ink {
      fill: currentColor;
    }
  }
</style>
