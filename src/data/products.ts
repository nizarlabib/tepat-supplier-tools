import type { Product, ProductCategoryInfo } from "../types/product";
import productDrillBits from "../assets/images/product-drill-bits.jpg";
import productNachi from "../assets/images/product-nachi.jpg";
import productHandTap from "../assets/images/product-hand-tap.jpg";
import productInsertWidia from "../assets/images/product-insert-widia.jpg";
import productOtherTools from "../assets/images/product-other-tools.jpg";

export const productCategories: ProductCategoryInfo[] = [
  {
    id: "mata-bor",
    name: "Mata Bor",
    description:
      "Pilihan mata bor material HSS, Cobalt, hingga NACHI untuk keperluan pengeboran presisi berbagai jenis material logam.",
  },
  {
    id: "hand-tap",
    name: "Hand Tap",
    description:
      "Perkakas pembuat ulir dalam untuk pemotongan ulir manual maupun semi-otomatis dengan presisi ulir metrik dan standar bengkel.",
  },
  {
    id: "insert-widia",
    name: "Insert Widia",
    description:
      "Mata bubut dan milling insert berbahan tungsten carbide tahan aus untuk pengerjaan bubut dan frais kecepatan tinggi.",
  },
  {
    id: "aksesoris-machining",
    name: "Aksesoris Machining",
    description:
      "Peralatan pencekam dan alat bantu workshop bubut seperti drill chuck dan tap wrench untuk efisiensi pekerjaan permesinan.",
  },
];

/** Demo stock. Replaced by the active catalogue from the API. */
export const products: Product[] = [
  {
    id: "hss-twist-drill",
    name: "Mata Bor HSS 8 mm",
    brand: "Tepat",
    category: "Mata Bor",
    description: "Mata bor twist HSS untuk besi lunak, aluminium, dan material workshop.",
    image: productDrillBits,
    alt: "Mata bor HSS twist drill bit",
    condition: "Baru",
    specs: [
      { label: "Diameter", value: "8 mm" },
      { label: "Bahan", value: "HSS" },
      { label: "Tangkai", value: "Lurus" },
    ],
    price: 18000,
    isDemo: true,
  },
  {
    id: "cobalt-drill-bit",
    name: "Mata Bor Cobalt HSS-Co 10 mm",
    brand: "Tepat",
    category: "Mata Bor",
    description: "Mata bor cobalt untuk stainless steel dan baja keras.",
    image: productDrillBits,
    alt: "Mata bor cobalt",
    condition: "Baru",
    specs: [
      { label: "Diameter", value: "10 mm" },
      { label: "Bahan", value: "HSS-Co 5%" },
      { label: "Tangkai", value: "Lurus" },
    ],
    price: 65000,
    isDemo: true,
  },
  {
    id: "nachi-drill-bit",
    name: "Mata Bor NACHI 6,5 mm",
    brand: "NACHI",
    category: "Mata Bor",
    description: "Mata bor NACHI standar industri Jepang, ujung potong masih tajam.",
    image: productNachi,
    alt: "Mata bor NACHI",
    condition: "Bekas",
    specs: [
      { label: "Diameter", value: "6,5 mm" },
      { label: "Bahan", value: "HSS" },
      { label: "Tangkai", value: "Lurus" },
    ],
    price: null,
    isDemo: true,
  },
  {
    id: "metric-hand-tap",
    name: "Hand Tap Metrik M8 x 1,25",
    brand: "Tepat",
    category: "Hand Tap",
    description: "Hand tap metrik untuk membuat dan memperbaiki ulir dalam.",
    image: productHandTap,
    alt: "Hand tap metrik",
    condition: "Baru",
    specs: [
      { label: "Ulir", value: "M8 x 1,25" },
      { label: "Bahan", value: "HSS" },
      { label: "Jenis", value: "Plug" },
    ],
    price: 35000,
    isDemo: true,
  },
  {
    id: "spiral-point-tap",
    name: "Spiral Point Tap M10 x 1,5",
    brand: "Tepat",
    category: "Hand Tap",
    description: "Tap spiral point, serpihan terdorong ke depan, untuk lubang tembus.",
    image: productHandTap,
    alt: "Spiral point tap",
    condition: "Baru",
    specs: [
      { label: "Ulir", value: "M10 x 1,5" },
      { label: "Bahan", value: "HSS" },
      { label: "Untuk", value: "Lubang tembus" },
    ],
    price: 48000,
    isDemo: true,
  },
  {
    id: "hand-tap-set",
    name: "Hand Tap Set M6 (Taper, Plug, Bottoming)",
    brand: "Tepat",
    category: "Hand Tap",
    description: "Satu set tiga tap: taper, plug, dan bottoming untuk ulir sempurna.",
    image: productHandTap,
    alt: "Set hand tap tiga tingkat",
    condition: "Bekas",
    specs: [
      { label: "Ulir", value: "M6 x 1" },
      { label: "Isi", value: "3 pcs" },
      { label: "Bahan", value: "HSS" },
    ],
    price: null,
    isDemo: true,
  },
  {
    id: "carbide-turning-insert",
    name: "Insert Widia Bubut CNMG 120408",
    brand: "Tepat",
    category: "Insert Widia",
    description: "Insert karbida bubut luar dan muka dengan pemecah tatal stabil.",
    image: productInsertWidia,
    alt: "Insert widia bubut",
    condition: "Baru",
    specs: [
      { label: "Kode", value: "CNMG 120408" },
      { label: "Bahan", value: "Karbida" },
      { label: "Isi", value: "10 pcs" },
    ],
    price: 320000,
    isDemo: true,
  },
  {
    id: "carbide-milling-insert",
    name: "Insert Widia Frais SEKT 1204",
    brand: "Tepat",
    category: "Insert Widia",
    description: "Insert karbida untuk cutter frais, hasil akhir halus pada baja dan cor.",
    image: productInsertWidia,
    alt: "Insert widia frais",
    condition: "Bekas",
    specs: [
      { label: "Kode", value: "SEKT 1204" },
      { label: "Bahan", value: "Karbida" },
      { label: "Isi", value: "5 pcs" },
    ],
    price: null,
    isDemo: true,
  },
  {
    id: "tap-wrench",
    name: "Gagang Tap Adjustable 1/4 – 1/2 in",
    brand: "Tepat",
    category: "Aksesoris Machining",
    description: "Gagang tap yang dapat diatur, rahang baja memegang tap dengan kokoh.",
    image: productOtherTools,
    alt: "Gagang tap adjustable",
    condition: "Baru",
    specs: [
      { label: "Kapasitas", value: "1/4 – 1/2 in" },
      { label: "Bahan", value: "Baja" },
    ],
    price: 55000,
    isDemo: true,
  },
  {
    id: "drill-chuck",
    name: "Drill Chuck Keyless 13 mm",
    brand: "Tepat",
    category: "Aksesoris Machining",
    description: "Drill chuck keyless untuk memasang mata bor di mesin bubut dan bor.",
    image: productOtherTools,
    alt: "Drill chuck keyless",
    condition: "Bekas",
    specs: [
      { label: "Kapasitas", value: "1 – 13 mm" },
      { label: "Tipe", value: "Keyless" },
    ],
    price: null,
    isDemo: true,
  },
];

/** Newest first. The real catalogue will arrive in this order from the API. */
export const featuredProducts: Product[] = products.slice(0, 8);

export const formatPrice = (price: number | null): string =>
  price === null ? "Tanya harga" : `Rp ${price.toLocaleString("id-ID")}`;
