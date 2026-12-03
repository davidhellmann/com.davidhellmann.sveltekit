<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import Figure from "#lib/components/blocks/Figure.svelte";

  type CodeProps = {
    compName?: string;
    className?: string;
    code: string;
    language: string;
    name?: string;
    html?: string;
    highlightedHtml?: string;
  };

  const { compName = "Code", className, code, language = "js", name, html, highlightedHtml }: CodeProps = $props();
</script>

{#if code && language}
  <div data-comp={compName} class={cx("code-block", className)}>
    <Figure {html}>
      {#if name}
        <span class="label">{name}</span>
      {/if}
      {#if highlightedHtml}
        <div>
          <!-- eslint-disable-next-line svelte/no-at-html-tags -->
          {@html highlightedHtml}
        </div>
      {:else}
        <pre><code>{code}</code></pre>
      {/if}
    </Figure>
  </div>
{/if}

<style>
  @layer components {
    .code-block {
      margin-block-start: calc(var(--spacing) * 10);
    }

    .label {
      display: flex;
      align-items: center;
      gap: calc(var(--spacing) * 3);
      align-self: flex-start;
      background-color: #262335;
      color: var(--color-neutral-200);
      font-size: var(--text-xs);
      line-height: var(--text-xs--line-height);
      padding-inline: calc(var(--spacing) * 4);
      padding-block: calc(var(--spacing) * 2);
      margin-block: calc(var(--spacing) * -10) calc(var(--spacing) * -8);
      margin-inline-start: var(--spacing-fluid);
      border-top-left-radius: var(--radius-xl);
      border-top-right-radius: var(--radius-xl);

      @media (width >= 48rem) {
        margin-block-end: calc(var(--spacing-fluid) * -1);
      }

      &::after {
        content: "";
        display: block;
        inline-size: calc(var(--spacing) * 2);
        block-size: calc(var(--spacing) * 2);
        background-color: var(--color-accent-purple-400);
        border-radius: var(--radius-full);
      }
    }

    .code-block :global(pre) {
      padding: 0;
      overflow-x: auto;
      border-radius: 0.875rem;
    }

    .code-block :global(code) {
      counter-reset: step;
      inline-size: 100%;
      counter-increment: step calc(var(--start, 1) - 1);
      font-size: 15px;
      line-height: 1.5;
      display: flex;
      flex-flow: column wrap;
    }

    .code-block :global(code .line::before) {
      content: counter(step);
      counter-increment: step;
      inline-size: 3rem;
      text-align: end;
      margin-inline-end: 0.5rem;
      padding-inline-end: 0.5rem;
      display: inline-block;
      color: rgb(255 255 255 / 0.2);

      @media (width >= 64rem) {
        border-inline-end: 1px solid rgb(255 255 255 / 0.2);
        inline-size: 5rem;
        margin-inline-end: 1.5rem;
        padding-inline-end: 1rem;
      }
    }

    .code-block :global(code .line:first-of-type::before) {
      padding-block-start: 1rem;
    }

    .code-block :global(code .line:last-of-type::before) {
      padding-block-end: 1rem;
    }
  }
</style>
