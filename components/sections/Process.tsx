"use client";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { steps, whatsappLink } from "@/lib/site";

const R = 200;
const N = steps.length;
const seg = (i: number) => {
  const a0 = (i / N) * Math.PI * 2 - Math.PI / 2;
  const a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2;
  const r0 = 92;
  const p = (r: number, a: number) => `${250 + r * Math.cos(a)},${250 + r * Math.sin(a)}`;
  return `M${p(r0, a0)} L${p(R, a0)} A${R},${R} 0 0 1 ${p(R, a1)} L${p(r0, a1)} A${r0},${r0} 0 0 0 ${p(r0, a0)}Z`;
};

// The "how it works" wheel: it turns with the scroll and the active step lights up gold.
export default function Process() {
  const root = useRef<HTMLElement>(null);
  const wheel = useRef<SVGGElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const half = 180 / N;
        gsap.fromTo(wheel.current, { rotation: -half, svgOrigin: "250 250" }, {
          rotation: -360 + half,
          svgOrigin: "250 250",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=1600",
            pin: true,
            scrub: 0.5,
            onUpdate: (s) => setActive(Math.min(N - 1, Math.floor(s.progress * N))),
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  // Phones: no pinning. While the wheel is on screen it turns itself one step every 2.6s.
  const auto = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px), (pointer: coarse)");
    if (!mq.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    auto.current = true;
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = setInterval(() => setActive((a) => (a + 1) % N), 2600);
    }, { threshold: 0.4 });
    io.observe(root.current);
    return () => (io.disconnect(), clearInterval(id));
  }, []);
  useEffect(() => {
    if (!auto.current || !wheel.current) return;
    gsap.to(wheel.current, { rotation: -(active + 0.5) * (360 / N), svgOrigin: "250 250", duration: 0.9, ease: "back.out(1.4)" });
  }, [active]);

  return (
    <section ref={root} id="process" className="flex items-center bg-white py-24 lg:min-h-[100svh]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <div className="gold-bar mb-8" />
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold text-navy-900">How it works</h2>
          <ol className="mt-10 space-y-2">
            {steps.map((s, i) => (
              <li key={s.title}>
                <button
                  onClick={() => setActive(i)}
                  className={`w-full rounded-2xl px-5 py-4 text-left transition-colors ${active === i ? "bg-navy-900 text-white" : "hover:bg-mist"}`}
                  aria-current={active === i ? "step" : undefined}
                >
                  <span className="font-display text-xl font-semibold">{s.title}</span>
                  <span className={`mt-1 block ${active === i ? "text-white/85" : "text-ink/75"}`}>{s.body}</span>
                </button>
              </li>
            ))}
          </ol>
          <a href={whatsappLink("Hello, I'd like to start an order with R Group Global Trade.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
            Start on WhatsApp
          </a>
        </div>
        <svg viewBox="0 0 500 500" className="mx-auto w-full max-w-[520px]" role="img" aria-label={`Step ${active + 1} of ${N}: ${steps[active].title}`}>
          <circle cx="250" cy="250" r="232" fill="#0B1B3F" />
          <g ref={wheel}>
            {steps.map((s, i) => {
              const a = ((i + 0.5) / N) * Math.PI * 2 - Math.PI / 2;
              const on = i === active;
              return (
                <g key={s.title}>
                  <path d={seg(i)} fill={on ? "#C9A54C" : "#13295E"} stroke="#0B1B3F" strokeWidth="4" style={{ transition: "fill .4s" }} />
                  <text
                    x={250 + 146 * Math.cos(a)}
                    y={250 + 146 * Math.sin(a)}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="15"
                    fontWeight="600"
                    fill={on ? "#0B1B3F" : "#fff"}
                    transform={`rotate(${(a * 180) / Math.PI + 90} ${250 + 146 * Math.cos(a)} ${250 + 146 * Math.sin(a)})`}
                  >
                    {s.title.split(" ").slice(0, 2).join(" ")}
                  </text>
                </g>
              );
            })}
          </g>
          <circle cx="250" cy="250" r="84" fill="#fff" />
          <text x="250" y="240" textAnchor="middle" fontSize="44" fontWeight="700" fill="#0B1B3F" fontFamily="Sora Variable, sans-serif">
            {active + 1}/{N}
          </text>
          <text x="250" y="275" textAnchor="middle" fontSize="15" fill="#13295E">
            {steps[active].title}
          </text>
          <path d="M250 8 l-12 -0 l12 22 l12 -22z" fill="#C9A54C" />
        </svg>
      </div>
    </section>
  );
}
