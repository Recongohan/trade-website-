"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { services } from "@/lib/site";

// Pinned horizontal scroll; a gold route line draws itself as the panels pass (spec §4.6).
export default function Services() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const line = root.current!.querySelector<SVGPathElement>(".route")!;
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        const dist = () => el.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
        });
        tl.to(el, { x: () => -dist(), ease: "none" }, 0).to(line, { strokeDashoffset: 0, ease: "none" }, 0);
        tl.to(".stop", { scale: 1, stagger: 0.25, ease: "back.out(3)", duration: 0.1 }, 0.02);
      });
      // Phones: a gold lane draws down the list as you scroll, a ship rides it, and each stop pops in.
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const list = root.current!.querySelector(".svc-list")!;
        gsap.fromTo(".lane", { scaleY: 0 }, { scaleY: 1, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
        gsap.fromTo(".lane-ship", { top: "0%" }, { top: "100%", ease: "none", scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
        gsap.utils.toArray<HTMLElement>(".svc-item").forEach((li) => {
          gsap.from(li.querySelector(".svc-dot"), { scale: 0, duration: 0.5, ease: "back.out(3)", scrollTrigger: { trigger: li, start: "top 72%" } });
          gsap.from(li.querySelectorAll(".svc-text"), { x: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: li, start: "top 72%" } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="services" className="relative overflow-hidden bg-navy-900 text-white">
      <div ref={track} className="flex flex-col gap-16 py-28 lg:h-[100svh] lg:w-max lg:flex-row lg:items-center lg:gap-0 lg:py-0">
        <div className="wrap shrink-0 lg:w-[46vw] lg:max-w-none lg:pl-[max(48px,calc((100vw-1320px)/2+48px))] lg:pr-16" data-reveal-group>
          <div className="gold-bar mb-8" />
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold" data-reveal>
            From the factory to your port.
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/85" data-reveal>
            Four services, one route. Use all of them, or only the part of the trade you need help with.
          </p>
        </div>
        <div className="relative shrink-0">
          <svg className="pointer-events-none absolute left-0 top-1/2 hidden h-24 w-full -translate-y-1/2 lg:block" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
            <path className="route" d="M0 50 C 120 10, 200 90, 250 50 S 380 10, 500 50 S 630 90, 750 50 S 880 10, 1000 50" fill="none" stroke="#C9A54C" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="svc-list relative ml-[clamp(20px,4vw,48px)] grid gap-12 pl-10 pr-[clamp(20px,4vw,48px)] lg:ml-0 lg:flex lg:w-[200vw] lg:gap-0 lg:px-0">
            <span className="absolute bottom-0 left-[9px] top-0 w-0.5 bg-white/10 lg:hidden" aria-hidden />
            <span className="lane absolute bottom-0 left-[9px] top-0 w-0.5 bg-gold lg:hidden" aria-hidden />
            <span className="lane-ship absolute left-[10px] z-10 -translate-x-1/2 -translate-y-1/2 lg:hidden" aria-hidden>
              <svg viewBox="0 0 24 24" className="h-7 w-7">
                <circle cx="12" cy="12" r="11" fill="#0B1B3F" stroke="#C9A54C" strokeWidth="1.5" />
                <path d="M5 13 h14 l-2.5 4 h-9z" fill="#E8CF8A" />
                <rect x="8" y="9" width="4" height="4" fill="#C9A54C" />
                <rect x="12.5" y="9" width="4" height="4" fill="#F4F6FB" />
              </svg>
            </span>
            {services.map((s, i) => (
              <li key={s.title} className="svc-item relative lg:w-1/4 lg:px-[4vw]">
                <span className="svc-dot absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-gold bg-navy-900 lg:hidden" aria-hidden />
                <span className="stop mb-8 hidden h-5 w-5 scale-0 rounded-full border-4 border-gold bg-navy-900 lg:block" aria-hidden />
                <h3 className="svc-text text-3xl font-bold lg:mt-40">
                  <span className="text-gold-light">{["Find", "Coordinate", "Document", "Deliver"][i]}.</span> {s.title}
                </h3>
                <p className="svc-text mt-4 max-w-sm text-lg text-white/85">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
