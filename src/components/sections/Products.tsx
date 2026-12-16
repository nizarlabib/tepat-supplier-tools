import { ArrowUpRight } from "lucide-react";
import { Container } from "../common/Container";
import { ProductCard } from "../catalog/ProductCard";
import { useCatalog } from "../../lib/catalog";
import { CatalogError, ProductSkeletons } from "../catalog/CatalogState";
import { marketplaceNames, marketplacesIn } from "../../lib/marketplace";

const SHOWN = 8;

export function Products() {
  const { status, products } = useCatalog();
  const sold = marketplaceNames(marketplacesIn(products));
  const hasButtons = products.some((product) => product.marketplaces.length > 0);
  return (
    <section id="produk" className="scroll-mt-20 py-16 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.03em] text-graphite">
              Barang tersedia
            </h2>
            <p className="mt-2 max-w-[56ch] text-base leading-7 text-graphite/65">
              Stok terbaru dari etalase kami. Tanyakan ketersediaan langsung lewat WhatsApp.
              {sold && hasButtons ? ` Barang yang juga dijual di ${sold} punya tombol logonya di kartu.` : ""}
            </p>
          </div>
          <a
            href="/produk"
            className="inline-flex items-center gap-1.5 border-b-2 border-signal pb-0.5 text-sm font-semibold text-graphite hover:text-signal"
          >
            Lihat semua barang
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10">
          {status === "loading" ? <ProductSkeletons count={SHOWN} /> : null}
          {status === "error" ? <CatalogError /> : null}
          {status === "ready" && products.length === 0 ? (
            <p className="border border-dashed border-steel-grey px-6 py-12 text-center text-graphite/65">
              Belum ada barang yang ditampilkan. Tanyakan stok lewat WhatsApp.
            </p>
          ) : null}
          {status === "ready" && products.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {products.slice(0, SHOWN).map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
