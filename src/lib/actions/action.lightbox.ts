import lightGallery from "lightgallery";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";

const NO_SCROLL_CLASS = "no-scroll";

export const useLightbox = (
  node: HTMLElement,
  {
    items,
    showThumbs = true,
    className = ""
  }: {
    items: {
      src: string | undefined;
      thumb: string | undefined;
      width: string | undefined;
    }[];
    showThumbs?: boolean;
    className?: string;
  }
) => {
  const dynamicGallery = lightGallery(node, {
    plugins: [lgThumbnail, lgZoom],
    addClass: className,
    download: false,
    thumbnail: showThumbs,
    counter: false,
    dynamic: true,
    infiniteZoom: false,
    dynamicEl: items
  });

  // Named handlers so destroy() can remove the exact same references.
  const lockScroll = () => document.documentElement.classList.add(NO_SCROLL_CLASS);
  const unlockScroll = () => document.documentElement.classList.remove(NO_SCROLL_CLASS);
  const openAtClickedImage = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const index = target.tagName === "IMG" ? target.getAttribute("data-index") || "0" : "0";
    dynamicGallery.openGallery(parseInt(index, 10));
  };

  node.addEventListener("lgBeforeOpen", lockScroll);
  node.addEventListener("lgBeforeClose", unlockScroll);
  node.addEventListener("click", openAtClickedImage);

  return {
    update(newParams: { items: typeof items; showThumbs?: boolean; className?: string }) {
      dynamicGallery.updateSlides(newParams.items, 0);
    },
    destroy() {
      node.removeEventListener("click", openAtClickedImage);
      node.removeEventListener("lgBeforeOpen", lockScroll);
      node.removeEventListener("lgBeforeClose", unlockScroll);
      dynamicGallery.destroy();
      // Navigating away while the gallery is open must not leave the page scroll-locked.
      unlockScroll();
    }
  };
};
