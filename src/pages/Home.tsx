import { organizationLd } from "../lib/structuredData";
import { usePageSeo } from "../lib/seo";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { Contact } from "../components/sections/Contact";
import { Guide } from "../components/sections/Guide";
import { Hero } from "../components/sections/Hero";
import { Products } from "../components/sections/Products";

const HOME_TITLE = "Tepat Supplier Tools | Perlengkapan Bengkel Bubut & Perkakas Industri";
const HOME_DESCRIPTION =
  "Mata bor, hand tap, tap mesin, end mill, dan insert widia baru maupun bekas untuk bengkel bubut. Cari dari ukuran, kondisi tertera, tanya stok lewat WhatsApp.";

export function Home() {
  usePageSeo({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
    jsonLd: organizationLd(window.location.origin),
  });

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
        <Guide />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
