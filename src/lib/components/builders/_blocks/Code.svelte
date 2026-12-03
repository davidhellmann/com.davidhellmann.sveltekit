<script lang="ts">
  import Code from "#lib/components/text/Code.svelte";

  type BlockCode = {
    compName?: string;
    code: string;
    language: string;
    name?: string;
    html?: string;
    highlightedHtml?: string;
  };

  const { compName = "BlockCode", code, language, name, html, highlightedHtml }: BlockCode = $props();
</script>

{#if code}
  <div class="span-content" data-comp={compName}>
    <Code {code} {language} {name} {html} {highlightedHtml} />
  </div>
{/if}
