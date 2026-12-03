import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const splitTextCreate = vi.fn((node: HTMLElement) => {
    const hasEmptyTextNode = Array.from(node.childNodes).some(
      (child) => child.nodeType === 3 && child.textContent === ""
    );

    if (hasEmptyTextNode) {
      throw new TypeError("Cannot read properties of undefined (reading 'charAt')");
    }

    return {
      chars: [],
      isSplit: true,
      lines: [],
      revert: vi.fn(),
      words: []
    };
  });

  return {
    registerPlugin: vi.fn(),
    set: vi.fn(),
    splitTextCreate,
    timeline: vi.fn(() => ({
      fromTo: vi.fn(),
      kill: vi.fn(),
      to: vi.fn()
    }))
  };
});

vi.mock("gsap", () => ({
  gsap: {
    registerPlugin: mocks.registerPlugin,
    set: mocks.set,
    timeline: mocks.timeline,
    utils: { random: vi.fn(() => 1) }
  }
}));

vi.mock("gsap/SplitText", () => ({
  SplitText: { create: mocks.splitTextCreate }
}));

import { useSplitText } from "./action.splitText";

type TestNode = {
  attributes: Record<string, string>;
  childNodes: Array<{ nodeType: number; textContent: string }>;
  getBoundingClientRect: () => { height: number };
  hidden: boolean;
  normalize: () => void;
  removeAttribute: (name: string) => void;
  setAttribute: (name: string, value: string) => void;
  style: {
    height: string;
    opacity: string;
    removeProperty: (name: string) => void;
  };
};

class TestIntersectionObserver {
  static current: TestIntersectionObserver | undefined;

  private readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    TestIntersectionObserver.current = this;
  }

  disconnect() {}

  observe() {}

  trigger() {
    this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }
}

function createNode(textNodes: string[] = ["Frontier AI."]): TestNode {
  const attributes: Record<string, string> = {};
  const style = {
    height: "",
    opacity: "",
    removeProperty(name: string) {
      if (name === "height") this.height = "";
      if (name === "opacity") this.opacity = "";
    }
  };

  return {
    attributes,
    childNodes: textNodes.map((textContent) => ({ nodeType: 3, textContent })),
    getBoundingClientRect: () => ({ height: 120 }),
    hidden: false,
    normalize() {
      this.childNodes = this.childNodes.filter((child) => child.nodeType !== 3 || child.textContent !== "");
    },
    removeAttribute(name) {
      if (name === "hidden") this.hidden = false;
      delete attributes[name];
    },
    setAttribute(name, value) {
      attributes[name] = value;
    },
    style
  };
}

const flushMicrotasks = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("useSplitText", () => {
  beforeEach(() => {
    mocks.registerPlugin.mockClear();
    mocks.splitTextCreate.mockClear();
    mocks.set.mockClear();
    mocks.timeline.mockClear();
    TestIntersectionObserver.current = undefined;

    vi.stubGlobal("document", {
      fonts: { ready: Promise.resolve() }
    });
    vi.stubGlobal("IntersectionObserver", TestIntersectionObserver);
    vi.stubGlobal("window", {
      matchMedia: () => ({ matches: false })
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("marks heading ready immediately without loading GSAP when reduced motion is preferred", () => {
    vi.stubGlobal("window", {
      matchMedia: (query: string) => ({ matches: query.includes("prefers-reduced-motion") })
    });
    const node = createNode();

    const action = useSplitText(node as unknown as HTMLElement);

    expect(action).toBeUndefined();
    expect(node.attributes["data-split-text-ready"]).toBe("");
    expect(node.style.opacity).toBe("");
    expect(mocks.registerPlugin).not.toHaveBeenCalled();
    expect(mocks.splitTextCreate).not.toHaveBeenCalled();
  });

  it("hides opacity synchronously, lazy-loads GSAP, and normalizes empty text nodes before splitting", async () => {
    const node = createNode(["Work hard.", ""]);

    useSplitText(node as unknown as HTMLElement);
    expect(node.style.opacity).toBe("0");
    expect(mocks.timeline).not.toHaveBeenCalled();

    await flushMicrotasks();

    expect(mocks.registerPlugin).toHaveBeenCalledOnce();
    expect(() => TestIntersectionObserver.current?.trigger()).not.toThrow();
    expect(mocks.splitTextCreate).toHaveBeenCalledOnce();
    expect(mocks.timeline).toHaveBeenCalledOnce();
  });

  it("restores opacity and prevents splitting when destroyed before GSAP finishes loading", async () => {
    let resolveFonts!: () => void;
    vi.stubGlobal("document", {
      fonts: {
        ready: new Promise<void>((resolve) => {
          resolveFonts = resolve;
        })
      }
    });
    const node = createNode();

    const action = useSplitText(node as unknown as HTMLElement);
    expect(node.style.opacity).toBe("0");

    action?.destroy();
    expect(node.style.opacity).toBe("");
    expect(node.attributes["data-split-text-ready"]).toBe("");

    resolveFonts();
    await flushMicrotasks();

    expect(TestIntersectionObserver.current).toBeUndefined();
    expect(mocks.splitTextCreate).not.toHaveBeenCalled();
  });
});
