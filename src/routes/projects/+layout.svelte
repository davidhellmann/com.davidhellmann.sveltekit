<script lang="ts">
  import WorkLayout from "../work/+layout.svelte";
  import type { LayoutProps } from "./$types";

  let { children, ...props }: LayoutProps = $props();
</script>

<!-- Same dark page shell as /work. -->
<WorkLayout {...props}>
  {@render children()}
</WorkLayout>
