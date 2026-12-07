"use client";
import { gsap } from "@/lib/gsap";
import { useLoop } from "@/lib/useLoop";
import { markets } from "@/lib/site";

// "From the factory floor to the container", told as a loop: a carton travels down the route,
// each stop lights up and ticks, then the ship leaves and the target markets pop in.
// Before the loop starts (or without JS) the finished state is what shows.
const stops = [
  { title: "Indian makers", body: "Factories and mills across India", icon: "factory" },
  { title: "Quality check", body: "Checked against your specification", icon: "check" },
  { title: "Mormugao port, Goa", body: "Packed, papered and loaded", icon: "crane" },
  { title: "At sea", body: "Bound for the Gulf, the Indian Ocean and South-East Asia", icon: "ship" },
] as const;

function Icon({ name }: { name: (typeof stops)[number]["icon"] }) {
  const c = "currentColor";
  if (name === "factory")
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
        <circle className="j-smoke" cx="24" cy="7" r="2.2" fill={c} opacity=".5" />
        <circle className="j-smoke" cx="24" cy="7" r="2.2" fill={c} opacity=".5" />
        <path d="M4 28V15l7 4v-4l7 4v-4l4 2V9h4v19z" fill={c} />
      </svg>
    );
  if (name === "check")
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
        <rect x="7" y="5" width="18" height="23" rx="2" fill="none" stroke={c} strokeWidth="2.4" />
        <path className="j-pen" d="M11.5 17l3.5 3.5 6-7" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
      </svg>
    );
  if (name === "crane")
    return (
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
        <path d="M8 28V6h2v22zM6 6h22v2.5H6z" fill={c} />
        <g className="j-hook">
          <path d="M22 8.5v7" stroke={c} strokeWidth="1.4" />
          <rect x="18.5" y="15.5" width="7" height="5" fill={c} />
        </g>
        <path d="M4 28h24" stroke={c} strokeWidth="2.4" />
      </svg>
    );
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
      <g className="j-boat">
        <path d="M3 18h26l-4 7H7z" fill={c} />
        <rect x="8" y="12" width="5" height="5" fill={c} />
        <rect x="14" y="12" width="5" height="5" fill={c} />
        <rect x="21" y="9" width="4" height="8" fill={c} />
      </g>
      <path className="j-sea" d="M0 28q2-2 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0" fill="none" stroke={c} strokeWidth="1.6" />
    </svg>
  );
}

export default function ExportJourney() {
  const ref = useLoop<HTMLDivElement>((tl, q) => {
    const rows = q(".j-row");
    const dots = q(".j-dot") as HTMLElement[];
    const ys = dots.map((d) => d.offsetTop + d.offsetHeight / 2);
    const span = ys[ys.length - 1] - ys[0];
    const GOLD = "#C9A54C";
    const NAVY = "#13295E";

    // Ambient loops inside the icons.
    tl.fromTo(q(".j-smoke"), { y: 0, scale: 0.6, opacity: 0.6 }, { y: -6, scale: 1.4, opacity: 0, transformOrigin: "50% 50%", duration: 1.6, stagger: 0.8, repeat: -1, ease: "power1.out" }, 0)
      .to(q(".j-hook"), { y: 3, duration: 1.1, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0)
      .to(q(".j-boat"), { y: -1.2, rotation: 3, transformOrigin: "50% 100%", duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0)
      .to(q(".j-sea"), { x: -8, duration: 1.2, repeat: -1, ease: "none" }, 0);

    const s = gsap.timeline({ repeat: -1, repeatDelay: 0.2 });
    s.set(rows, { opacity: 0.4 })
      .set(dots, { backgroundColor: NAVY, color: "#E8CF8A", scale: 1 })
      .set(q(".j-tick"), { scale: 0 })
      .set(q(".j-pen"), { strokeDashoffset: 1 })
      .set(q(".j-fill"), { scaleY: 0, transformOrigin: "50% 0%" })
      .set(q(".j-carton"), { y: ys[0], opacity: 0, scale: 0.4 })
      .set(q(".j-chip"), { opacity: 0, y: 10, scale: 0.8 })
      .set(q(".j-markets"), { opacity: 0 })
      .to(q(".j-carton"), { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(3)" });
    ys.forEach((y, i) => {
      if (i > 0)
        s.to(q(".j-carton"), { y, duration: 0.9, ease: "power2.inOut" }).to(q(".j-fill"), { scaleY: (y - ys[0]) / span, duration: 0.9, ease: "power2.inOut" }, "<");
      s.to(rows[i], { opacity: 1, duration: 0.3 })
        .to(dots[i], { backgroundColor: GOLD, color: "#0B1B3F", duration: 0.25 }, "<")
        .fromTo(dots[i], { scale: 1 }, { scale: 1.18, duration: 0.15, yoyo: true, repeat: 1 }, "<")
        .to(rows[i].querySelector(".j-tick"), { scale: 1, duration: 0.4, ease: "back.out(3)" }, "<0.1");
      if (i === 1) s.to(q(".j-pen"), { strokeDashoffset: 0, duration: 0.4 }, "<");
      s.to({}, { duration: 0.45 });
    });
    // The carton boards, the ship leaves, the markets appear one by one.
    s.to(q(".j-carton"), { scale: 0, opacity: 0, duration: 0.3 })
      .to(q(".j-markets"), { opacity: 1, duration: 0.3 })
      .to(q(".j-chip"), { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.1, ease: "back.out(2.5)" }, "<")
      .to({}, { duration: 2.4 })
      .to([...rows, q(".j-markets")[0]], { opacity: 0.4, duration: 0.4 })
      .to(q(".j-fill"), { scaleY: 0, duration: 0.4 }, "<");
    tl.add(s, 0);
  });

  return (
    <div ref={ref} className="rounded-3xl bg-navy-900 p-6 text-white md:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-light">From the factory floor to the container</p>
      <ol className="relative mt-6 space-y-5">
        <span className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-white/10" aria-hidden />
        <span className="j-fill absolute bottom-6 left-[21px] top-6 w-0.5 bg-gold" aria-hidden />
        <span className="j-carton pointer-events-none absolute left-[14px] top-0 z-10 -mt-2 h-4 w-4 rounded-[3px] border-2 border-navy-900 bg-gold-light opacity-0" aria-hidden />
        {stops.map((s) => (
          <li key={s.title} className="j-row flex items-center gap-4">
            <span className="j-dot grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-navy-900 ring-4 ring-navy-900">
              <Icon name={s.icon} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 font-display text-lg font-semibold">
                {s.title}
                <svg viewBox="0 0 16 16" className="j-tick h-4 w-4 text-gold-light" aria-hidden>
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="block text-[15px] leading-snug text-white/70">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="j-markets mt-6 border-t border-white/10 pt-5">
        <p className="text-sm text-white/70">Target markets</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {markets.map((m) => (
            <li key={m.id} className="j-chip rounded-full border border-gold/50 px-3 py-1 text-sm font-medium text-gold-light">
              {m.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
