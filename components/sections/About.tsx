"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { SplitText } from "gsap/SplitText";
import { useMotionOK } from "@/lib/useMobile";

type Props = { india: { path: string; goa: [number, number]; width: number; height: number } };

export default function About({ india }: Props) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.registerPlugin(SplitText);
      const split = SplitText.create(".about-head", { type: "words" });
      gsap.from(split.words, {
        opacity: 0.12,
        y: 12,
        stagger: 0.06,
        ease: "power3.out",
        duration: 0.8,
        scrollTrigger: { trigger: ".about-head", start: "top 80%" },
      });
      gsap.from(".india-route", { strokeDashoffset: 400, duration: 2, ease: "power2.out", stagger: 0.2, scrollTrigger: { trigger: root.current, start: "top 60%" } });
      return () => split.revert();
    },
    { scope: root },
  );
  const moving = useMotionOK();
  const [gx, gy] = india.goa;
  return (
    <section ref={root} id="about" className="section bg-white">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div data-reveal-group>
          <div className="gold-bar mb-8" />
          <h2 className="about-head text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold text-navy-900">A Goa trading house for Indian goods.</h2>
          <p className="mt-8 max-w-xl text-lg" data-reveal>
            R Group Global Trade is the import, export, sourcing and distribution division of R GROUP OF COMPANIES. We work from Goa, between the
            Mormugao port and the makers across India, and we handle the parts of a trade that slow buyers down: finding the right supplier,
            checking the goods and getting the papers right.
          </p>
          <p className="mt-5 max-w-xl text-lg" data-reveal>
            Our own divisions make and source fragrances, garments, gypsum products and interior fittings, so we know these goods from the
            factory floor to the container.
          </p>
        </div>
        <figure className="relative mx-auto w-full max-w-lg rounded-3xl bg-navy-900 p-6 text-white" data-reveal-group>
          {/* Slot for the real video or photo (spec §4). Replace this drawn map once it exists. */}
          <svg viewBox={`0 0 ${india.width} ${india.height}`} className="w-full" role="img" aria-label="Map of India with Goa marked on the west coast">
            <path d={india.path} fill="#13295E" stroke="#2A4A8F" strokeWidth="1" />
            {[
              [-260, -40],
              [-240, 90],
              [-200, 240],
            ].map(([dx, dy], i) => (
              <path key={i} className="india-route" d={`M${gx},${gy} q${dx / 2},${dy / 2 - 60} ${dx},${dy}`} fill="none" stroke="#C9A54C" strokeWidth="2" strokeDasharray="400" strokeDashoffset="0" />
            ))}
            {moving &&
              [
                [-260, -40],
                [-240, 90],
                [-200, 240],
              ].map(([dx, dy], i) => (
                <g key={i} aria-hidden>
                  <g>
                    <path d="M-12 0 h24 l-4 6 h-16z" fill="#E8CF8A" />
                    <rect x="-8" y="-7" width="7" height="7" fill="#C9A54C" />
                    <rect x="0" y="-7" width="7" height="7" fill="#F4F6FB" />
                    <animateMotion dur={`${6 + i}s`} begin={`${2 + i * 1.3}s`} repeatCount="indefinite" path={`M${gx},${gy} q${dx / 2},${dy / 2 - 60} ${dx},${dy}`} />
                  </g>
                </g>
              ))}
            <circle cx={gx} cy={gy} r="14" fill="#C9A54C" opacity=".25">
              {moving && <animate attributeName="r" values="10;22;10" dur="2.4s" repeatCount="indefinite" />}
            </circle>
            <circle cx={gx} cy={gy} r="6" fill="#E8CF8A" />
            <text x={gx + 16} y={gy + 5} fill="#fff" fontSize="20" fontWeight="600">Goa</text>
          </svg>
          <figcaption className="mt-3 text-[15px] text-white/75">Goa sits on India&apos;s west coast, with direct sea lanes to the Gulf and South-East Asia.</figcaption>
        </figure>
      </div>
    </section>
  );
}
