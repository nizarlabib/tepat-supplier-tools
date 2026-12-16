import { clip, type SeoOptions } from "./seo";
import { productLd } from "./structuredData";
import type { Product } from "../types/product";

export function productPath(slug: string): string {
  return `/produk/${encodeURIComponent(slug)}`;
}

const TITLE_SUFFIX = " | Tepat Supplier Tools";
/** Search results cut a title at about this many characters. */
const TITLE_MAX = 60;

/** The name with the shop's name after it, or the name alone (cut on a word) when both do not fit. */
export function productTitle(name: string): string {
  const clean = name.replace(/\s+/g, " ").trim();
  return clean.length + TITLE_SUFFIX.length <= TITLE_MAX ? `${clean}${TITLE_SUFFIX}` : clip(clean, TITLE_MAX);
}

/** Head content of a product page. Used in the browser and when pages are written at build time. */
export function buildProductSeo(product: Product, origin: string): SeoOptions {
  return {
    title: productTitle(product.name),
    description: clip(
      product.description ||
        `${product.name}, ${product.condition.toLowerCase()}. ${product.specs.map((spec) => `${spec.label} ${spec.value}`).join(", ")}.`,
      158,
    ),
    path: productPath(product.slug),
    image: product.image || undefined,
    jsonLd: productLd(product, origin),
  };
}

export function notFoundSeo(slug: string): SeoOptions {
  return {
    title: "Barang tidak ditemukan | Tepat Supplier Tools",
    description: "Barang ini tidak lagi ditampilkan. Lihat barang lain yang tersedia.",
    path: productPath(slug),
    canonicalPath: "/produk",
    noindex: true,
  };
}
