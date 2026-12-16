import { ChevronDown } from "lucide-react";
import { Container } from "../common/Container";
import { useCatalog } from "../../lib/catalog";
import { marketplaceNames, marketplacesIn } from "../../lib/marketplace";
import { site } from "../../data/site";

const QUESTIONS = [
  {
    question: "Apakah barang bekasnya masih layak pakai?",
    answer:
      "Ya. Barang bekas dijual karena masih layak, dan foto menunjukkan kondisi barang yang dijual. Kalau perlu foto tambahan atau ukuran yang lebih rinci, minta lewat WhatsApp.",
  },
  {
    question: "Apakah barang bisa dikirim ke luar kota?",
    answer:
      "Bisa. Setelah stok dan harga disepakati, barang kami kirim. Ongkos kirim menyesuaikan tujuan dan disepakati sebelum barang dikirim.",
  },
  {
    question: "Bisa datang langsung ke toko?",
    answer: `Bisa. Alamatnya ${site.address}, buka ${site.hours}. Tanya stok lewat WhatsApp dulu supaya Anda tidak datang percuma.`,
  },
  {
    question: "Ukuran yang saya cari tidak ada di daftar. Bagaimana?",
    answer:
      "Kirim jenis dan ukurannya lewat WhatsApp, kami cek ketersediaannya. Stok berubah sewaktu-waktu, jadi barang yang belum tampil di sini mungkin saja ada.",
  },
  {
    question: "Apa bedanya hand tap dan tap mesin?",
    answer:
      "Hand tap dipakai manual dengan pemutar tap, biasanya dalam satu set bertahap. Tap mesin dipasang di mesin bor, milling, atau CNC, dan bentuk alurnya dibuat untuk mengeluarkan tatal.",
  },
  {
    question: "Apa itu insert widia?",
    answer:
      "Widia adalah sebutan umum untuk tungsten carbide. Insert widia adalah mata potong yang bisa diganti pada pahat bubut. Kalau ujungnya aus, cukup ganti insert-nya, tidak perlu mengganti seluruh pahat.",
  },
];

export function Faq() {
  const { products } = useCatalog();
  const sold = marketplaceNames(marketplacesIn(products));
  const hasButtons = products.some((product) => product.marketplaces.length > 0);
  const questions = sold
    ? [
        ...QUESTIONS.slice(0, 2),
        {
          question: "Apakah Tepat Supplier Tools ada di marketplace?",
          answer: `Ada. Sebagian barang juga kami jual di ${sold}.${hasButtons ? " Cari tombol logonya di kartu atau halaman barang." : ""} Harga di marketplace bisa berbeda dari harga toko, jadi kalau Anda ingin harga dan stok langsung dari kami, tanyakan lewat WhatsApp.`,
        },
        ...QUESTIONS.slice(2),
      ]
    : QUESTIONS;

  return (
    <section id="tanya-jawab" className="scroll-mt-20 bg-light-grey py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-12">
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-graphite lg:col-span-4">
          Pertanyaan yang sering diajukan
        </h2>
        <div className="border-t border-graphite lg:col-span-8">
          {questions.map((item) => (
            <details key={item.question} className="group border-b border-steel-grey">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-graphite [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="size-5 shrink-0 text-graphite/60 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[64ch] pb-5 text-[15px] leading-7 text-graphite/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
