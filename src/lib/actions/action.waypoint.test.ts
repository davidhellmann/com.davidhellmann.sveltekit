import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useWaypoint } from "./action.waypoint";

type TargetStub = {
  attributes: Record<string, string>;
  classList: { contains: (name: string) => boolean };
  querySelectorAll: (selector: string) => unknown[];
  closest: (selector: string) => unknown;
  hasAttribute: (name: string) => boolean;
  removeAttribute: (name: string) => void;
  setAttribute: (name: string, value: string) => void;
};

function createTarget(holder: unknown, classes: string[] = [], images: unknown[] = []): TargetStub {
  const attributes: Record<string, string> = {};
  return {
    attributes,
    classList: { contains: (name: string) => classes.includes(name) },
    querySelectorAll: (selector: string) => (selector === "img" ? images : []),
    closest: (selector: string) => (selector === "[data-waypoint]" ? holder : null),
    hasAttribute: (name: string) => name in attributes,
    removeAttribute: (name: string) => {
      delete attributes[name];
    },
    setAttribute: (name: string, value: string) => {
      attributes[name] = value;
    }
  };
}

describe("useWaypoint", () => {
  let intersectionInstances: Array<{
    callback: IntersectionObserverCallback;
    disconnect: ReturnType<typeof vi.fn>;
    observe: ReturnType<typeof vi.fn>;
    unobserve: ReturnType<typeof vi.fn>;
  }>;
  let mutationInstances: Array<{
    disconnect: ReturnType<typeof vi.fn>;
    observe: ReturnType<typeof vi.fn>;
  }>;
  let rafQueue: FrameRequestCallback[];
  let cancelRafMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    intersectionInstances = [];
    mutationInstances = [];
    rafQueue = [];
    cancelRafMock = vi.fn();

    class MockIntersectionObserver {
      callback: IntersectionObserverCallback;
      disconnect = vi.fn();
      observe = vi.fn();
      unobserve = vi.fn();

      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
        intersectionInstances.push(this);
      }
    }

    class MockMutationObserver {
      disconnect = vi.fn();
      observe = vi.fn();

      constructor() {
        mutationInstances.push(this);
      }
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    vi.stubGlobal("MutationObserver", MockMutationObserver);
    vi.stubGlobal("document", {});
    vi.stubGlobal("window", {
      matchMedia: () => ({ matches: false })
    });
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return rafQueue.length;
    });
    vi.stubGlobal("cancelAnimationFrame", cancelRafMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("skips creating observers when prefers-reduced-motion is reduce", () => {
    vi.stubGlobal("window", {
      matchMedia: (query: string) => ({ matches: query.includes("prefers-reduced-motion") })
    });
    const node = {
      hasAttribute: () => false,
      querySelectorAll: () => [],
      removeAttribute: vi.fn(),
      setAttribute: vi.fn()
    } as unknown as HTMLElement;

    const action = useWaypoint(node);

    expect(action).toBeUndefined();
    expect(intersectionInstances).toHaveLength(0);
    expect(mutationInstances).toHaveLength(0);
  });

  it("animates targets immediately when delay is 0 and disconnects observers once triggered", async () => {
    const holderAttrs: Record<string, string> = {};
    const node: Record<string, unknown> = {
      hasAttribute: () => false,
      removeAttribute: (name: string) => {
        delete holderAttrs[name];
      },
      setAttribute: (name: string, value: string) => {
        holderAttrs[name] = value;
      }
    };
    const target = createTarget(node);
    node.querySelectorAll = () => [target];

    useWaypoint(node as unknown as HTMLElement, { delay: 0, staggeringDelay: 0 });
    await Promise.resolve();
    rafQueue.forEach((cb) => cb(0));

    expect(intersectionInstances).toHaveLength(1);
    const io = intersectionInstances[0];
    const mo = mutationInstances[0];

    io.callback(
      [{ isIntersecting: true, target: node as unknown as Element } as IntersectionObserverEntry],
      io as unknown as IntersectionObserver
    );

    expect(target.attributes["data-waypoint-animated"]).toBe("true");
    expect(holderAttrs["data-waypoint-in-viewport"]).toBe("true");
    expect(io.unobserve).toHaveBeenCalledWith(node);
    expect(mo.disconnect).toHaveBeenCalledOnce();
  });

  it("staggers targets by delay + staggeringDelay * index and cancels timers on destroy", async () => {
    const node: Record<string, unknown> = {
      hasAttribute: () => false,
      removeAttribute: vi.fn(),
      setAttribute: vi.fn()
    };
    const targetA = createTarget(node);
    const targetB = createTarget(node);
    node.querySelectorAll = () => [targetA, targetB];

    const action = useWaypoint(node as unknown as HTMLElement, { delay: 100, staggeringDelay: 50 });
    await Promise.resolve();
    rafQueue.forEach((cb) => cb(0));

    const io = intersectionInstances[0];
    io.callback(
      [{ isIntersecting: true, target: node as unknown as Element } as IntersectionObserverEntry],
      io as unknown as IntersectionObserver
    );

    vi.advanceTimersByTime(100);
    expect(targetA.attributes["data-waypoint-animated"]).toBe("true");
    expect(targetB.attributes["data-waypoint-animated"]).toBeUndefined();

    action?.destroy();
    vi.advanceTimersByTime(200);
    expect(targetB.attributes["data-waypoint-animated"]).toBeUndefined();
    expect(io.disconnect).toHaveBeenCalledOnce();
  });
  it("marks an ink draw ready only after its images are decoded", async () => {
    const node: Record<string, unknown> = {
      hasAttribute: () => false,
      removeAttribute: vi.fn(),
      setAttribute: vi.fn()
    };
    let finishDecode: () => void = () => {};
    const image = { decode: () => new Promise<void>((resolve) => (finishDecode = resolve)) };
    const target = createTarget(node, ["is-inkDraw"], [image]);
    node.querySelectorAll = () => [target];

    useWaypoint(node as unknown as HTMLElement, { delay: 0, staggeringDelay: 0 });
    await Promise.resolve();
    rafQueue.forEach((cb) => cb(0));

    const io = intersectionInstances[0];
    io.callback(
      [{ isIntersecting: true, target: node as unknown as Element } as IntersectionObserverEntry],
      io as unknown as IntersectionObserver
    );

    expect(target.attributes["data-waypoint-animated"]).toBe("true");
    await vi.advanceTimersByTimeAsync(0);
    expect(target.attributes["data-ink-ready"]).toBeUndefined();

    finishDecode();
    await vi.advanceTimersByTimeAsync(0);
    expect(target.attributes["data-ink-ready"]).toBe("");
  });
});
