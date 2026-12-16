import { buildHomeSeo } from "../lib/homeSeo";
import { usePageSeo } from "../lib/seo";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { Faq } from "../components/sections/Faq";
import { Guide } from "../components/sections/Guide";
import { Hero } from "../components/sections/Hero";
import { Marketplace } from "../components/sections/Marketplace";
import { Products } from "../components/sections/Products";

export function Home() {
  usePageSeo(buildHomeSeo(typeof window === "undefined" ? "" : window.location.origin));

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-graphite focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Products />
        <Marketplace />
        <About />
        <Guide />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
