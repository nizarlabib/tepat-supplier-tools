import { ArrowUpRight } from "lucide-react";
import { Container } from "../common/Container";
import { ProductCard } from "../catalog/ProductCard";
import { featuredProducts } from "../../data/products";

export function Products() {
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

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
