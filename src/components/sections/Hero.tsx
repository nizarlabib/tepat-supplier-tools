import { useState, type FormEvent } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Container } from "../common/Container";
import { featuredProducts, productCategories, products } from "../../data/products";

const LEDGER_ROWS = 4;

export function Hero() {
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const term = query.trim();
    window.location.assign(term ? `/produk?q=${encodeURIComponent(term)}` : "/produk");
  };

  return (
    <section id="home" className="bg-light-grey">
      <Container className="grid gap-12 pb-14 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-20">
        <div className="min-w-0 lg:col-span-7">
          <h1 className="max-w-[16ch] font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-graphite">
            Perkakas bubut, dicari dari ukurannya.
          </h1>
          <p className="mt-6 max-w-[52ch] text-base leading-7 text-graphite/70 sm:text-lg">
            Mata bor, hand tap, insert widia, dan aksesoris mesin. Baru dan bekas, dengan kondisi
            dan ukuran tertera di setiap barang.
          </p>

          <form onSubmit={handleSubmit} role="search" className="mt-9 max-w-[640px]">
            <label htmlFor="hero-search" className="mb-2 block text-sm font-semibold text-graphite">
              Cari barang
            </label>
            <div className="flex border border-graphite bg-white focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-signal">
              <Search className="ml-4 size-5 self-center text-graphite/50" aria-hidden="true" />
              <input
                id="hero-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ukuran atau nama, misalnya 8 mm, M10, CNMG"
                className="min-w-0 flex-1 bg-transparent px-3 py-4 text-base text-graphite placeholder:text-graphite/40 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-signal px-6 text-sm font-semibold text-white transition-colors hover:bg-signal-dark"
              >
                Cari
              </button>
            </div>
          </form>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Jenis barang">
            {productCategories.map((category) => {
              const count = products.filter((item) => item.category === category.name).length;
              return (
                <li key={category.id}>
                  <a
                    href={`/produk?kategori=${encodeURIComponent(category.name)}`}
                    className="inline-flex min-h-10 items-center gap-2 border border-steel-grey bg-white px-3.5 text-sm font-medium text-graphite transition-colors hover:border-graphite"
                  >
                    {category.name}
                    <span className="text-graphite/50 tabular-nums">{count}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <aside aria-labelledby="ledger-title" className="min-w-0 lg:col-span-5">
          <div className="border border-graphite bg-white">
            <div className="flex items-center justify-between border-b border-graphite px-5 py-4">
              <h2 id="ledger-title" className="font-display text-base font-bold text-graphite">
                Baru masuk
              </h2>
              <a
                href="/produk"
                className="inline-flex items-center gap-1 text-sm font-semibold text-signal hover:text-signal-dark"
              >
                Lihat semua
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul>
              {featuredProducts.slice(0, LEDGER_ROWS).map((product, index) => (
                <li
                  key={product.id}
                  className="ledger-row flex items-center gap-4 border-b border-steel-grey px-5 py-3.5 last:border-b-0"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <img src={product.image} alt="" className="size-14 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-graphite">{product.name}</p>
                    <p className="mt-0.5 truncate text-[13px] text-graphite/60 tabular-nums">
                      {product.specs[0].value}, {product.specs[1]?.value}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2 py-1 text-[11px] font-semibold leading-none ${
                      product.condition === "Bekas"
                        ? "bg-graphite text-white"
                        : "border border-graphite text-graphite"
                    }`}
                  >
                    {product.condition}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
      <div className="ruler" aria-hidden="true" />
    </section>
  );
}
