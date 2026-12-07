"use client";
import { useEffect, useRef, useState } from "react";
import { products, type Category } from "@/lib/site";
import { gsap, reducedMotion } from "@/lib/gsap";
import { scrollToId } from "@/lib/lenis";

const CATS: ("All" | Category)[] = ["All", "Fragrances", "Garments", "Gypsum", "Interiors"];

export const prefillEnquiry = (product: string) => {
  window.dispatchEvent(new CustomEvent("enquiry:prefill", { detail: product }));
  scrollToId("enquiry");
};

export default function Catalogue() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [open, setOpen] = useState<(typeof products)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const shown = cat === "All" ? products : products.filter((p) => p.category === cat);

  useEffect(() => {
    if (!list.current || reducedMotion()) return;
    gsap.fromTo(list.current.children, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power3.out" });
  }, [cat]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section id="catalogue" className="section bg-white">
      <div className="wrap" data-reveal-group>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold text-navy-900" data-reveal>
            Export catalogue
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category" data-reveal>
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${cat === c ? "bg-navy-900 text-white" : "bg-mist text-navy-900 hover:bg-line"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-lg" data-reveal>
          A selection of what we source and ship. Specifications, packaging and minimum order quantities are agreed per order.
        </p>
        <ul ref={list} className="mt-12 grid gap-x-10 md:grid-cols-2">
          {shown.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => setOpen(p)}
                className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-6 text-left transition-colors hover:bg-mist/60 md:px-3"
              >
                <span>
                  <span className="block text-sm font-semibold text-gold" style={{ color: "#9a7a2c" }}>
                    {p.category}
                  </span>
                  <span className="mt-1 block font-display text-2xl font-semibold text-navy-900">{p.name}</span>
                  <span className="mt-1 block text-ink/80">{p.summary}</span>
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-navy-900 text-white transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && setOpen(null)}
        className="m-auto w-[min(560px,calc(100vw-32px))] rounded-3xl p-0 backdrop:bg-navy-900/70"
        aria-labelledby="product-title"
        data-lenis-prevent
      >
        {open && (
          <div className="p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold" style={{ color: "#9a7a2c" }}>
                  {open.category}
                </p>
                <h3 id="product-title" className="mt-1 text-3xl font-bold text-navy-900">
                  {open.name}
                </h3>
              </div>
              <button onClick={() => setOpen(null)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist" aria-label="Close">
                ✕
              </button>
            </div>
            <p className="mt-4">{open.summary}</p>
            <dl className="mt-6 grid gap-4 text-[15px]">
              <div>
                <dt className="font-semibold text-navy-900">Specifications</dt>
                <dd>{open.specs.join(" · ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">Packaging</dt>
                <dd>{open.packaging}</dd>
              </div>
              <div>
                <dt className="font-semibold text-navy-900">Minimum order</dt>
                <dd>{open.moq}</dd>
              </div>
            </dl>
            <button
              className="btn btn-primary mt-8 w-full"
              onClick={() => {
                const name = open.name;
                setOpen(null);
                prefillEnquiry(name);
              }}
            >
              Enquire about this product
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
