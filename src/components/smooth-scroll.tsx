"use client";

import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __gredoLenis?: Lenis;
  }
}

/** Site-wide smooth scroll — Lenis is the current standard for marketing sites. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    window.__gredoLenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      if (window.__gredoLenis === lenis) {
        delete window.__gredoLenis;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
