import PhotoSwipe, { type SlideData } from "photoswipe";
import "photoswipe/style.css";
import "../styles/lightbox.css";
import { calm, EASE, find, findAll } from "./env.js";

const isNarrow = () => innerWidth <= 790;

const toSlide = (link: HTMLAnchorElement): SlideData => {
  const image = find<HTMLImageElement>("img", link);
  return {
    src: link.href,
    srcset: image?.srcset,
    msrc: image?.currentSrc,
    alt: image?.alt,
    width: Number(link.dataset.width),
    height: Number(link.dataset.height),
    element: link,
    thumbCropped: true
  };
};

/** Opens an image large, together with all others of the page. */
export function openLightbox(link: HTMLAnchorElement) {
  const links = findAll<HTMLAnchorElement>("[data-zoom]");
  const panel = find<HTMLTemplateElement>("template[data-lightbox-panel]");
  const isTall = link.dataset.zoom === "width";

  const lightbox = new PhotoSwipe({
    dataSource: links.map(toSlide),
    index: links.indexOf(link),
    bgOpacity: 1,
    easing: EASE,
    showHideAnimationType: calm.matches ? "none" : "zoom",
    showAnimationDuration: 600,
    hideAnimationDuration: 450,
    wheelToZoom: false,
    arrowPrev: false,
    arrowNext: false,
    close: false,
    zoom: false,
    counter: false,
    // Tall screenshots of websites fill the width and scroll, everything else fits into the window.
    initialZoomLevel: isTall ? ({ panAreaSize, elementSize }) => Math.min(1, (panAreaSize?.x ?? 0) / (elementSize?.x ?? 1)) : "fit",
    secondaryZoomLevel: isTall ? 1 : 2,
    maxZoomLevel: 3,
    paddingFn: () =>
      isNarrow()
        ? { top: 76, bottom: 84, left: 12, right: 12 }
        : { top: isTall ? 0 : 64, bottom: isTall ? 0 : 64, left: 168, right: 168 }
  });

  lightbox.on("uiRegister", () => {
    lightbox.ui?.registerElement({
      name: "panel",
      appendTo: "root",
      onInit: (element) => {
        if (!panel) return;
        element.append(panel.content.cloneNode(true));

        const caption = find("[data-lightbox-caption]", element);
        const count = find("[data-lightbox-count]", element);
        const update = () => {
          const total = lightbox.getNumItems();
          if (caption) caption.textContent = links[lightbox.currIndex]?.dataset.caption ?? "";
          if (count) count.textContent = total > 1 ? `${lightbox.currIndex + 1} of ${total}` : "";
        };

        for (const button of findAll("[data-lightbox]", element)) {
          const action = button.dataset.lightbox as "close" | "prev" | "next";
          button.hidden = action !== "close" && links.length < 2;
          button.addEventListener("click", () => lightbox[action]());
        }
        lightbox.on("change", update);
        update();
      }
    });
  });

  // The page behind stands still. PhotoSwipe itself leaves it scrollable.
  const root = document.documentElement;
  root.style.overflow = "hidden";
  lightbox.on("destroy", () => (root.style.overflow = ""));

  lightbox.init();
}
