"use client";
import { useEffect, useState } from "react";
import { scrollToId } from "@/lib/lenis";
import { site } from "@/lib/site";

const LINKS = [
  ["divisions", "Divisions"],
  ["catalogue", "Catalogue"],
  ["services", "Services"],
  ["markets", "Markets"],
  ["contact", "Contact"],
] as const;

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  // R GROUP globe mark: a gold meridian ring around an R.
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="18" fill="none" stroke="#C9A54C" strokeWidth="2" />
      <ellipse cx="20" cy="20" rx="8" ry="18" fill="none" stroke="#C9A54C" strokeWidth="1.5" />
      <path d="M2 20h36" stroke="#C9A54C" strokeWidth="1.5" />
      <text x="20" y="26" textAnchor="middle" fontFamily="Sora Variable, sans-serif" fontWeight="800" fontSize="17" fill="currentColor">R</text>
    </svg>
  );
}

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };
  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || open ? "bg-navy-900" : "bg-transparent"}`}>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#top" onClick={go("top")} className="flex items-center gap-3" aria-label={`${site.name}, back to top`}>
          <Mark />
          <span className="font-display text-[17px] font-bold leading-tight">
            R Group <span className="block text-[13px] font-medium text-white/70">Global Trade</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-[15px] md:flex" aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)} className="text-white/85 transition-colors hover:text-gold-light">
              {label}
            </a>
          ))}
          <a href="#enquiry" onClick={go("enquiry")} className="btn btn-gold !min-h-11">
            Get a quote
          </a>
        </nav>
        <button className="grid h-11 w-11 place-items-center md:hidden" aria-expanded={open} aria-controls="mnav" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 top-0 h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute bottom-0 left-0 h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav id="mnav" className="wrap flex flex-col gap-1 pb-6 md:hidden" aria-label="Mobile">
          {[...LINKS, ["enquiry", "Get a quote"] as const].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={go(id)} className="flex min-h-12 items-center text-lg">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
