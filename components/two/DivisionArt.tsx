"use client";
import { gsap } from "@/lib/gsap";
import { useLoop } from "@/lib/useLoop";

const NAVY = "#0B1B3F";
const N6 = "#1C3775";
const N5 = "#2A4A8F";
const GOLD = "#C9A54C";
const GL = "#E8CF8A";
const W = "#F4F6FB";
const GREY = "#C7CEDC";

// Perfume: the bottle sways, the liquid sloshes, the atomiser puffs mist.
function Bottle() {
  const ref = useLoop<SVGSVGElement>((tl, q) => {
    tl.to(q(".b-body"), { rotation: 4, transformOrigin: "50% 100%", duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0)
      .to(q(".b-liquid"), { x: -24, duration: 2.4, repeat: -1, ease: "none" }, 0)
      .fromTo(q(".mist"), { scale: 0.2, opacity: 0.9, x: 0 }, { scale: 1.4, opacity: 0, x: 26, transformOrigin: "50% 50%", duration: 1.4, stagger: 0.18, repeat: -1, repeatDelay: 1.2, ease: "power2.out" }, 0)
      .to(q(".spark"), { scale: 1.3, opacity: 0.2, transformOrigin: "50% 50%", duration: 0.7, stagger: 0.35, yoyo: true, repeat: -1 }, 0);
  });
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <g className="b-body">
        <rect x="62" y="70" width="76" height="100" rx="14" fill={W} opacity=".95" />
        <clipPath id="bclip">
          <rect x="66" y="74" width="68" height="92" rx="11" />
        </clipPath>
        <g clipPath="url(#bclip)">
          <path className="b-liquid" d="M50 112 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 V170 H50 Z" fill={GL} />
        </g>
        <rect x="86" y="52" width="28" height="18" fill={GOLD} />
        <rect x="80" y="34" width="40" height="20" rx="3" fill={NAVY} />
        <rect x="74" y="128" width="52" height="16" fill={NAVY} />
        <text x="100" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill={GL}>
          R
        </text>
      </g>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="mist" cx={128} cy={40 - i * 4} r={6 + i * 2} fill={W} opacity="0" />
      ))}
      <path className="spark" d="M40 60 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill={GL} />
      <path className="spark" d="M160 140 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill={GOLD} />
    </svg>
  );
}

// Garments: a shirt swings on its hanger while a stitch line runs down the placket.
function Shirt() {
  const ref = useLoop<SVGSVGElement>((tl, q) => {
    tl.to(q(".s-swing"), { rotation: 5, transformOrigin: "100px 30px", duration: 1.8, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0)
      .fromTo(q(".stitch"), { strokeDashoffset: 0 }, { strokeDashoffset: -24, duration: 1, repeat: -1, ease: "none" }, 0)
      .to(q(".tag"), { rotation: -14, transformOrigin: "50% 0%", duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut" }, 0);
  });
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <path d="M100 18 q8 0 8 8 q0 6 -8 10" fill="none" stroke={GREY} strokeWidth="3" />
      <g className="s-swing">
        <path d="M100 36 L52 58 H148 Z" fill="none" stroke={GREY} strokeWidth="3" />
        <path d="M70 56 L40 74 L52 104 L66 96 V176 H134 V96 L148 104 L160 74 L130 56 Q100 74 70 56 Z" fill={W} />
        <path d="M86 58 L100 74 L114 58" fill={N6} />
        <path className="stitch" d="M100 76 V172" stroke={GOLD} strokeWidth="2" strokeDasharray="6 6" />
        {[92, 116, 140, 164].map((y) => (
          <circle key={y} cx="100" cy={y} r="2.5" fill={N5} />
        ))}
        <rect x="108" y="96" width="16" height="16" fill="none" stroke={GREY} strokeWidth="1.5" />
        <g className="tag">
          <path d="M134 98 v10" stroke={GOLD} strokeWidth="1.5" />
          <rect x="128" y="108" width="14" height="18" rx="2" fill={GOLD} />
        </g>
      </g>
    </svg>
  );
}

// Gypsum: boards slide in and stack, then the stack is wrapped with a gold band.
function Boards() {
  const ref = useLoop<SVGSVGElement>((tl, q) => {
    const stack = q(".board");
    tl.add(
      (() => {
        const s = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
        s.set(stack, { x: -160, opacity: 0 })
          .set(q(".band"), { scaleX: 0, transformOrigin: "0% 50%" })
          .to(stack, { x: 0, opacity: 1, duration: 0.55, stagger: 0.35, ease: "back.out(1.6)" })
          .to(q(".band"), { scaleX: 1, duration: 0.5, ease: "power2.out" })
          .to({}, { duration: 1.4 })
          .to(stack, { x: 160, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power2.in" });
        return s;
      })(),
      0,
    );
  });
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <rect x="40" y="160" width="120" height="10" fill={N5} />
      <rect x="48" y="170" width="10" height="8" fill={N5} />
      <rect x="142" y="170" width="10" height="8" fill={N5} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="board">
          <rect x="36" y={146 - i * 16} width="128" height="14" fill={i % 2 ? GREY : "#F3F1EA"} />
          <rect x="36" y={146 - i * 16} width="128" height="3" fill={W} />
        </g>
      ))}
      <rect className="band" x="92" y="98" width="16" height="62" fill={GOLD} opacity=".9" />
    </svg>
  );
}

// Interiors: the lever lifts, a drop falls, the basin ripples.
function Tap() {
  const ref = useLoop<SVGSVGElement>((tl, q) => {
    const s = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
    s.set(q(".drop"), { y: 0, opacity: 1, scale: 1 })
      .set(q(".ripple"), { scale: 0.2, opacity: 0, transformOrigin: "50% 50%" })
      .to(q(".lever"), { rotation: -22, transformOrigin: "88px 60px", duration: 0.5, ease: "power2.out" })
      .to(q(".drop"), { y: 74, duration: 0.6, ease: "power2.in" })
      .set(q(".drop"), { opacity: 0 })
      .to(q(".ripple"), { scale: 1.4, opacity: 1, duration: 0.15 }, "<")
      .to(q(".ripple"), { opacity: 0, scale: 2, duration: 0.7, ease: "power1.out" })
      .to(q(".lever"), { rotation: 0, duration: 0.6, ease: "power2.inOut" }, "<");
    tl.add(s, 0).to(q(".shine"), { x: 60, duration: 2.2, repeat: -1, ease: "none" }, 0);
  });
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <rect x="40" y="160" width="120" height="16" rx="8" fill={W} />
      <ellipse className="ripple" cx="128" cy="160" rx="16" ry="4" fill="none" stroke={GL} strokeWidth="2" opacity="0" />
      <rect x="76" y="66" width="24" height="94" fill={GOLD} />
      <path d="M88 70 h40 q12 0 12 12 v14 h-14 v-10 q0 -4 -4 -4 h-34 z" fill={GOLD} />
      <clipPath id="tclip">
        <rect x="76" y="66" width="24" height="94" />
      </clipPath>
      <rect className="shine" clipPath="url(#tclip)" x="40" y="60" width="8" height="110" fill={W} opacity=".45" transform="skewX(-12)" />
      <g className="lever">
        <rect x="80" y="50" width="56" height="10" rx="5" fill={NAVY} />
      </g>
      <path className="drop" d="M133 98 q5 7 0 10 q-5 -3 0 -10z" fill={GL} />
      <rect x="70" y="154" width="36" height="6" fill={NAVY} />
    </svg>
  );
}

export const DIVISION_ART = { bottle: Bottle, shirt: Shirt, board: Boards, tap: Tap };
