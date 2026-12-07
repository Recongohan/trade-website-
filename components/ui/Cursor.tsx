"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Small gold ring that grows over interactive items. Off on touch and reduced motion.
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    
    const x = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      el.style.display = "block";
      x(e.clientX);
      y(e.clientY);
      const t = e.target as Element | null;
      el.classList.toggle("is-hover", !!t?.closest("a,button,[role=tab],input,textarea,select,label,canvas,[data-cursor]"));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="cursor-ring" style={{ display: "none" }} aria-hidden />;
}
