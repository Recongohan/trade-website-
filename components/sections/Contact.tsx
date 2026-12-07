"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { messageSchema, type MessageInput } from "@/lib/schema";
import { submitEnquiry } from "@/lib/submit";
import { site, whatsappLink } from "@/lib/site";
import FloatingInput from "@/components/ui/FloatingInput";
import MagneticButton from "@/components/ui/MagneticButton";
import { WhatsAppIcon } from "./Hero";
import { useMobile } from "@/lib/useMobile";
import ContainerFill2D from "@/components/two/ContainerFill2D";

const FormContainer = dynamic(() => import("@/components/three/FormContainer"), { ssr: false });

type World = { width: number; height: number; dots: [number, number][]; goa: [number, number] };

function GoaClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const parts = now
    ? Object.fromEntries(
        new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
          .formatToParts(now)
          .map((p) => [p.type, p.value]),
      )
    : { hour: "--", minute: "--", second: "00" };
  const h = Number(parts.hour) || 0;
  const m = Number(parts.minute) || 0;
  const s = Number(parts.second) || 0;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 60 60" className="h-14 w-14 shrink-0" aria-hidden>
        <circle cx="30" cy="30" r="28" fill="#13295E" stroke="#C9A54C" strokeWidth="2" />
        <line x1="30" y1="30" x2="30" y2="16" stroke="#fff" strokeWidth="3" strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m / 2} 30 30)`} />
        <line x1="30" y1="30" x2="30" y2="9" stroke="#fff" strokeWidth="2" strokeLinecap="round" transform={`rotate(${m * 6} 30 30)`} />
        <line x1="30" y1="34" x2="30" y2="7" stroke="#E8CF8A" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${s * 6} 30 30)`} style={{ transition: s === 0 ? "none" : "transform .25s cubic-bezier(.4,2.2,.5,1)" }} />
        <circle cx="30" cy="30" r="2.5" fill="#E8CF8A" />
      </svg>
      <p className="text-[15px] text-white/85">
        {site.city} · <time className="font-semibold text-white tabular-nums">{parts.hour}:{parts.minute} IST</time> · We reply within 24h
      </p>
    </div>
  );
}

export default function Contact({ world }: { world: World }) {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const plane = useRef<SVGSVGElement>(null);
  const progress = useRef(0);
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, watch, reset, formState } = useForm<MessageInput>({ resolver: zodResolver(messageSchema), mode: "onBlur" });
  const e = formState.errors;
  const mobile = useMobile();
  const v = watch();
  progress.current = [v.name, v.email, v.message, v.privacy].filter(Boolean).length / 4;

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(".goa-drop", { y: -120, opacity: 0, duration: 1, ease: "bounce.out", scrollTrigger: { trigger: root.current, start: "top 65%" } });
    },
    { scope: root },
  );

  const fly = () =>
    new Promise<void>((done) => {
      if (reducedMotion() || !card.current || !plane.current) return done();
      gsap.registerPlugin(MotionPathPlugin);
      const r = card.current.getBoundingClientRect();
      const tl = gsap.timeline({ onComplete: done });
      tl.to(card.current, { rotationX: 70, scaleY: 0.2, scaleX: 0.5, opacity: 0, duration: 0.55, ease: "power3.in", transformPerspective: 800 })
        .set(plane.current, { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1 })
        .to(plane.current, {
          duration: 1.6,
          ease: "power2.in",
          motionPath: { path: [{ x: 0, y: 0 }, { x: r.width * 0.4, y: -r.height * 0.6 }, { x: window.innerWidth, y: -r.height * 1.2 }], curviness: 1.4, autoRotate: true },
        })
        .set(plane.current, { opacity: 0 })
        .to(card.current, { rotationX: 0, scaleY: 1, scaleX: 1, opacity: 1, duration: 0.6, ease: "power3.out" });
    });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    const r = await submitEnquiry("message", values);
    if (!r.ok) return setError(r.error);
    await fly();
    reset();
    setSent(true);
    setToast("Message sent. We'll reply within 24 hours.");
    setTimeout(() => setToast(null), 5000);
  });

  const [gx, gy] = world.goa;
  const dots = world.dots.map(([x, y]) => `M${x} ${y}h0`).join("");

  return (
    <section ref={root} id="contact" className="section relative overflow-hidden bg-navy-900 text-white">
      {/* Background: dotted world map with gold shipping routes drifting out of Goa */}
      <svg viewBox={`0 0 ${world.width} ${world.height}`} preserveAspectRatio="xMidYMid slice" className="contact-bg pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <path d={dots} stroke="#2A4A8F" strokeWidth="2.6" strokeLinecap="round" />
        {[
          [-140, -60, 0],
          [90, 40, 1.5],
          [210, 80, 3],
          [-60, 90, 4.5],
          [150, -70, 6],
        ].map(([dx, dy, d], i) => (
          <path key={i} className="drift-route" style={{ animationDelay: `${d}s` }} d={`M${gx} ${gy} q${dx / 2} ${dy / 2 - 70} ${dx} ${dy}`} fill="none" stroke="#C9A54C" strokeWidth="1.4" />
        ))}
        <g className="goa-drop">
          <path d={`M${gx} ${gy} c-6 -10 -12 -15 -12 -22 a12 12 0 0 1 24 0 c0 7 -6 12 -12 22z`} fill="#C9A54C" />
          <circle cx={gx} cy={gy - 22} r="4.5" fill="#0B1B3F" />
        </g>
      </svg>

      <div className="wrap relative grid gap-14 lg:grid-cols-2 lg:items-center" data-reveal-group>
        <div>
          <div className="gold-bar mb-8" />
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold" data-reveal>
            Talk to the trade desk.
          </h2>
          <p className="mt-6 max-w-md text-lg text-white/85" data-reveal>
            WhatsApp is fastest. Email works for specifications and documents. Call us during Goa working hours.
          </p>
          <div className="mt-8" data-reveal>
            <GoaClock />
          </div>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal>
            <MagneticButton href={whatsappLink()} external>
              <WhatsAppIcon /> WhatsApp
            </MagneticButton>
            <MagneticButton href={`mailto:${site.email}?subject=${encodeURIComponent("Trade enquiry")}`}>
              <span aria-hidden>✉</span> Email
            </MagneticButton>
            <MagneticButton href={site.phoneHref}>
              <span aria-hidden>☎</span> Call
            </MagneticButton>
          </div>
        </div>

        <div className="relative" data-reveal>
          {mobile === false ? (
            <div className="pointer-events-none absolute -right-10 -top-24 z-10 h-44 w-60" aria-hidden>
              <FormContainer progress={progress} />
            </div>
          ) : (
            <div className="mx-auto mb-4 h-28 w-full max-w-xs">
              <ContainerFill2D filled={Math.round(progress.current * 4)} />
            </div>
          )}
          <svg ref={plane} viewBox="0 0 48 48" className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-16 w-16 -translate-x-1/2 -translate-y-1/2 opacity-0" aria-hidden>
            <path d="M4 22 44 6 34 42 24 30Z" fill="#fff" />
            <path d="M24 30 44 6 18 27Z" fill="#E8CF8A" />
            <path d="M18 27 24 30 20 38Z" fill="#C9A54C" />
          </svg>
          <div ref={card} className="relative rounded-3xl bg-white p-7 text-ink md:p-10" style={{ transformOrigin: "50% 50%" }}>
            <h3 className="text-2xl font-bold text-navy-900">{sent ? "Send another message" : "Send a quick message"}</h3>
            <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-7">
              <FloatingInput label="Your name" autoComplete="name" error={e.name?.message} {...register("name")} />
              <FloatingInput label="Email" type="email" autoComplete="email" error={e.email?.message} {...register("email")} />
              <FloatingInput label="Message" multiline error={e.message?.message} {...register("message")} />
              <label className="flex min-h-11 items-start gap-3 text-[15px]">
                <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#13295E]" {...register("privacy")} />
                <span>
                  Use my details only to reply to this message.
                  {e.privacy && (
                    <span className="block text-sm text-[#b3332b]" role="alert">
                      {e.privacy.message}
                    </span>
                  )}
                </span>
              </label>
              {error && (
                <p className="rounded-xl bg-[#fbeceb] px-4 py-3 text-[#8f2a23]" role="alert">
                  {error}
                </p>
              )}
              <div className="flex items-center gap-4">
                <button type="submit" disabled={formState.isSubmitting} className="btn btn-primary disabled:opacity-60">
                  {formState.isSubmitting ? "Sending…" : "Send message"}
                </button>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist" aria-hidden>
                  <span className="block h-full origin-left bg-gold transition-transform duration-500" style={{ transform: `scaleX(${progress.current})` }} />
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-gold px-6 py-3 font-semibold text-navy-900 shadow-xl transition-all duration-500 ${toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        {toast ?? ""}
      </div>
    </section>
  );
}
