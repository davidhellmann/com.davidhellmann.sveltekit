import type { gsap as GsapInstance } from "gsap";
import type { SplitText as SplitTextPlugin } from "gsap/SplitText";

type SplitTextDirection = "fromTop" | "fromBottom";

export type SplitTextOptions = {
  direction?: SplitTextDirection;
  jumpingLetters?: boolean;
};

type GsapModules = {
  gsap: typeof GsapInstance;
  SplitText: typeof SplitTextPlugin;
};

let gsapModulesPromise: Promise<GsapModules> | undefined;

const loadGsap = (): Promise<GsapModules> => {
  if (!gsapModulesPromise) {
    gsapModulesPromise = Promise.all([import("gsap"), import("gsap/SplitText")])
      .then(([{ gsap }, { SplitText }]) => {
        gsap.registerPlugin(SplitText);
        return { gsap, SplitText };
      })
      .catch((error) => {
        gsapModulesPromise = undefined;
        throw error;
      });
  }

  return gsapModulesPromise;
};

export function useSplitText(
  node: HTMLElement,
  { direction = "fromBottom", jumpingLetters = true }: SplitTextOptions = {}
) {
  let timeline: gsap.core.Timeline | undefined;
  let split: SplitTextPlugin | undefined;
  let observer: IntersectionObserver | undefined;
  let removeJumpListeners: (() => void) | undefined;
  let loadedGsap: typeof GsapInstance | undefined;
  let destroyed = false;

  const canJump = jumpingLetters && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reveal = () => {
    node.removeAttribute("hidden");
    node.setAttribute("data-split-text-ready", "");
  };

  const restore = () => {
    if (split?.isSplit) split.revert();
    if (loadedGsap) {
      loadedGsap.set(node, { clearProps: "height,opacity" });
    } else {
      node.style?.removeProperty?.("height");
      node.style?.removeProperty?.("opacity");
    }
    reveal();
  };

  const play = (gsap: typeof GsapInstance, SplitText: typeof SplitTextPlugin) => {
    if (destroyed) return;

    // Svelte can leave empty text nodes after client-side navigation. SplitText's
    // custom word delimiter assumes every text node contains at least one word.
    node.normalize();

    const naturalHeight = node.getBoundingClientRect().height;

    split = SplitText.create(node, {
      type: "lines,words,chars",
      tag: "span",
      aria: "auto",
      wordDelimiter: {
        delimiter: /(?<=\s)|(?=\s)|(?<=[-\u00ad])/u,
        replaceWith: ""
      }
    });

    const lines = split.lines as HTMLElement[];
    const characters = split.chars as HTMLElement[];
    const charactersByLine = lines.map((line) => characters.filter((character) => line.contains(character)));
    const lineStep = lines.length > 1 ? lines[1].getBoundingClientRect().top - lines[0].getBoundingClientRect().top : 0;
    const directionMultiplier = direction === "fromTop" ? -1 : 1;
    const linesInAnimationOrder = direction === "fromTop" ? lines.toReversed() : lines;
    const charactersInAnimationOrder = direction === "fromTop" ? charactersByLine.toReversed() : charactersByLine;
    const jumpTargets: HTMLElement[] = [];

    if (canJump) {
      characters.forEach((character) => {
        const target = document.createElement("span");

        Object.assign(target.style, {
          display: "block",
          transformOrigin: "50% 100%"
        });
        target.textContent = character.textContent;
        character.replaceChildren(target);
        jumpTargets.push(target);
      });
    }

    gsap.set(split.words, { display: "inline-flex", whiteSpace: "nowrap" });
    gsap.set(split.chars, { display: "inline-block" });

    lines.forEach((line) => {
      const styles = getComputedStyle(line);
      const lineHeight = Number.parseFloat(styles.lineHeight);
      const clipOverflow = Number.parseFloat(styles.fontSize) * 0.15;

      Object.assign(line.style, {
        boxSizing: "border-box",
        display: "block",
        height: `${lineHeight + clipOverflow * 2}px`,
        marginBottom: `${-clipOverflow * 2}px`,
        overflow: "hidden",
        paddingBottom: `${clipOverflow}px`,
        paddingTop: `${clipOverflow}px`,
        position: "relative",
        top: `${-clipOverflow}px`,
        whiteSpace: "nowrap"
      });
    });

    gsap.set(lines, {
      y: (lineIndex) => {
        const lineOffset = direction === "fromTop" ? -lineIndex : lines.length - 1 - lineIndex;

        return lineOffset * lineStep;
      }
    });
    gsap.set(node, { height: naturalHeight });

    timeline = gsap.timeline({
      onStart: () => {
        reveal();
        gsap.set(node, { opacity: 1 });
      },
      onComplete: () => {
        gsap.set(lines, {
          clearProps: "boxSizing,height,marginBottom,overflow,paddingBottom,paddingTop,position,top"
        });
        gsap.set(node, { clearProps: "height,opacity" });

        if (canJump) {
          const listeners = characters.map((character, index) => {
            const target = jumpTargets[index];
            const startJump = () => {
              if (target.classList.contains("animate-letter")) return;

              target.classList.add("animate-letter");
            };
            const finishJump = () => target.classList.remove("animate-letter");

            character.addEventListener("pointerenter", startJump);
            target.addEventListener("animationend", finishJump);

            return () => {
              character.removeEventListener("pointerenter", startJump);
              target.removeEventListener("animationend", finishJump);
              target.classList.remove("animate-letter");
            };
          });

          removeJumpListeners = () => listeners.forEach((removeListener) => removeListener());
        }
      }
    });

    charactersInAnimationOrder.forEach((characters, animationIndex) => {
      const lineStart = animationIndex * 0.735;

      if (animationIndex > 0) {
        const remainingLineCount = lines.length - 1 - animationIndex;

        timeline?.to(
          linesInAnimationOrder.slice(0, animationIndex),
          {
            y: remainingLineCount * lineStep * directionMultiplier,
            duration: 0.8,
            ease: "power4.inOut"
          },
          lineStart
        );
      }

      timeline?.fromTo(
        characters,
        {
          y: (characterIndex, character) => {
            const glyph = character.textContent ?? "";
            const getsLongRoll =
              !["y", "p", "q"].includes(glyph.toLowerCase()) && (characterIndex % 5 === 0 || characterIndex % 8 === 0);
            const distance = getsLongRoll ? 240 : 160;

            return `${distance * directionMultiplier}%`;
          }
        },
        {
          y: "0%",
          duration: 1,
          ease: "power4.inOut",
          stagger: (characterIndex) => characterIndex * gsap.utils.random(1, 5, 1) * 0.005
        },
        lineStart
      );
    });
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    reveal();
    return;
  }

  // Keep layout visible for LCP measurement while hiding pre-split paint synchronously.
  if (node.style) node.style.opacity = "0";
  node.removeAttribute("hidden");

  Promise.all([document.fonts.ready, loadGsap()])
    .then(([, { gsap, SplitText }]) => {
      if (destroyed) return;

      loadedGsap = gsap;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;

          observer?.disconnect();

          try {
            play(gsap, SplitText);
          } catch {
            restore();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(node);
    })
    .catch(restore);

  return {
    destroy() {
      destroyed = true;
      observer?.disconnect();
      timeline?.kill();
      removeJumpListeners?.();
      restore();
    }
  };
}
