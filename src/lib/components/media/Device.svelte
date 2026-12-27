<script lang="ts">
  import { cx } from "#lib/utils/classNames.js";
  import type { ProjectDevice } from "#lib/data/projects.js";
  import type { ImageAsset } from "#lib/types/content.js";
  import Image from "#lib/components/media/Image.svelte";
  import type { ComponentProps } from "svelte";

  type DeviceProps = {
    compName?: string;
    className?: string;
    device: ProjectDevice;
    image: ImageAsset;
    sizes?: string;
    lazy?: boolean;
    fetchPriority?: ComponentProps<typeof Image>["fetchPriority"];
  };

  let {
    compName = "Device",
    className,
    device,
    image,
    sizes,
    lazy = true,
    fetchPriority = "auto"
  }: DeviceProps = $props();
</script>

<div data-comp={compName} data-device={device} class={cx("device", className)}>
  <Image className="device-image" {image} {sizes} {lazy} {fetchPriority} />
</div>

<style>
  @layer components {
    .device {
      --bezel: 1.8%;
      --device-radius: calc(var(--spacing) * 4);

      padding: var(--bezel);
      border-radius: var(--device-radius);
      background-color: var(--color-neutral-950);
      box-shadow:
        inset 0 0 0 1px var(--color-neutral-700),
        var(--shadow-xl);

      &[data-device="tablet"] {
        --bezel: 2.2%;
        --device-radius: calc(var(--spacing) * 6);

        background-color: var(--color-neutral-100);
        box-shadow:
          inset 0 0 0 1px var(--color-neutral-400),
          var(--shadow-xl);
      }

      &[data-device="phone"] {
        --bezel: 3.6%;
        --device-radius: calc(var(--spacing) * 11);
      }
    }

    .device :global(.device-image) {
      display: block;
      block-size: auto;
      border-radius: calc(var(--device-radius) - var(--spacing) * 2);
    }
  }
</style>
