"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Inertial page scrolling (wheel and trackpad). Touch keeps the phone's native scroll,
 * and nothing is smoothed for people who ask their OS for reduced motion.
 * Inner scroll areas (menus, dialogs, dropdowns) keep native scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      anchors: { offset: -80 },
      prevent: (node) =>
        node.closest("[data-lenis-prevent], [role='dialog'], [role='listbox'], [data-slot='select-content']") !== null,
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
