import "@testing-library/jest-dom/vitest";
import React from "react";
import { afterAll, vi } from "vitest";

const rafFallback = (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16) as unknown as number;
if (typeof globalThis.requestAnimationFrame === "undefined") {
  globalThis.requestAnimationFrame = rafFallback;
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
}
afterAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 120));
});

vi.mock("next/image", () => ({
  default: ({ src, alt, fill: _fill, priority: _priority, sizes: _sizes, ...props }: {
    src: string | { src: string };
    alt: string;
    fill?: boolean;
    priority?: boolean;
    sizes?: string;
    [key: string]: unknown;
  }) => React.createElement("img", {
    ...props,
    src: typeof src === "string" ? src : src.src,
    alt,
  }),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: {
    href: string | { pathname?: string };
    children: React.ReactNode;
    [key: string]: unknown;
  }) => React.createElement("a", {
    ...props,
    href: typeof href === "string" ? href : href.pathname,
  }, children),
}));

vi.mock("framer-motion", async () => {
  const ReactModule = await vi.importActual<typeof import("react")>("react");
  const motionValue = () => ({ get: () => 0, set: vi.fn() });
  const component = (tag: string) => ReactModule.forwardRef<HTMLElement, Record<string, unknown>>(
    ({ children, initial: _initial, animate: _animate, transition: _transition, variants: _variants, whileHover: _whileHover, whileTap: _whileTap, ...props }, ref) =>
      ReactModule.createElement(tag, { ...props, ref }, children as React.ReactNode),
  );
  const motion = new Proxy({}, {
    get: (_target, tag: string) => component(tag),
  });
  return {
    motion,
    m: motion,
    LazyMotion: ({ children }: { children: React.ReactNode }) => children,
    MotionConfig: ({ children }: { children: React.ReactNode }) => children,
    domAnimation: {},
    useReducedMotion: () => false,
    useScroll: () => ({ scrollYProgress: motionValue() }),
    useSpring: () => motionValue(),
    useTransform: () => motionValue(),
    useMotionValue: motionValue,
  };
});

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class IntersectionObserverMock {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds = [0];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}

Object.defineProperty(window, "ResizeObserver", { writable: true, value: ResizeObserverMock });
Object.defineProperty(window, "IntersectionObserver", { writable: true, value: IntersectionObserverMock });
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

Object.defineProperty(window, "scrollTo", { writable: true, value: vi.fn() });
