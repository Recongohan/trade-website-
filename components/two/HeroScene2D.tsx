"use client";
import { gsap } from "@/lib/gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useLoop } from "@/lib/useLoop";
import type { Mode } from "@/lib/site";

gsap.registerPlugin(MotionPathPlugin);

const NAVY = "#0B1B3F";
const N7 = "#13295E";
const N6 = "#1C3775";
const N5 = "#2A4A8F";
const GOLD = "#C9A54C";
const GL = "#E8CF8A";
const W = "#F4F6FB";
const GREY = "#C7CEDC";

// A wave strip from x0 to x1: crests every 40 units so an 80-unit shift loops seamlessly.
const wave = (x0: number, x1: number, y: number, h: number, close = true) => {
  let d = `M${x0} ${y} q10 ${-h} 20 0`;
  for (let x = x0 + 20; x < x1; x += 20) d += " t20 0";
  return close ? `${d} V300 H${x0} Z` : d;
};

// Hit target wrapper: each vehicle is a real button for touch, mouse and keyboard.
function Hit({ mode, label, onSelect, children }: { mode: Mode; label: string; onSelect: (m: Mode) => void; children: React.ReactNode }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className="cursor-pointer outline-none [&:focus-visible_.hit]:stroke-[#C9A54C]"
      onClick={() => onSelect(mode)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelect(mode))}
    >
      {children}
    </g>
  );
}

// 2D harbour scene for phones and tablets: waves, a bobbing ship being loaded by a crane,
// a shuttling truck, a passing train, a plane on a loop and Goa pulsing on a small globe.
export default function HeroScene2D({ onSelect, selected }: { onSelect: (m: Mode) => void; selected: Mode | null }) {
  const ref = useLoop<SVGSVGElement>((tl, q) => {
    const at = 0;
    tl.to(q(".wave-a"), { x: -80, duration: 6, ease: "none", repeat: -1 }, at)
      .to(q(".wave-b"), { x: 80, duration: 8, ease: "none", repeat: -1 }, at)
      .to(q(".ship"), { y: 3, rotation: 1.2, transformOrigin: "50% 100%", duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 }, at)
      .to(q(".cloud-1"), { x: 440, duration: 38, ease: "none", repeat: -1 }, at)
      .to(q(".cloud-2"), { x: 440, duration: 52, ease: "none", repeat: -1, delay: -20 }, at)
      .to(q(".pulse"), { scale: 2.6, opacity: 0, transformOrigin: "50% 50%", duration: 1.8, ease: "power1.out", repeat: -1 }, at)
      .to(q(".globe-spin"), { x: -14, duration: 6, ease: "none", repeat: -1 }, at)
      .to(q(".plane"), {
        duration: 11,
        ease: "none",
        repeat: -1,
        motionPath: { path: q(".plane-path")[0] as SVGPathElement, align: q(".plane-path")[0] as SVGPathElement, alignOrigin: [0.5, 0.5], autoRotate: true },
      }, at)
      .to(q(".truck"), { x: 74, duration: 3.2, ease: "power1.inOut", yoyo: true, repeat: -1, repeatDelay: 1.2 }, at)
      .to(q(".wheel"), { rotation: 360, transformOrigin: "50% 50%", duration: 0.8, ease: "none", repeat: -1 }, at)
      .fromTo(q(".train"), { x: -190 }, { x: 430, duration: 9, ease: "none", repeat: -1, repeatDelay: 1.5 }, at)
      .to(q(".beacon"), { opacity: 0.2, duration: 0.6, yoyo: true, repeat: -1 }, at);

    // Crane loading cycle: trolley out over the ship, lower a box, it lands on deck, trolley back.
    const load = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
    load
      .set(q(".cargo-box"), { x: 0, y: 0, opacity: 1 })
      .set(q(".cable"), { scaleY: 1, transformOrigin: "50% 0%" })
      .to(q(".trolley"), { x: 58, duration: 1.6, ease: "power2.inOut" })
      .to(q(".cable"), { scaleY: 3.2, duration: 1, ease: "power2.inOut" })
      .to(q(".cargo-box"), { y: 33, duration: 1, ease: "power2.inOut" }, "<")
      .to(q(".deck-new"), { opacity: 1, duration: 0.01 })
      .set(q(".cargo-box"), { opacity: 0 })
      .fromTo(q(".loaded"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3 })
      .to(q(".cable"), { scaleY: 1, duration: 0.8, ease: "power2.inOut" }, "<")
      .to(q(".loaded"), { opacity: 0, duration: 0.4, delay: 0.6 })
      .to(q(".trolley"), { x: 0, duration: 1.4, ease: "power2.inOut" }, "<")
      .set(q(".deck-new"), { opacity: 0 })
      .set(q(".cargo-box"), { x: 0, y: 0, opacity: 1 });
    tl.add(load, at);
  });

  const ring = (m: Mode) => (selected === m ? GOLD : "transparent");

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="h-full w-full" role="group" aria-label="Illustrative harbour: tap the ship, plane, truck or train to see each service">
      {/* globe with Goa */}
      <g transform="translate(46 52)">
        <circle r="22" fill={N6} />
        <clipPath id="gclip">
          <circle r="22" />
        </clipPath>
        <g clipPath="url(#gclip)">
          <g className="globe-spin">
            {[-28, -14, 0, 14, 28, 42].map((x) => (
              <ellipse key={x} cx={x} cy="0" rx="9" ry="22" fill="none" stroke={N5} strokeWidth="1" />
            ))}
          </g>
          <path d="M-22 -8h44M-22 8h44" stroke={N5} strokeWidth="1" />
        </g>
        <circle cx="4" cy="2" r="2.6" fill={GOLD} />
        <circle className="pulse" cx="4" cy="2" r="2.6" fill="none" stroke={GL} strokeWidth="1.2" />
      </g>

      {/* clouds */}
      <g className="cloud-1" opacity=".35" transform="translate(-60 0)">
        <path d="M10 40a8 8 0 0 1 14-5 10 10 0 0 1 18 3 6 6 0 0 1 2 12H12a7 7 0 0 1-2-10z" fill={N5} />
      </g>
      <g className="cloud-2" opacity=".25" transform="translate(-160 0)">
        <path d="M10 80a7 7 0 0 1 12-4 9 9 0 0 1 16 3 5 5 0 0 1 2 10H12a6 6 0 0 1-2-9z" fill={N5} />
      </g>

      {/* plane on its loop */}
      <path className="plane-path" d="M420 70 C 300 20, 160 20, 60 90 S -40 160, -40 120 S 120 -20, 420 70" fill="none" stroke="none" />
      <Hit mode="air" label="Air freight" onSelect={onSelect}>
        <g className="plane">
          <rect className="hit" x="-20" y="-12" width="40" height="24" fill="transparent" stroke={ring("air")} strokeWidth="1.5" rx="6" />
          <path d="M-16 0 L12 -2 Q18 0 12 2 Z" fill={W} />
          <path d="M-2 -1 L-8 -11 L-4 -11 L5 -1 Z M-2 1 L-8 11 L-4 11 L5 1 Z" fill={W} />
          <path d="M-15 0 L-18 -6 L-15 -6 L-11 -1 Z" fill={GOLD} />
          <path d="M-14 0.3 L10 0.3" stroke={GOLD} strokeWidth="0.8" />
        </g>
      </Hit>

      {/* land and quay */}
      <path d="M0 176 L196 176 L196 300 L0 300 Z" fill={N6} />
      <rect x="0" y="176" width="196" height="3" fill={GOLD} />
      {/* warehouse */}
      <g>
        <rect x="14" y="128" width="70" height="48" fill={W} />
        <path d="M10 130 L49 112 L88 130 Z" fill={N7} />
        <rect x="24" y="148" width="20" height="28" fill={N7} />
        <rect x="54" y="146" width="22" height="12" fill={N5} />
        <rect x="14" y="140" width="70" height="2" fill={GOLD} />
        <circle className="beacon" cx="49" cy="116" r="2" fill={GL} />
      </g>
      {/* container stacks */}
      {[
        [96, 160, W],
        [118, 160, N5],
        [96, 145, GOLD],
        [118, 145, GREY],
        [107, 130, W],
      ].map(([x, y, c], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width="21" height="15" fill={c as string} />
          <path d={`M${(x as number) + 5} ${y} v15 M${(x as number) + 10} ${y} v15 M${(x as number) + 15} ${y} v15`} stroke={NAVY} strokeOpacity=".25" />
        </g>
      ))}

      {/* truck */}
      <Hit mode="road" label="Road" onSelect={onSelect}>
        <g className="truck" transform="translate(100 0)">
          <rect className="hit" x="-4" y="152" width="58" height="30" fill="transparent" stroke={ring("road")} strokeWidth="1.5" rx="6" />
          <rect x="0" y="160" width="32" height="12" fill={N7} />
          <rect x="2" y="157" width="28" height="3" fill={GOLD} />
          <path d="M32 164 h10 l6 6 v6 h-16 z" fill={W} />
          <rect x="38" y="166" width="6" height="4" fill={N5} />
          {[8, 24, 42].map((x) => (
            <g key={x} className="wheel" transform={`translate(${x} 175)`}>
              <circle r="4" fill={NAVY} />
              <path d="M-3 0h6M0 -3v6" stroke={GREY} strokeWidth="1" />
            </g>
          ))}
        </g>
      </Hit>

      {/* crane */}
      <g>
        <path d="M168 176 L176 70 M196 176 L188 70 M170 150 L194 120 M194 150 L170 120" stroke={W} strokeWidth="3" />
        <rect x="150" y="62" width="128" height="8" fill={GOLD} />
        <rect x="160" y="50" width="22" height="12" fill={W} />
        <g className="trolley">
          <rect x="224" y="70" width="12" height="5" fill={NAVY} />
          <rect className="cable" x="229.5" y="75" width="1" height="14" fill={GREY} />
          <g className="cargo-box">
            <rect x="221" y="89" width="18" height="12" fill={GL} />
            <path d="M226 89v12M234 89v12" stroke={NAVY} strokeOpacity=".3" />
          </g>
        </g>
      </g>

      {/* sea back wave */}
      <g className="wave-b" transform="translate(-80 0)">
        <path d={wave(150, 580, 184, 5)} fill={N7} />
      </g>

      {/* ship */}
      <Hit mode="sea" label="Sea freight" onSelect={onSelect}>
        <g className="ship">
          <rect className="hit" x="202" y="118" width="186" height="96" fill="transparent" stroke={ring("sea")} strokeWidth="1.5" rx="8" />
          <path d="M206 186 L388 186 L372 210 L220 210 Z" fill={W} />
          <path d="M210 196 L384 196" stroke={NAVY} strokeWidth="3" />
          <path d="M206 186 L388 186" stroke={GOLD} strokeWidth="2" />
          <rect x="340" y="150" width="30" height="36" fill={W} />
          <rect x="336" y="146" width="38" height="6" fill={N7} />
          <rect x="344" y="158" width="22" height="5" fill={N5} />
          <rect x="358" y="130" width="7" height="16" fill={GOLD} />
          {[
            [232, 172, N5],
            [252, 172, W],
            [272, 172, GOLD],
            [292, 172, GREY],
            [312, 172, N5],
            [252, 158, GOLD],
            [292, 158, W],
            [312, 158, GL],
          ].map(([x, y, c], i) => (
            <rect key={i} x={x as number} y={y as number} width="19" height="13" fill={c as string} stroke={NAVY} strokeOpacity=".25" />
          ))}
          <rect className="deck-new" x="272" y="158" width="19" height="13" fill={GL} opacity="0" />
          <text className="loaded" x="281" y="150" textAnchor="middle" fill={GL} fontSize="9" fontWeight="700" opacity="0">
            Loaded ✓
          </text>
        </g>
      </Hit>

      {/* sea front wave */}
      <g className="wave-a">
        <path d={wave(150, 580, 202, 6)} fill={N6} opacity=".9" />
        <path d={wave(150, 580, 202, 6, false)} fill="none" stroke={GL} strokeOpacity=".35" strokeWidth="1" />
      </g>

      {/* rail in the foreground, with a passing train */}
      <rect x="0" y="262" width="400" height="38" fill={NAVY} />
      <path d="M0 262 H400" stroke={GOLD} strokeWidth="2" />
      <path d="M0 266 H400" stroke={N5} strokeWidth="1" strokeDasharray="4 6" />
      <Hit mode="rail" label="Rail" onSelect={onSelect}>
        <g className="train">
          <rect className="hit" x="-4" y="232" width="190" height="34" fill="transparent" stroke={ring("rail")} strokeWidth="1.5" rx="6" />
          {[0, 46, 92, 138].map((x, i) => (
            <g key={x}>
              <rect x={x} y="240" width="42" height="18" fill={i === 3 ? NAVY : [W, N5, GOLD][i % 3]} stroke={i === 3 ? GL : "none"} />
              {i === 3 && <rect x={x + 28} y="236" width="12" height="10" fill={W} />}
              <circle cx={x + 9} cy="259" r="3" fill={GREY} />
              <circle cx={x + 33} cy="259" r="3" fill={GREY} />
            </g>
          ))}
        </g>
      </Hit>
    </svg>
  );
}
