"use client";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";

type Props = { href: string; children: ReactNode; className?: string; external?: boolean; label?: string };

// Pulls toward the cursor and fills with a gold ripple from the point of entry (spec §6).
export default function MagneticButton({ href, children, className = "", external, label }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.4);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const ripple = (e: MouseEvent, show: boolean) => {
    const el = ref.current;
    const f = fill.current;
    if (!el || !f) return;
    const r = el.getBoundingClientRect();
    gsap.set(f, { left: e.clientX - r.left, top: e.clientY - r.top, xPercent: -50, yPercent: -50 });
    gsap.to(f, { scale: show ? 1 : 0, duration: 0.5, ease: "power3.out" });
  };

  return (
    <a
      ref={ref}
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseEnter={(e) => ripple(e, true)}
      onMouseLeave={(e) => ripple(e, false)}
      className={`group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:text-navy-900 ${className}`}
    >
      <span
        ref={fill}
        aria-hidden
        className="pointer-events-none absolute h-[300px] w-[300px] scale-0 rounded-full bg-gold"
      />
      <span className="relative flex items-center gap-3">{children}</span>
    </a>
  );
}
