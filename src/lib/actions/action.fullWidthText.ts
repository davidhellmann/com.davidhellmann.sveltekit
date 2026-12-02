export const useFullWidthText = (node: HTMLElement) => {
  let destroyed = false;
  let lastWidth = -1;

  const fwt = () => {
    if (destroyed) return;
    const textHolder = node.querySelector("span");
    if (!textHolder) return;

    // Reset to the stylesheet size first so a refit measures the base size, not the previous fit.
    textHolder.style.removeProperty("font-size");
    Object.assign(textHolder.style, {
      wordBreak: "keep-all",
      whiteSpace: "pre",
      lineHeight: "1cap"
    });

    // Read everything before writing to avoid extra reflows.
    const containerWidth = node.getBoundingClientRect().width;
    const textHolderWidth = textHolder.getBoundingClientRect().width;
    const fontSize = parseFloat(getComputedStyle(textHolder).fontSize);
    if (!textHolderWidth) return;

    textHolder.style.fontSize = `${(containerWidth / textHolderWidth) * fontSize}px`;
  };

  // Observe the container itself: it covers viewport resizes and layout changes,
  // and fires once initially after layout. Only refit when the width changes so
  // height changes caused by the refit itself don't trigger another pass.
  const observer = new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (width === lastWidth) return;
    lastWidth = width;
    fwt();
  });
  observer.observe(node);

  // Web fonts change the text width without resizing the container.
  void document.fonts?.ready.then(fwt);

  return {
    destroy() {
      destroyed = true;
      observer.disconnect();
    }
  };
};
