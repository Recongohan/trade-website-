import Header, { Mark } from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import About from "@/components/sections/About";
import Divisions from "@/components/sections/Divisions";
import Catalogue from "@/components/sections/Catalogue";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Markets from "@/components/sections/Markets";
import Enquiry from "@/components/sections/Enquiry";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import MotionRoot from "@/components/ui/MotionRoot";
import Cursor from "@/components/ui/Cursor";
import Debug from "@/components/ui/Debug";
import RouteDivider from "@/components/two/RouteDivider";
import { marketMap, dottedWorld } from "@/lib/geo";

export default function Page() {
  return (
    <>
      {/* Opening wipe: navy with the gold R GROUP globe mark (removed by MotionRoot) */}
      <div id="wipe" className="fixed inset-0 z-[60] grid place-items-center bg-navy-900 text-white" aria-hidden>
        <noscript>
          <style>{`#wipe{display:none}`}</style>
        </noscript>
        <div id="wipe-mark">
          <Mark className="h-20 w-20" />
        </div>
      </div>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <RouteDivider />
        <Divisions />
        <Catalogue />
        <Services />
        <Process />
        <RouteDivider />
        <Markets map={marketMap()} />
        <Enquiry />
        <Contact world={dottedWorld()} />
      </main>
      <Footer />
      <MotionRoot />
      <Cursor />
      <Debug />
    </>
  );
}
