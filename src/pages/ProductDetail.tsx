import { useEffect, useState } from "react";
import { ChevronRight, ExternalLink, MessageCircle, Package } from "lucide-react";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Container } from "../components/common/Container";
import { ProductCard } from "../components/catalog/ProductCard";
import { CatalogError } from "../components/catalog/CatalogState";
import { formatPrice } from "../data/products";
import { useCatalog } from "../lib/catalog";
import { marketplaceLabel } from "../lib/marketplace";
import { productWhatsappHref } from "../lib/whatsapp";
import { usePageSeo } from "../lib/seo";
import { buildProductSeo, notFoundSeo } from "../lib/productSeo";
import type { Product } from "../types/product";

const RELATED_SHOWN = 4;

function Gallery({ product }: { product: Product }) {
  const [selected, setSelected] = useState(0);
  const photos = product.images.length > 0 ? product.images : product.image ? [{ url: product.image, alt: product.name }] : [];
  const current = photos[selected] ?? photos[0];

  if (!current) {
    return (
      <div className="flex aspect-square items-center justify-center border border-steel-grey bg-white text-graphite/30">
        <Package className="size-12 stroke-[1.5]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div>
      <div className="aspect-square overflow-hidden border border-steel-grey bg-white">
        <img src={current.url} alt={current.alt} className="size-full object-contain" />
      </div>
      {photos.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="Foto produk">
          {photos.map((photo, index) => (
            <li key={photo.url}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Lihat foto ${index + 1}`}
                aria-current={index === selected}
                className={`block aspect-square w-full overflow-hidden border bg-white ${
                  index === selected ? "border-graphite" : "border-steel-grey hover:border-graphite/50"
                }`}
              >
                <img src={photo.url} alt="" loading="lazy" className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Detail({ product, related }: { product: Product; related: Product[] }) {
  const used = product.condition === "Bekas";
  const out = product.stock === 0;
  const facts = [
    { label: "Kondisi", value: product.condition },
    { label: "Ketersediaan", value: out ? "Stok habis" : "Tersedia" },
    ...(product.sku ? [{ label: "Kode", value: product.sku }] : []),
    ...(product.minOrder > 1 ? [{ label: "Minimal pesan", value: `${product.minOrder} ${product.unit}` }] : []),
    ...(product.weightGram ? [{ label: "Berat", value: `${product.weightGram} g` }] : []),
  ];

  return (
    <>
      <section className="bg-light-grey">
        <Container className="py-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-graphite/65">
              <li>
                <a href="/" className="hover:text-graphite">Beranda</a>
              </li>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <li>
                <a href="/produk" className="hover:text-graphite">Barang</a>
              </li>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <li>
                <a href={`/produk?kategori=${encodeURIComponent(product.category)}`} className="hover:text-graphite">
                  {product.category}
                </a>
              </li>
            </ol>
          </nav>
        </Container>
        <div className="ruler" aria-hidden="true" />
      </section>

      <section className="py-10 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <Gallery product={product} />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2 py-1 text-xs font-semibold leading-none ${
                  used ? "bg-graphite text-white" : "border border-graphite text-graphite"
                }`}
              >
                {product.condition}
              </span>
              {out ? <span className="text-xs font-semibold text-signal">Stok habis</span> : null}
              {product.brand ? <span className="text-sm text-graphite/60">{product.brand}</span> : null}
            </div>

            <h1 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-[-0.03em] text-graphite">
              {product.name}
            </h1>

            <p
              className={`mt-5 font-display text-3xl font-extrabold tabular-nums ${
                product.price === null ? "text-graphite/55" : "text-graphite"
              }`}
            >
              {formatPrice(product.price)}
            </p>

            <a
              href={productWhatsappHref(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-signal px-6 text-base font-semibold text-white transition-colors hover:bg-signal-dark sm:w-auto"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {out ? "Tanya barang ini" : "Tanya stok lewat WhatsApp"}
            </a>
            <p className="mt-3 text-sm text-graphite/60">
              Nama dan kode barang ikut terkirim, jadi Anda tidak perlu mengetik ulang.
            </p>

            {product.marketplaces.length > 0 ? (
              <div className="mt-6 border-t border-steel-grey pt-5">
                <p className="text-sm font-semibold text-graphite">Atau beli lewat marketplace</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.marketplaces.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 border border-graphite px-4 text-sm font-semibold text-graphite transition-colors hover:bg-graphite hover:text-white"
                      >
                        {marketplaceLabel(link.name)}
                        <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-graphite/60">
                  Harga di marketplace bisa berbeda dari harga di sini.
                </p>
              </div>
            ) : null}

            <dl className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label} className="border border-steel-grey bg-white p-4">
                  <dt className="text-xs text-graphite/55">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-graphite [overflow-wrap:anywhere]">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {product.specs.length > 0 ? (
              <div className="mt-8">
                <h2 className="font-display text-lg font-bold text-graphite">Spesifikasi</h2>
                <dl className="mt-3 border-t border-graphite">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-steel-grey py-3 text-sm"
                    >
                      <dt className="text-graphite/60">{spec.label}</dt>
                      <dd className="font-medium text-graphite tabular-nums [overflow-wrap:anywhere]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {product.description ? (
              <div className="mt-8">
                <h2 className="font-display text-lg font-bold text-graphite">Deskripsi</h2>
                <p className="mt-3 max-w-[62ch] whitespace-pre-line text-[15px] leading-7 text-graphite/75">
                  {product.description}
                </p>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-steel-grey bg-light-grey py-12">
          <Container>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-graphite">
              Barang lain di {product.category}
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const { status, products } = useCatalog();
  const product = products.find((item) => item.slug === slug);
  const related = product
    ? products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, RELATED_SHOWN)
    : [];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  // Before the full catalogue arrives, a prerendered page already knows its own product.
  const seo = product
    ? buildProductSeo(product, typeof window === "undefined" ? "" : window.location.origin)
    : status === "ready"
      ? notFoundSeo(slug)
      : null;
  usePageSeo(seo);

  return (
    <>
      <Navbar />
      <main id="main-content">
        {product ? (
          <Detail product={product} related={related} />
        ) : status === "loading" ? (
          <Container className="py-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="aspect-square animate-pulse bg-light-grey lg:col-span-6" />
              <div className="space-y-4 lg:col-span-6">
                <div className="h-4 w-1/4 animate-pulse bg-light-grey" />
                <div className="h-10 w-4/5 animate-pulse bg-light-grey" />
                <div className="h-8 w-1/3 animate-pulse bg-light-grey" />
              </div>
            </div>
          </Container>
        ) : status === "error" ? (
          <Container className="py-14">
            <CatalogError />
          </Container>
        ) : (
          <Container className="py-20 text-center">
            <h1 className="font-display text-2xl font-extrabold text-graphite">Barang tidak ditemukan</h1>
            <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-7 text-graphite/65">
              Barang ini mungkin sudah terjual atau tidak lagi ditampilkan. Lihat barang lain yang tersedia.
            </p>
            <a
              href="/produk"
              className="mt-6 inline-flex min-h-11 items-center bg-signal px-5 text-sm font-semibold text-white hover:bg-signal-dark"
            >
              Lihat semua barang
            </a>
          </Container>
        )}
      </main>
      <Footer />
    </>
  );
}
