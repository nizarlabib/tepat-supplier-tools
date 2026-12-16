
export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  name: "Tepat Supplier Tools",
  shortName: "Tepat",
  tagline: "Perlengkapan bengkel bubut & machining",
  description:
    "Supplier perlengkapan bengkel bubut, perkakas machining, dan peralatan potong industri.",
  whatsappNumber: "6281555759830",
  whatsappDisplay: "+62 815-5575-9830",
  whatsappMessage:
    "Halo Tepat Supplier Tools, saya ingin bertanya tentang ketersediaan produk.",
  email: "tepat.supplier.tools@gmail.com",
  phone: "+62 815-5575-9830",
  address: "Jl. Satsui Tubun I No.32, Kebonsari, Kec. Sukun, Kota Malang, Jawa Timur 65149",
  /** Same address in parts, for search engines. */
  addressParts: {
    street: "Jl. Satsui Tubun I No.32, Kebonsari, Kec. Sukun",
    city: "Kota Malang",
    region: "Jawa Timur",
    postalCode: "65149",
    country: "ID",
  },
  hours: "Senin–Sabtu, 08.00–21.00",
} as const;

/** Where the shop is, as shown on its Google Maps listing. */
export const location = { latitude: -8.0190362, longitude: 112.6217693 } as const;
const coordinates = `${location.latitude},${location.longitude}`;

/** The shop's Google Maps listing (the owner's share link). */
export const mapsHref = "https://maps.app.goo.gl/3X9XAY7iLz8fNTxc9";
export const mapsDirectionsHref = `https://www.google.com/maps/dir/?api=1&destination=${coordinates}`;
export const mapsEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${coordinates}(${site.name})`,
)}&z=18&output=embed`;

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

/**
 * The shop's own page on each marketplace. Leave `url` empty until the address is known: the home page
 * then names the marketplace without a link.
 */
export const marketplaceStores: { name: string; url: string }[] = [
  { name: "shopee", url: "" },
  { name: "tokopedia", url: "" },
];

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#home" },
  { label: "Barang", href: "#produk" },
  { label: "Kondisi", href: "#kondisi" },
  { label: "Cara pesan", href: "#cara-pesan" },
  { label: "Kontak", href: "#kontak" },
];

export const contact = {
  index: "05",
  eyebrow: "Kontak",
  title: "Punya kebutuhan perkakas untuk bengkel Anda?",
  description:
    "Tanyakan ketersediaan produk, minta rekomendasi, atau ajukan penawaran. Kami akan membantu mengarahkan kebutuhan Anda melalui WhatsApp.",
  formTitle: "Minta penawaran",
  formDescription:
    "Isi detail singkat di bawah ini. Anda akan diarahkan ke WhatsApp dengan pesan yang sudah terisi.",
};

