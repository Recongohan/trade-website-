"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { divisions } from "@/lib/site";
import { gsap } from "@/lib/gsap";
import { useMobile } from "@/lib/useMobile";
import { DIVISION_ART } from "@/components/two/DivisionArt";

const DivisionCanvas = dynamic(() => import("@/components/three/DivisionCanvas"), { ssr: false });
const DivisionView = dynamic(() => import("@/components/three/DivisionCanvas").then((m) => m.DivisionView), { ssr: false });

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
    gsap.set(el, { transformPerspective: 900 });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 12);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
    };
    const leave = () => (rx(0), ry(0));
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div ref={ref} className="h-full will-change-transform">
      {children}
    </div>
  );
}

export default function Divisions() {
  const section = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);
  const [calm, setCalm] = useState(false);
  const mobile = useMobile();
  const flat = mobile !== false || calm;
  useEffect(() => {
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { rootMargin: "300px" });
    if (section.current) io.observe(section.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} id="divisions" className="section relative bg-mist">
      <div className="wrap" data-reveal-group>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold text-navy-900" data-reveal>
            Four divisions, one export desk.
          </h2>
          <p className="max-w-lg text-lg lg:justify-self-end" data-reveal>
            Each division knows its goods. The trade desk brings them together, so one buyer can source perfume, shirts and site materials in one
            order.
          </p>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {divisions.map((d) => (
            <div key={d.id} data-reveal>
              <TiltCard>
                <article className="flex h-full flex-col rounded-3xl bg-navy-900 p-7 text-white transition-colors hover:bg-navy-700">
                  <div className="relative -mx-2 aspect-square" aria-hidden>
                    {flat ? (() => {
                      const Art = DIVISION_ART[d.model];
                      return <Art />;
                    })() : show && <DivisionView model={d.model} />}
                  </div>
                  <h3 className="mt-4 text-2xl font-bold">{d.name}</h3>
                  <p className="mt-3 text-white/80">{d.body}</p>
                  <a href="#catalogue" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-gold-light hover:text-white">
                    See products <span aria-hidden>→</span>
                  </a>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink/70">Models are illustrative.</p>
      </div>
      {show && !flat && <DivisionCanvas eventSource={section} />}
    </section>
  );
}
