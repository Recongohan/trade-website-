"use client";
import { useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";

// Visible only with ?debug in the URL: reports what this device tells the page about motion.
export default function Debug() {
  const [info, setInfo] = useState<string | null>(null);
  useEffect(() => {
    if (!location.search.includes("debug")) return;
    let raf = 0;
    let ticks = 0;
    const count = () => (raf++, requestAnimationFrame(count));
    requestAnimationFrame(count);
    const onTick = () => {
      ticks++;
    };
    gsap.ticker.add(onTick);
    const t0 = performance.now();
    const id = setInterval(() => {
      const s = (performance.now() - t0) / 1000;
      const mm = (q: string) => (matchMedia(q).matches ? "YES" : "no");
      setInfo(
        [
          `reduce motion: ${mm("(prefers-reduced-motion: reduce)")}`,
          `rAF fps: ${(raf / s).toFixed(0)}`,
          `gsap fps: ${(ticks / s).toFixed(0)}`,
          `coarse pointer: ${mm("(pointer: coarse)")}`,
          `width: ${innerWidth}`,
          navigator.userAgent,
        ].join("\n"),
      );
    }, 500);
    return () => (clearInterval(id), gsap.ticker.remove(onTick));
  }, []);
  if (!info) return null;
  return <pre className="fixed inset-x-2 top-20 z-[80] whitespace-pre-wrap rounded-xl bg-black/85 p-3 text-[12px] leading-snug text-lime-300">{info}</pre>;
}
