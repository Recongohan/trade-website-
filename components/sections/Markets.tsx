"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { MarketMap } from "@/lib/geo";
import { useMotionOK } from "@/lib/useMobile";

// Accurate flat map (Mercator, Natural Earth data). Labelled "target markets": no offices are implied.
export default function Markets({ map }: { map: MarketMap }) {
  const root = useRef<HTMLElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const moving = useMotionOK();
  const cur = map.targets.find((t) => t.id === hover) ?? null;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const arcs = gsap.utils.toArray<SVGPathElement>(".arc");
        arcs.forEach((a) => {
          const l = a.getTotalLength();
          gsap.set(a, { strokeDasharray: l, strokeDashoffset: l });
        });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".mapbox", start: "top 70%" } });
        tl.from(".goa-pin", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" })
          .to(arcs, { strokeDashoffset: 0, duration: 1.4, stagger: 0.12, ease: "power2.inOut" }, "<0.2")
          .from(".dest", { scale: 0, transformOrigin: "50% 50%", stagger: 0.12, duration: 0.4, ease: "back.out(3)" }, "<0.9");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="markets" className="section bg-navy-900 text-white">
      <div className="wrap" data-reveal-group>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold" data-reveal>
            Target markets, a short sail from Goa.
          </h2>
          <p className="max-w-lg text-lg text-white/85 lg:justify-self-end" data-reveal>
            The Gulf, the Indian Ocean islands and South-East Asia are where we are building trade first. Hover or tap a market to see the
            categories we plan to supply there.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
          <div className="mapbox relative -mx-5 sm:mx-0">
            <svg viewBox={`0 0 ${map.width} ${map.height}`} className="w-full" role="img" aria-label="Map of target markets from Goa to the Gulf, Indian Ocean and South-East Asia">
              <path d={map.land} fill="#13295E" stroke="#0B1B3F" strokeWidth="0.6" />
              <path d={map.india} fill="#1C3775" />
              {map.targets.map((t) =>
                t.path ? <path key={t.id} d={t.path} fill={hover === t.id ? "#C9A54C" : "#2A4A8F"} style={{ transition: "fill .3s" }} /> : null,
              )}
              {map.targets.map((t) => (
                <path key={t.id} className="arc" d={t.arc} fill="none" stroke={hover && hover !== t.id ? "#8a7640" : "#E8CF8A"} strokeWidth={hover === t.id ? 3 : 1.8} />
              ))}
              {moving &&
                map.targets.map((t, i) => (
                  <g key={t.id} aria-hidden>
                    <rect x="-7" y="-4" width="14" height="8" rx="1.5" fill="#E8CF8A" stroke="#0B1B3F" strokeWidth="1.2">
                      <animateMotion dur={`${5 + (i % 3)}s`} begin={`${2.5 + i * 0.6}s`} repeatCount="indefinite" rotate="auto" path={t.arc} />
                    </rect>
                  </g>
                ))}
              {map.targets.map((t) => (
                <g
                  key={t.id}
                  className="dest cursor-pointer"
                  tabIndex={0}
                  role="button"
                  aria-label={`${t.name}: ${t.categories.join(", ")}`}
                  onMouseEnter={() => setHover(t.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(t.id)}
                  onBlur={() => setHover(null)}
                  onClick={() => setHover(hover === t.id ? null : t.id)}
                >
                  <circle cx={t.at[0]} cy={t.at[1]} r="30" fill="transparent" />
                  <circle cx={t.at[0]} cy={t.at[1]} r="7" className="max-sm:[r:12px]" fill="#C9A54C" stroke="#0B1B3F" strokeWidth="2" />
                  <text x={t.at[0] + (t.at[0] > 850 ? -12 : 12)} y={t.at[1] - 10} textAnchor={t.at[0] > 850 ? "end" : "start"} fill="#fff" fontSize="17" fontWeight="600" className="max-sm:text-[36px]">
                    {t.name}
                  </text>
                </g>
              ))}
              <g className="goa-pin">
                <circle cx={map.goa[0]} cy={map.goa[1]} r="16" fill="#C9A54C" opacity=".3">
                  <animate attributeName="r" values="10;22;10" dur="2.4s" repeatCount="indefinite" />
                </circle>
                <circle cx={map.goa[0]} cy={map.goa[1]} r="8" fill="#E8CF8A" />
                <text x={map.goa[0] - 14} y={map.goa[1] + 6} textAnchor="end" fill="#E8CF8A" fontSize="19" fontWeight="700" className="max-sm:text-[38px]">
                  Goa
                </text>
              </g>
            </svg>
          </div>
          <div className="self-center rounded-3xl bg-navy-700 p-7" aria-live="polite">
            {cur ? (
              <>
                <h3 className="text-2xl font-bold">{cur.name}</h3>
                <p className="mt-2 text-white/80">Categories we plan to supply:</p>
                <ul className="mt-4 space-y-2">
                  {cur.categories.map((c) => (
                    <li key={c} className="flex items-center gap-3 text-lg">
                      <span className="h-2 w-2 rotate-45 bg-gold" /> {c}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-bold">Eight target markets</h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-white/85">
                  {map.targets.map((t) => (
                    <li key={t.id}>
                      <button className="min-h-11 text-left hover:text-gold-light" onClick={() => setHover(t.id)}>
                        {t.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
