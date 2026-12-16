import { ExternalLink } from "lucide-react";
import { Container } from "../common/Container";
import { MarketplaceLogo } from "../catalog/MarketplaceButton";
import { marketplaceStores, site } from "../../data/site";
import { marketplaceLabel, marketplaceNames } from "../../lib/marketplace";

/** Tells visitors the shop also sells on marketplaces, with a button to each store that has an address. */
export function Marketplace() {
  if (marketplaceStores.length === 0) {
    return null;
  }
  const names = marketplaceNames(marketplaceStores.map((store) => store.name));

  return (
    <section id="marketplace" className="scroll-mt-20 border-y border-steel-grey bg-light-grey py-12 sm:py-14">
      <Container className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold leading-tight tracking-[-0.03em] text-graphite">
            Belanja juga lewat marketplace
          </h2>
          <p className="mt-3 max-w-[58ch] text-base leading-7 text-graphite/70">
            {site.name} juga buka toko di {names}. Pilih barangnya di sini, lalu beli lewat akun
            marketplace Anda. Harga di sana bisa berbeda dari harga toko; untuk harga dan stok langsung
            dari kami, tanyakan lewat WhatsApp.
          </p>
        </div>

        <ul className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          {marketplaceStores.map((store) => {
            const label = marketplaceLabel(store.name);
            const inside = (
              <>
                <MarketplaceLogo name={store.name} size={26} />
                <span className="font-semibold text-graphite">{label}</span>
              </>
            );
            return (
              <li key={store.name}>
                {store.url ? (
                  <a
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka toko ${site.name} di ${label} (tab baru)`}
                    className="inline-flex min-h-14 items-center gap-3 border border-graphite bg-white px-5 transition-colors hover:bg-graphite hover:[&_span]:text-white"
                  >
                    {inside}
                    <ExternalLink className="size-4 text-graphite/55" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-14 items-center gap-3 border border-steel-grey bg-white px-5">
                    {inside}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
