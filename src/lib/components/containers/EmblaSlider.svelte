<script lang="ts">
  import type { EmblaOptionsType } from "embla-carousel";
  import emblaCarouselSvelte from "embla-carousel-svelte";
  import Autoscroll from "embla-carousel-auto-scroll";
  import { WheelGesturesPlugin, type WheelGesturesPluginOptions } from "embla-carousel-wheel-gestures";
  import type { AutoScrollOptionsType } from "embla-carousel-auto-scroll";
  import { cx } from "#lib/utils/classNames.js";
  import type { Snippet } from "svelte";

  type EmblaVAlign = "center" | "start" | "end";

  type EmblaSliderProps = {
    compName?: string;
    className?: string;
    vAlign?: EmblaVAlign;
    children: Snippet;
    pluginAutoscroll?: boolean;
    pluginWheelGestures?: boolean;
    emblaOptions?: EmblaOptionsType;
    autoScrollOptions?: AutoScrollOptionsType;
    wheelGesturesOptions?: WheelGesturesPluginOptions;
  };

  let {
    compName = "EmblaSlider",
    vAlign = "center",
    className,
    children,
    pluginAutoscroll = false,
    pluginWheelGestures = true,
    emblaOptions,
    autoScrollOptions,
    wheelGesturesOptions
  }: EmblaSliderProps = $props();
  let options: EmblaOptionsType = { loop: true, dragFree: true, align: "start", ...emblaOptions };
  let plugins = [];

  if (pluginAutoscroll) {
    plugins.push(
      Autoscroll({
        speed: 2,
        direction: "forward",
        startDelay: 0,
        stopOnMouseEnter: false,
        stopOnInteraction: false,
        ...autoScrollOptions
      })
    );
  }

  if (pluginWheelGestures) {
    plugins.push(
      WheelGesturesPlugin({
        ...wheelGesturesOptions
      })
    );
  }
</script>

{#if children}
  <div class={cx("embla", className)} data-comp={compName} use:emblaCarouselSvelte={{ options, plugins }}>
    <div class="embla__container" data-v-align={vAlign}>
      {@render children()}
    </div>
  </div>
{/if}

<style>
  @layer components {
    .embla__container {
      display: flex;

      &[data-v-align="center"] {
        align-items: center;
      }

      &[data-v-align="start"] {
        align-items: flex-start;
      }

      &[data-v-align="end"] {
        align-items: flex-end;
      }
    }
  }
</style>
