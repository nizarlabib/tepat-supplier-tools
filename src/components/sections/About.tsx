import { Container } from "../common/Container";
import { useCatalog } from "../../lib/catalog";
import { marketplaceNames, marketplacesIn } from "../../lib/marketplace";
import { site } from "../../data/site";

export function About() {
  const { categories, products } = useCatalog();
  const sold = marketplaceNames(marketplacesIn(products));
  const hasButtons = products.some((product) => product.marketplaces.length > 0);

  return (
    <section id="tentang" className="scroll-mt-20 py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-graphite">
            Toko perkakas bubut dan machining di Malang
          </h2>
          <div className="mt-5 max-w-[56ch] space-y-4 text-base leading-7 text-graphite/70">
            <p>
              Tepat Supplier Tools ada di Kebonsari, Sukun, Kota Malang. Kami menjual perkakas untuk
              bengkel bubut dan mesin CNC: mata bor, center bor, hand tap dan tap mesin, insert widia,
              end mill, reamer, sampai collet dan holder.
            </p>
            <p>
              Sebagian besar barang di etalase adalah barang bekas yang masih layak pakai, dan ada juga
              yang baru. Merek yang pernah kami jual antara lain OSG, Yamawa, Mitsubishi, YG-1, Nachi,
              dan Guhring. Stok berubah sewaktu-waktu, jadi tanyakan dulu sebelum datang.
            </p>
            <p>
              Anda bisa datang langsung ke toko ({site.hours}), mengambil pesanan di tempat, atau
              meminta barangnya dikirim.
            </p>
            {sold ? (
              <p>
                Kami juga berjualan di {sold}.
                {hasButtons
                  ? " Barang yang ada di sana punya tombol marketplace di kartu dan halaman barangnya, jadi Anda bisa membeli lewat akun marketplace sendiri."
                  : ""}
              </p>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="font-display text-lg font-bold text-graphite">Jenis barang yang kami jual</h3>
          <ul className="mt-5 grid border-t border-graphite sm:grid-cols-2 sm:gap-x-8">
            {categories.map((category) => (
              <li key={category.id} className="border-b border-steel-grey py-4">
                <a
                  href={`/produk?kategori=${encodeURIComponent(category.name)}`}
                  className="font-semibold text-graphite hover:text-signal"
                >
                  {category.name}
                  <span className="ml-2 font-normal tabular-nums text-graphite/50">{category.count}</span>
                </a>
                {category.description ? (
                  <p className="mt-1 text-sm leading-6 text-graphite/65">{category.description}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
