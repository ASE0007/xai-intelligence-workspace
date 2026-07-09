"use client";

import { useEffect, useRef } from "react";

/**
 * Tracks scroll progress (0 -> 1) of a section as it moves through the
 * viewport. 0 = section just entering at the top, 1 = section has been
 * fully scrolled past. Returned as a ref (not state) so consumers like
 * useFrame can read it every frame without triggering React re-renders.
 */
export function useHeroScrollProgress(sectionRef) {
  const progressRef = useRef(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    function handleScroll() {
      const rect = node.getBoundingClientRect();
      const scrollable = node.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        progressRef.current = 1;
        return;
      }
      const raw = -rect.top / scrollable;
      progressRef.current = Math.min(1, Math.max(0, raw));
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sectionRef]);

  return progressRef;
}
