import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Registers the plugin once and returns a ref to scope animations on this element. */
export function useGsapScope() {
  const scope = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context(() => {}, scope.current);
    return () => ctx.revert();
  }, []);

  return scope;
}

export { gsap, ScrollTrigger };
