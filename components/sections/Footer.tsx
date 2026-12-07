import { site, whatsappLink } from "@/lib/site";
import { Mark } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-navy-900 pb-10 pt-24 text-white">
      <div className="wrap">
        <p className="font-display text-[clamp(2.6rem,9vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-gold">{site.tagline}</p>
        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <Mark className="h-10 w-10" />
            <p>
              <span className="font-display text-lg font-bold">{site.name}</span>
              <span className="block text-white/75">
                A division of{" "}
                <a href={site.parentUrl} className="underline decoration-gold underline-offset-4 hover:text-gold-light">
                  {site.parent}
                </a>
              </span>
              <span className="block text-white/75">{site.city}</span>
            </p>
          </div>
          <ul className="space-y-2 text-white/85">
            <li><a className="hover:text-gold-light" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="hover:text-gold-light" href={site.phoneHref}>{site.phone}</a></li>
            <li><a className="hover:text-gold-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          </ul>
          <p className="text-[15px] text-white/70">
            Markets shown are target markets, not offices. 3D scenes and models are illustrative. Map data: Natural Earth via world-atlas.
          </p>
        </div>
        <p className="mt-12 text-sm text-white/60">© {new Date().getFullYear()} {site.parent}. All rights reserved.</p>
      </div>
    </footer>
  );
}
