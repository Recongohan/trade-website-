"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "./gsap";

// Builds a looping GSAP timeline that plays only while its element is on screen,
// and never runs under prefers-reduced-motion (the resting state is the static frame).
// Visibility uses IntersectionObserver rather than ScrollTrigger: it needs no scroll
// positions measured at mount, so late layout shifts (fonts, iOS toolbars) can't strand a loop.
export function useLoop<T extends Element>(build: (tl: gsap.core.Timeline, q: (s: string) => Element[]) => void, deps: unknown[] = []) {
  const ref = useRef<T>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reducedMotion()) return;
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ paused: true });
      build(tl, q);
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.play() : tl.pause()), { rootMargin: "100px 0px" });
      io.observe(el);
      return () => {
        io.disconnect();
        tl.kill();
      };
    },
    { scope: ref, dependencies: deps },
  );
  return ref;
}
