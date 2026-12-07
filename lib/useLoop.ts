"use client";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, reducedMotion } from "./gsap";

// Builds a looping GSAP timeline that only plays while its element is on screen,
// and never runs under prefers-reduced-motion (the SVG's resting state is the static frame).
export function useLoop<T extends Element>(build: (tl: gsap.core.Timeline, q: (s: string) => Element[]) => void, deps: unknown[] = []) {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      if (!ref.current || reducedMotion()) return;
      const q = gsap.utils.selector(ref.current);
      const tl = gsap.timeline({ paused: true });
      build(tl, q);
      const st = ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
      return () => {
        st.kill();
        tl.kill();
      };
    },
    { scope: ref, dependencies: deps },
  );
  return ref;
}
