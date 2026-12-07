import { capabilities } from "@/lib/site";

// Capabilities, not client logos or counts (spec §4: no unsupported claims).
export default function TrustStrip() {
  const row = [...capabilities, ...capabilities];
  return (
    <section aria-label="What we do" className="marquee overflow-hidden border-y border-gold/40 bg-white py-7">
      <div className="marquee-track flex w-max gap-4">
        {[...row, ...row].map((c, i) => (
          <span key={i} aria-hidden={i >= capabilities.length} className="flex items-center gap-4 whitespace-nowrap font-display text-2xl font-semibold text-navy-900 md:text-3xl">
            {c}
            <span className="inline-block h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </section>
  );
}
