import PhotoSwipe, { type SlideData } from "photoswipe";
import "photoswipe/style.css";
import "../styles/lightbox.css";
import { EASE, find, findAll, getZoom, motion, wait, wide } from "./env.js";

type Slide = NonNullable<PhotoSwipe["currSlide"]>;

/** Height of the bar on a browser window. */
const getBar = () => 38 * getZoom();
/** Space above the picture, or above the bar of its window. */
const getSpace = () => (wide.matches ? 64 : 76) * getZoom();
const HIDE_TIME = 450;
/** The card with the camera values has as good as faded by then (`--time-quick`). */
const CARD_TIME = 160;
const getScreen = ({ element }: SlideData) => element?.dataset.zoom;
/** Whole websites are much taller than the window. */
const isTall = (slide: SlideData) => getScreen(slide) === "page";

const getImage = (link: Element) => find<HTMLImageElement>("img", link);

/** All pictures of the page, each one once, although a moving row shows copies. */
function getLinks(clicked: HTMLAnchorElement) {
  const links = new Map<string, HTMLAnchorElement>();
  for (const link of findAll<HTMLAnchorElement>("[data-zoom]")) if (!links.has(link.href)) links.set(link.href, link);
  links.set(clicked.href, clicked);
  return [...links.values()].sort((a, b) => Number(a.dataset.order ?? 0) - Number(b.dataset.order ?? 0));
}

const toSlide = (link: HTMLAnchorElement): SlideData => {
  const image = getImage(link);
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

/** The picture on the page that the large one returns to, if it can be seen. */
const getVisibleImage = ({ element }: SlideData) => {
  const { href } = (element ?? {}) as HTMLAnchorElement;
  return findAll<HTMLAnchorElement>("[data-zoom]")
    .filter((link) => link.href === href && !link.closest("[inert]"))
    .map(getImage)
    .find((image) => {
      const { top, bottom, left, right } = image?.getBoundingClientRect() ?? new DOMRect();
      return bottom > 0 && top < innerHeight && right > 0 && left < innerWidth;
    });
};

/** Small pictures of all slides at the left edge. The open one always stands in the middle. */
function fillStrip(strip: HTMLElement, lightbox: PhotoSwipe, slides: readonly SlideData[]) {
  if (slides.length < 2) return strip.remove();

  const buttons = slides.map(({ srcset, msrc, src }, i) => {
    const button = document.createElement("button");
    const image = new Image();
    button.type = "button";
    button.ariaLabel = `Image ${i + 1}`;
    button.addEventListener("click", () => lightbox.goTo(i));
    Object.assign(image, { loading: "lazy", alt: "", sizes: "3.5rem", srcset: srcset ?? "", src: msrc || src });
    button.append(image);
    return button;
  });
  strip.append(...buttons);
  // Scrolling and dragging here must not move the large picture.
  for (const type of ["wheel", "pointerdown"]) strip.addEventListener(type, (event) => event.stopPropagation());

  let current: HTMLButtonElement | undefined;
  const update = (behavior: ScrollBehavior) => {
    const next = buttons[lightbox.currIndex];
    if (!next || next === current) return;
    current = next;
    for (const button of buttons) {
      button.ariaCurrent = button === next ? "true" : null;
      button.tabIndex = button === next ? 0 : -1;
    }
    strip.scrollTo({ top: next.offsetTop - (strip.clientHeight - next.offsetHeight) / 2, behavior });
  };
  lightbox.on("change", () => update(motion.matches ? "smooth" : "instant"));
  requestAnimationFrame(() => update("instant"));
}

/** Opens an image large, together with all others of the page. */
export async function openLightbox(link: HTMLAnchorElement) {
  // A second click while the card leaves.
  if ("opening" in link.dataset) return;
  link.dataset.opening = "";
  if (find("[data-card]", link)?.checkVisibility()) await wait(CARD_TIME);

  const links = getLinks(link);
  const slides = links.map(toSlide);
  const panel = find<HTMLTemplateElement>("template[data-lightbox-panel]");

  const lightbox = new PhotoSwipe({
    dataSource: slides,
    index: links.indexOf(link),
    bgOpacity: 1,
    // Without the strip of the scrollbar, which the window counts as its own.
    getViewportSizeFn: () => ({ x: document.body.clientWidth, y: innerHeight }),
    easing: EASE,
    showHideAnimationType: motion.matches ? "zoom" : "fade",
    showAnimationDuration: 600,
    hideAnimationDuration: HIDE_TIME,
    wheelToZoom: false,
    arrowPrev: false,
    arrowNext: false,
    close: false,
    zoom: false,
    counter: false,
    // Tall screenshots of websites fill the width and scroll, everything else fits into the window.
    initialZoomLevel: ({ panAreaSize, elementSize, itemData, fit }) =>
      isTall(itemData) ? Math.min(1, (panAreaSize?.x ?? 0) / (elementSize?.x ?? 1)) : fit,
    secondaryZoomLevel: ({ itemData, fit }) => (isTall(itemData) ? 1 : Math.max(1, fit * 2)),
    maxZoomLevel: 3,
    paddingFn: (_, slide) => {
      const top = getSpace() + (getScreen(slide) ? getBar() : 0);
      const zoom = getZoom();
      const side = (wide.matches ? 168 : 12) * zoom;
      const bottom = wide.matches ? (isTall(slide) ? 0 : 64) : 84;
      return { top, bottom: bottom * zoom, left: side, right: side };
    }
  });

  lightbox.addFilter("thumbEl", (_, slide) => getVisibleImage(slide) as HTMLElement);

  // PhotoSwipe gives the preview a width of 250 pixels and scales it to the size of the picture.
  lightbox.on("contentResize", ({ content, width, height }) => {
    content.placeholder?.element?.style.setProperty("--scale", String(width / 250));

    // Screenshots stand in a browser window. It lies behind the picture and moves and grows with it.
    const { slide } = content;
    if (!slide || !getScreen(slide.data)) return;
    let frame = find(".pswp__window", slide.container);
    if (!frame) {
      const template = find<HTMLTemplateElement>("template[data-lightbox-window]");
      frame = template?.content.firstElementChild?.cloneNode(true) as HTMLElement;
      const address = find("[data-address]", frame);
      if (address) address.textContent = slide.data.element?.dataset.host ?? "";
      slide.container.prepend(frame);
    }
    frame.style.width = `${width}px`;
    frame.style.setProperty("--height", `${height}px`);
    holdBar(slide);
  });

  // A website begins at its top, not in the middle.
  lightbox.on("initialZoomPan", ({ slide }) => {
    if (isTall(slide.data)) slide.pan.y = slide.bounds.min.y;
    slide.container.style.setProperty("--scrolled", "0px");
  });

  // The bar of the window stays where it is, only the page below it scrolls. What has passed the bar is cut off
  // (lightbox.css). PhotoSwipe moves and scales the whole slide, so both lengths take its scale out again.
  const holdBar = (slide: Slide) => {
    const { opener } = lightbox;
    if (opener.isClosing || !getScreen(slide.data)) return;
    const { style } = slide.container;
    const scale = opener.isOpen ? slide.currZoomLevel / (slide.currentResolution || slide.zoomLevels.initial) : 1;
    const scrolled = opener.isOpen ? Math.max(0, getSpace() + getBar() - slide.pan.y) : 0;
    style.setProperty("--bar", `${getBar() / scale}px`);
    style.setProperty("--scrolled", `${scrolled / scale}px`);
  };
  lightbox.on("zoomPanUpdate", ({ slide }) => holdBar(slide));

  // On the way back to the page the picture becomes whole again, in step with the transition of PhotoSwipe.
  lightbox.on("close", () => {
    const slide = lightbox.currSlide;
    if (!slide || !getScreen(slide.data)) return;
    const { container, currZoomLevel: before } = slide;
    const makeWhole = () => {
      const from = parseFloat(container.style.getPropertyValue("--scrolled"));
      // The slide shrinks at the same time. Divided by its scale, the bar takes the straight way.
      const shrink = 1 - slide.currZoomLevel / before;
      const steps = Array.from({ length: 21 }, (_, i) => `${(from * (1 - i / 20)) / (1 - (shrink * i) / 20)}px`);
      const [transition] = container.getAnimations();
      container.style.setProperty("--scrolled", "0px");
      const animation = container.animate({ "--scrolled": steps }, { duration: HIDE_TIME, easing: EASE });
      if (transition) animation.startTime = transition.startTime;
    };
    container.addEventListener("transitionrun", makeWhole, { once: true });
  });

  lightbox.on("uiRegister", () => {
    lightbox.ui?.registerElement({
      name: "panel",
      appendTo: "root",
      onInit: (element) => {
        if (!panel) return;
        element.append(panel.content.cloneNode(true));

        const strip = find("[data-lightbox-strip]", element);
        if (strip) fillStrip(strip, lightbox, slides);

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

  // The page behind stands still. PhotoSwipe itself leaves it scrollable. A scrollbar that takes room leaves it free, or
  // the page would get wider and jump.
  const { style: page, clientWidth } = document.documentElement;
  Object.assign(page, { overflow: "hidden", scrollbarGutter: clientWidth < innerWidth ? "stable" : "" });

  // The view lies on the page, not on the window: Chrome on iPhones paints over both ends of a fixed layer, where the
  // buttons stand. Turning the phone or a bar that shrinks changes the window, so the place is set again.
  const place = () => {
    if (lightbox.element) Object.assign(lightbox.element.style, { top: `${scrollY}px`, height: `${innerHeight}px` });
  };
  for (const type of ["scroll", "resize"]) addEventListener(type, place);
  lightbox.on("destroy", () => {
    page.overflow = page.scrollbarGutter = "";
    delete link.dataset.opening;
    for (const type of ["scroll", "resize"]) removeEventListener(type, place);
  });

  lightbox.init();
  place();
}
