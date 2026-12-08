type LightGalleryInstance = ReturnType<typeof import("lightgallery").default>;

const NO_SCROLL_CLASS = "no-scroll";

type LightboxItem = {
  src: string | undefined;
  thumb: string | undefined;
  width: string | undefined;
};

type LightboxParams = {
  items: LightboxItem[];
  showThumbs?: boolean;
  className?: string;
};

export const useLightbox = (node: HTMLElement, initialParams: LightboxParams) => {
  let currentParams = {
    showThumbs: true,
    className: "",
    ...initialParams
  };
  let dynamicGallery: LightGalleryInstance | undefined;
  let galleryPromise: Promise<LightGalleryInstance | undefined> | undefined;
  let isDestroyed = false;

  const ensureGallery = async (): Promise<LightGalleryInstance | undefined> => {
    if (dynamicGallery) return dynamicGallery;
    if (galleryPromise) return galleryPromise;

    galleryPromise = (async () => {
      const [{ default: lightGallery }, { default: lgThumbnail }, { default: lgZoom }] = await Promise.all([
        import("lightgallery"),
        import("lightgallery/plugins/thumbnail"),
        import("lightgallery/plugins/zoom"),
        import("lightgallery/css/lightgallery.css"),
        import("lightgallery/css/lg-zoom.css"),
        import("lightgallery/css/lg-thumbnail.css")
      ]);

      await import("#lib/styles/lightbox.css");

      if (isDestroyed) return undefined;

      dynamicGallery = lightGallery(node, {
        plugins: [lgThumbnail, lgZoom],
        addClass: currentParams.className,
        download: false,
        thumbnail: currentParams.showThumbs,
        counter: false,
        dynamic: true,
        infiniteZoom: false,
        dynamicEl: currentParams.items
      });

      return dynamicGallery;
    })();

    return galleryPromise;
  };

  // Named handlers so destroy() can remove the exact same references.
  const lockScroll = () => document.documentElement.classList.add(NO_SCROLL_CLASS);
  const unlockScroll = () => document.documentElement.classList.remove(NO_SCROLL_CLASS);
  const openAtClickedImage = async (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    // Image or any trigger (e.g. a <button data-index>) — keyboard clicks target the button itself.
    const trigger = target?.closest<HTMLElement>("[data-index]");
    const rawIndex = trigger && node.contains(trigger) ? trigger.getAttribute("data-index") || "0" : "0";
    const parsedIndex = Number.parseInt(rawIndex, 10);
    const index = Number.isNaN(parsedIndex) ? 0 : parsedIndex;

    const gallery = await ensureGallery();
    if (!gallery || isDestroyed) return;
    gallery.openGallery(index);
  };

  node.addEventListener("lgBeforeOpen", lockScroll);
  node.addEventListener("lgBeforeClose", unlockScroll);
  node.addEventListener("click", openAtClickedImage);

  return {
    update(newParams: LightboxParams) {
      currentParams = {
        showThumbs: true,
        className: "",
        ...newParams
      };
      if (dynamicGallery) {
        dynamicGallery.updateSlides(currentParams.items, 0);
      }
    },
    destroy() {
      isDestroyed = true;
      node.removeEventListener("click", openAtClickedImage);
      node.removeEventListener("lgBeforeOpen", lockScroll);
      node.removeEventListener("lgBeforeClose", unlockScroll);
      dynamicGallery?.destroy();
      dynamicGallery = undefined;
      // Navigating away while the gallery is open must not leave the page scroll-locked.
      unlockScroll();
    }
  };
};
