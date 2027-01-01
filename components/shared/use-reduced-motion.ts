"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Like framer-motion's useReducedMotion, but hydration-safe: the server
 * (and the client's first hydration pass) always see `false`, and the real
 * OS preference is synced in afterwards. framer-motion's own hook reads
 * matchMedia synchronously on the client's first render, which can disagree
 * with the SSR output and trigger a hydration mismatch whenever the visitor
 * has reduced motion enabled.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
