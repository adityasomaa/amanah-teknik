"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Lenis smooth scroll — DESKTOP ONLY.
// Tablet & mobile keep native scrolling (better touch behavior + no jank),
// per the project requirement. We gate on a pointer/width media query and
// also respect prefers-reduced-motion.
export default function SmoothScroll() {
  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine)"
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lenis: Lenis | null = null;
    let rafId = 0;

    const start = () => {
      if (lenis || reduced.matches || !desktop.matches) return;
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      });
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const stop = () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenis = null;
    };

    const sync = () => {
      if (desktop.matches && !reduced.matches) start();
      else stop();
    };

    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);

    return () => {
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return null;
}
