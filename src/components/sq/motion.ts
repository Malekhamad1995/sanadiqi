"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
export function ensureGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs GSAP code scoped to an element and reverts it on unmount. */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; reduced: boolean }) => void,
  deps: unknown[] = [],
) {
  useEffect(() => {
    if (!scope.current) return;
    ensureGsap();
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => setup({ gsap, ScrollTrigger, reduced }), scope.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Lenis instance shared by the page (set by SmoothScroll). */
type LenisLike = {
  scrollTo: (target: string | number | HTMLElement, opts?: { offset?: number; duration?: number }) => void;
  stop: () => void;
  start: () => void;
};
declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}
