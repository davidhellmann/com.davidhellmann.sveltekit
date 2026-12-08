<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import HandNote from "#lib/components/diary/HandNote.svelte";

  /**
   * Handwritten jump to the next section, the same at the end of every home
   * section: a short note with a drawn arrow, right-aligned. Glides instead
   * of jumping (instant with reduced motion).
   */
  type JumpLinkProps = {
    compName?: string;
    className?: string;
    /** `id` of the section to scroll to. */
    to: string;
    label: string;
  };

  const { compName = "JumpLink", className, to, label }: JumpLinkProps = $props();

  const glide = (event: MouseEvent) => {
    const target = document.getElementById(to);
    if (!target) return;
    event.preventDefault();
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  };
</script>

<a class={cx("jump-link", className)} data-comp={compName} href={`#${to}`} onclick={glide}>
  <HandNote tag="span" size="md" arrow="down"><span class="marker">{label}</span></HandNote>
</a>

<style>
  @layer components {
    .jump-link {
      justify-self: end;
      margin-block-start: clamp(2.5rem, 6vw, 4.5rem);
      color: inherit;
      text-decoration: none;
    }
  }
</style>
