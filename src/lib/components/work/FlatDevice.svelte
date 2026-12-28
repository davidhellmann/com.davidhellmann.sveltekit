<script lang="ts">
  import type { Snippet } from "svelte";
  import type { DeviceColors } from "#lib/work/showcase.js";
  import BrowserBar from "#lib/components/media/BrowserBar.svelte";
  import { cx } from "#lib/utils/classNames.js";

  type FlatDeviceProps = {
    className?: string;
    kind?: "browser" | "phone";
    colors: DeviceColors;
    children: Snippet;
  };

  let { className, kind = "browser", colors, children }: FlatDeviceProps = $props();
</script>

<!-- Flat on purpose: no shadow, camera or buttons. Devices with depth live in media/Device.svelte. -->
<div
  class={cx("flat-device", className)}
  data-kind={kind}
  style:--device-color={colors.frame}
  style:--dot-color={colors.dots}
>
  {#if kind === "browser"}<BrowserBar />{/if}
  <div class="screen">{@render children()}</div>
</div>

<style>
  @layer components {
    .flat-device {
      --bar-color: transparent;
      --dot-gap: calc(var(--spacing) * 1.5);

      padding: 0 var(--device-rim) var(--device-rim);
      border-radius: var(--device-radius);
      background-color: var(--device-color);

      &[data-kind="phone"] {
        padding: var(--phone-rim);
        border-radius: var(--phone-radius);
      }
    }

    .screen {
      overflow: clip;
      border-radius: 0 0 calc(var(--device-radius) - var(--device-rim)) calc(var(--device-radius) - var(--device-rim));

      [data-kind="phone"] > & {
        border-radius: calc(var(--phone-radius) - var(--phone-rim));
      }
    }
  }
</style>
