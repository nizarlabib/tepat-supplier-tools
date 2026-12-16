import { Container } from "../common/Container";

const CONDITIONS = [
  {
    name: "Baru",
    text: "Belum pernah dipakai. Cocok untuk pekerjaan yang menuntut ujung potong dan ukuran dalam kondisi awal.",
  },
  {
    name: "Bekas",
    text: "Sudah pernah dipakai dan masih layak. Foto menunjukkan kondisi barang yang dijual, harganya lebih ringan.",
  },
];

const STEPS = [
  { title: "Pilih barang", text: "Cari dari ukuran atau nama, lalu cek kondisi dan spesifikasinya." },
  { title: "Tanya lewat WhatsApp", text: "Tombol Tanya stok membawa nama barang, jadi tidak perlu mengetik ulang." },
  { title: "Konfirmasi dan kirim", text: "Kami cek stok, sepakati harga dan ongkir, lalu barang dikirim." },
];

export function Guide() {
  return (
    <>
      <section id="kondisi" className="scroll-mt-20 bg-light-grey py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-graphite">
              Kondisi barang tertulis jelas
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-7 text-graphite/70">
              Setiap barang punya label Baru atau Bekas, dan ukurannya ada di spesifikasi.
              Cocokkan dengan kebutuhan sebelum memesan. Kalau ragu, tanyakan.
            </p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {CONDITIONS.map((item) => (
              <div key={item.name} className="border border-graphite bg-white p-6">
                <dt className="font-display text-xl font-bold text-graphite">{item.name}</dt>
                <dd className="mt-3 text-[15px] leading-7 text-graphite/70">{item.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="cara-pesan" className="scroll-mt-20 py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.03em] text-graphite">
            Cara memesan
          </h2>
          <ol className="mt-10 grid border-y border-graphite md:grid-cols-3 md:divide-x md:divide-steel-grey">
            {STEPS.map((step, index) => (
              <li key={step.title} className="py-7 md:px-8 md:first:pl-0 md:last:pr-0">
                <span className="font-display text-4xl font-extrabold tabular-nums text-signal">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-graphite">{step.title}</h3>
                <p className="mt-2 max-w-[36ch] text-[15px] leading-7 text-graphite/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
