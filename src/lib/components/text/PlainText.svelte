<script lang="ts">
  type PlainTextProps = {
    compName?: string;
    className?: string;
    text: string;
  };

  const { compName = "PlainText", className, text }: PlainTextProps = $props();
</script>

{#if text}
  <p data-comp={compName} class={className}>
    {#each text.split("\n") as line, i (i)}
      {#if i > 0}<br />{/if}{line}
    {/each}
  </p>
{/if}
