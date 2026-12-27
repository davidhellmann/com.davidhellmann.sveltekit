<script lang="ts">
  import PaperMain from "#lib/components/containers/PaperMain.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<PaperMain {children} />
