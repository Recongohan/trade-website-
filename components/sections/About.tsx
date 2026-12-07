"use client";
import { useRef } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";
import { SplitText } from "gsap/SplitText";
import ExportJourney from "@/components/two/ExportJourney";


export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.registerPlugin(SplitText);
      const split = SplitText.create(".about-head", { type: "words" });
      gsap.from(split.words, {
        opacity: 0.12,
        y: 12,
        stagger: 0.06,
        ease: "power3.out",
        duration: 0.8,
        scrollTrigger: { trigger: ".about-head", start: "top 80%" },
      });
      return () => split.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} id="about" className="section bg-white">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div data-reveal-group>
          <div className="gold-bar mb-8" />
          <h2 className="about-head text-[clamp(2.3rem,4.4vw,3.8rem)] font-bold text-navy-900">A Goa trading house for Indian goods.</h2>
          <p className="mt-8 max-w-xl text-lg" data-reveal>
            R Group Global Trade is the import, export, sourcing and distribution division of R GROUP OF COMPANIES. We work from Goa, between the
            Mormugao port and the makers across India, and we handle the parts of a trade that slow buyers down: finding the right supplier,
            checking the goods and getting the papers right.
          </p>
          <p className="mt-5 max-w-xl text-lg" data-reveal>
            Our own divisions make and source fragrances, garments, gypsum products and interior fittings, so we know these goods from the
            factory floor to the container.
          </p>
        </div>
        <figure className="relative mx-auto w-full max-w-lg" data-reveal-group>
          {/* Slot for the real video or photo (spec §4). Until then, the export route told as a loop. */}
          <ExportJourney />
        </figure>
      </div>
    </section>
  );
}
