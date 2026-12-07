"use client";
// A shipping container that fills with one carton per completed form field.
// Cartons drop in with a CSS transition, so it also works without JS timelines.
export default function ContainerFill2D({ filled }: { filled: number }) {
  const slots = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 240 110" className="h-full w-full" role="img" aria-label={`Container ${Math.round(filled * 25)}% loaded`}>
      <rect x="10" y="100" width="220" height="4" rx="2" fill="#2A4A8F" />
      {/* open container, side view */}
      <rect x="20" y="30" width="170" height="70" fill="#13295E" stroke="#C9A54C" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={36 + i * 17} y1="34" x2={36 + i * 17} y2="96" stroke="#1C3775" strokeWidth="3" />
      ))}
      {slots.map((i) => {
        const on = i < filled;
        const x = 28 + (i % 2) * 78;
        const y = i < 2 ? 64 : 36;
        return (
          <g
            key={i}
            style={{
              transform: on ? "translateY(0)" : "translateY(-60px)",
              opacity: on ? 1 : 0,
              transition: "transform .6s cubic-bezier(.3,1.6,.5,1), opacity .3s",
            }}
          >
            <rect x={x} y={y} width="74" height="28" rx="2" fill="#C9A54C" />
            <rect x={x + 32} y={y} width="10" height="28" fill="#E8CF8A" />
          </g>
        );
      })}
      {/* door swings shut when full */}
      <rect
        x="190"
        y="30"
        width="36"
        height="70"
        fill="#1C3775"
        stroke="#C9A54C"
        strokeWidth="2"
        style={{ transformBox: "fill-box", transformOrigin: "0% 50%", transform: filled >= 4 ? "scaleX(1)" : "scaleX(.25)", transition: "transform .6s ease" }}
      />
      <text x="105" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#E8CF8A">
        {filled >= 4 ? "Ready to ship ✓" : `${filled}/4 loaded`}
      </text>
    </svg>
  );
}
