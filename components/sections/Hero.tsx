"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { scrollToId } from "@/lib/lenis";
import { modes, whatsappLink, type Mode } from "@/lib/site";
import { useMobile } from "@/lib/useMobile";
import HeroScene2D from "@/components/two/HeroScene2D";

const TradeScene = dynamic(() => import("@/components/three/TradeScene"), { ssr: false, loading: () => <Skeleton /> });

function Skeleton() {
  return <div className="absolute inset-0 animate-pulse bg-navy-800/60" aria-hidden />;
}

const ORDER: Mode[] = ["sea", "air", "road", "rail"];

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const scroll = useRef(0);
  const tilt = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [calm, setCalm] = useState(false);
  const mobile = useMobile();
  const [active, setActive] = useState(true);
  const [selected, setSelected] = useState<Mode | null>(null);

  useEffect(() => {
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Lazy-load the canvas after first paint (spec §3 performance rules).
    const ric = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    ric(() => setReady(true));
  }, []);

  // Pause the render loop when the hero is off-screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll exit progress and mouse parallax.
  useEffect(() => {
    if (calm) return;
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom top",
      onUpdate: (s) => (scroll.current = s.progress),
    });
    const move = (e: PointerEvent) => {
      tilt.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      tilt.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move);
    return () => {
      st.kill();
      window.removeEventListener("pointermove", move);
    };
  }, [calm]);

  const panel = selected ? modes[selected] : null;

  return (
    <section ref={section} id="top" className="relative overflow-hidden bg-navy-900 text-white lg:min-h-[100svh]">
      <div className="wrap pointer-events-none relative z-10 flex items-center pb-6 pt-24 lg:min-h-[100svh] lg:pb-16 lg:pt-24">
        <div className="pointer-events-auto max-w-[min(36rem,40vw)] max-lg:max-w-xl" data-reveal-group>
          <h1 className="text-[clamp(2.5rem,4.6vw,4.4rem)] font-bold" data-reveal>
            Reliable global trade from India to the world.
          </h1>
          <p className="mt-8 max-w-md text-lg text-white/85" data-reveal>
            Sourcing, import and export across fragrances, garments, gypsum and interiors, from Goa.
          </p>
          <div className="mt-9 flex flex-wrap gap-3" data-reveal>
            <a href="#enquiry" onClick={(e) => (e.preventDefault(), scrollToId("enquiry"))} className="btn btn-gold">
              Send an enquiry
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn border border-white/30 text-white hover:bg-white hover:text-navy-900">
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/80" data-reveal>
            {["Verified suppliers", "Export documentation support", "Goa, India"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="text-gold" aria-hidden>✓</span> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={mobile ? "relative pb-20" : "relative h-[62svh] min-h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[62%]"}>
          <div ref={stage} className={mobile ? "relative aspect-[4/3] w-full" : "absolute inset-0"}>
            {mobile === null ? (
              <Skeleton />
            ) : mobile ? (
              // Phones and tablets: 2D SVG scene, no three.js download.
              <HeroScene2D selected={selected} onSelect={(m) => setSelected(selected === m ? null : m)} />
            ) : ready ? (
              // Reduced motion: the same scene rendered once on demand, with nothing moving.
              <TradeScene mobile={false} active={active && !calm} selected={selected} onSelect={setSelected} scroll={scroll} tilt={tilt} />
            ) : (
              <Skeleton />
            )}
          </div>

          {/* Keyboard and screen-reader route to the same four services */}
          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center gap-2 lg:bottom-10 lg:left-auto lg:right-8 lg:justify-end">
            {ORDER.map((m) => (
              <button
                key={m}
                onClick={() => setSelected(selected === m ? null : m)}
                aria-pressed={selected === m}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors ${selected === m ? "bg-gold text-navy-900" : "bg-navy-700/90 text-white hover:bg-navy-600"}`}
              >
                {modes[m].title}
              </button>
            ))}
          </div>
          {!calm && !mobile && (
            <p className="absolute right-4 top-4 z-10 hidden rounded-full bg-navy-800/80 px-3 py-1.5 text-[13px] text-white/80 lg:right-8 lg:top-24 lg:block">
              Drag a carton onto the truck or ship · Illustrative 3D
            </p>
          )}

          {mobile && (
            <div
              aria-hidden
              onClick={() => setSelected(null)}
              className={`fixed inset-0 z-[55] bg-navy-900/60 transition-opacity duration-300 ${panel ? "opacity-100" : "pointer-events-none opacity-0"}`}
            />
          )}
          {/* Service panel: side panel on desktop, bottom sheet on phones */}
          <aside
            aria-live="polite"
            className={
              mobile
                ? `fixed inset-x-0 bottom-0 z-[56] max-h-[80svh] overflow-y-auto rounded-t-3xl bg-white p-7 pb-[max(28px,env(safe-area-inset-bottom))] text-ink transition-transform duration-500 ease-out-3 ${panel ? "visible translate-y-0" : "invisible translate-y-full"}`
                : `absolute right-0 top-0 z-20 h-full w-full max-w-sm bg-white p-8 text-ink transition-transform duration-500 ease-out-3 lg:top-20 lg:h-auto lg:rounded-l-2xl ${panel ? "visible translate-x-0" : "invisible translate-x-full"}`
            }
            aria-hidden={!panel}
          >
            {panel && (
              <>
                <button onClick={() => setSelected(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full hover:bg-mist" aria-label="Close service panel">
                  ✕
                </button>
                {mobile && <div className="mx-auto -mt-2 mb-5 h-1.5 w-10 rounded-full bg-line" aria-hidden />}
                <div className="gold-bar" />
                <h2 className="mt-5 text-3xl font-bold text-navy-900">{panel.title}</h2>
                <p className="mt-1 font-semibold text-navy-700">{panel.route}</p>
                <p className="mt-4">{panel.body}</p>
                <ul className="mt-5 space-y-2">
                  {panel.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-gold">✓</span> {p}
                    </li>
                  ))}
                </ul>
                <a
                  href="#enquiry"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelected(null);
                    scrollToId("enquiry");
                  }}
                  className="btn btn-primary mt-7"
                >
                  Enquire about {panel.title.toLowerCase()}
                </a>
              </>
            )}
          </aside>
      </div>
    </section>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
