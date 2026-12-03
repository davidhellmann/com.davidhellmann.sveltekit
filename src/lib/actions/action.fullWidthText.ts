export const useFullWidthText = (node: HTMLElement) => {
  let rafId = 0;
  let destroyed = false;
  let lastWidth = -1;

  const measureAndApply = () => {
    rafId = 0;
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
    const fontSize = Number.parseFloat(getComputedStyle(textHolder).fontSize);
    if (!Number.isFinite(fontSize) || containerWidth <= 0 || textHolderWidth <= 0) return;

    const newFontSize = (containerWidth / textHolderWidth) * fontSize;
    if (!Number.isFinite(newFontSize) || newFontSize <= 0) return;

    textHolder.style.fontSize = `${newFontSize}px`;
  };

  const schedule = () => {
    if (destroyed || rafId) return;
    rafId = requestAnimationFrame(measureAndApply);
  };

  // Observe the container itself: it covers viewport resizes and layout changes,
  // and fires once initially after layout. Only refit when the width changes so
  // height changes caused by the refit itself don't trigger another pass.
  const observer = new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (width === lastWidth) return;
    lastWidth = width;
    schedule();
  });
  observer.observe(node);

  // Web fonts change the text width without resizing the container.
  void document.fonts?.ready.then(schedule);

  return {
    destroy() {
      destroyed = true;
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
};
