"use client";
import { useLoop } from "@/lib/useLoop";

// A thin sea lane between sections: a ship sails across, waves roll, a gull bobs.
export default function RouteDivider({ dark = false }: { dark?: boolean }) {
  const ref = useLoop<SVGSVGElement>((tl, q) => {
    tl.fromTo(q(".rd-ship"), { x: -80 }, { x: 1080, duration: 16, repeat: -1, ease: "none" }, 0)
      .to(q(".rd-hull"), { y: -2, rotation: 2, transformOrigin: "50% 100%", duration: 1.1, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0)
      .to(q(".rd-wave"), { x: -40, duration: 3, repeat: -1, ease: "none" }, 0)
      .fromTo(q(".rd-dot"), { x: 1000 }, { x: -40, duration: 9, stagger: 3, repeat: -1, ease: "none" }, 0);
  });
  const sea = dark ? "#13295E" : "#E3E8F2";
  const crest = dark ? "#2A4A8F" : "#C7CEDC";
  return (
    <div className={dark ? "bg-navy-900" : "bg-white"} aria-hidden>
      <svg ref={ref} viewBox="0 0 1000 60" preserveAspectRatio="xMidYMid slice" className="block h-14 w-full overflow-hidden md:h-16">
        <rect y="40" width="1000" height="20" fill={sea} />
        <path className="rd-wave" d={`M0 40 ${Array.from({ length: 27 }, () => "q10 -5 20 0 t20 0").join(" ")} V60 H0Z`} fill={crest} opacity=".7" />
        <path d="M0 32 H1000" stroke="#C9A54C" strokeWidth="1" strokeDasharray="2 10" />
        {[0, 1, 2].map((i) => (
          <rect key={i} className="rd-dot" y="30" width="6" height="4" rx="1" fill="#C9A54C" />
        ))}
        <g className="rd-ship">
          <g className="rd-hull">
            <path d="M0 40 h56 l-8 10 h-42 z" fill="#0B1B3F" />
            <rect x="8" y="30" width="12" height="10" fill="#C9A54C" />
            <rect x="21" y="30" width="12" height="10" fill="#2A4A8F" />
            <rect x="21" y="21" width="12" height="9" fill="#E8CF8A" />
            <rect x="40" y="24" width="10" height="16" fill="#F4F6FB" />
          </g>
        </g>
      </svg>
    </div>
  );
}
