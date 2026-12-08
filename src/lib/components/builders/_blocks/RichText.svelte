<script lang="ts">
  import RichText from "#lib/components/text/RichText.svelte";

  type BlockRichText = {
    compName?: string;
    html: string;
  };

  const { compName = "BlockRichText", html }: BlockRichText = $props();
</script>

{#if html}
  <div class="block-richtext" data-comp={compName} data-width="text">
    <RichText {html} className="block-richtext-prose" />
  </div>
{/if}

<style>
  @layer components {
    .block-richtext :global(.block-richtext-prose) {
      max-inline-size: var(--measure);
    }
  }
</style>
