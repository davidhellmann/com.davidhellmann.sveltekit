export const useJumpingLetters = (node: HTMLElement) => {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canHover || prefersReducedMotion) {
    return;
  }

  const handleMouseOver = (event: MouseEvent) => {
    const letter = (event.target as HTMLElement | null)?.closest("[data-letter-index]");
    const span = letter?.querySelector("span");
    if (span && !span.classList.contains("animate-letter")) {
      span.classList.add("animate-letter");
    }
  };

  const handleAnimationEnd = (event: AnimationEvent) => {
    const letter = (event.target as HTMLElement | null)?.closest("[data-letter-index]");
    const span = letter?.querySelector("span");
    if (span) {
      span.classList.remove("animate-letter");
    }
  };

  node.addEventListener("mouseover", handleMouseOver);
  node.addEventListener("animationend", handleAnimationEnd);

  return {
    update() {},
    destroy() {
      node.removeEventListener("mouseover", handleMouseOver);
      node.removeEventListener("animationend", handleAnimationEnd);
    }
  };
};
