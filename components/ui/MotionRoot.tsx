"use client";
import { useEffect } from "react";
import { gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { startLenis } from "@/lib/lenis";

// Page-wide motion: smooth scroll, the section entrances (fade up 24px, stagger 0.06s, power3.out, 0.8s) and the opening wipe.
export default function MotionRoot() {
  useEffect(() => {
    startLenis();
    const root = document.documentElement;
    if (reducedMotion()) {
      document.getElementById("wipe")?.remove();
      return;
    }
    root.classList.add("js-ready");

    const groups = gsap.utils.toArray<HTMLElement>("[data-reveal-group]");
    const triggers = groups.map((g) =>
      ScrollTrigger.create({
        trigger: g,
        start: "top 85%",
        once: true,
        onEnter: () =>
          gsap.to(g.querySelectorAll("[data-reveal]"), { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: "power3.out" }),
      }),
    );

    const wipe = document.getElementById("wipe");
    if (wipe) {
      gsap.timeline({ onComplete: () => wipe.remove() })
        .from("#wipe-mark", { scale: 0.6, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(wipe, { yPercent: -100, duration: 0.8, ease: "power3.inOut", delay: 0.15 });
    }
    // Safety net: anything still hidden after 4s is shown.
    const t = setTimeout(() => gsap.set("[data-reveal]", { opacity: 1, y: 0 }), 4000);
    return () => {
      clearTimeout(t);
      triggers.forEach((s) => s.kill());
    };
  }, []);
  return null;
}
