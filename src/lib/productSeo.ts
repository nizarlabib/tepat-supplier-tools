import { clip, type SeoOptions } from "./seo";
import { productLd } from "./structuredData";
import type { Product } from "../types/product";

export function productPath(slug: string): string {
  return `/produk/${encodeURIComponent(slug)}`;
}

/** Head content of a product page. Used in the browser and when pages are written at build time. */
export function buildProductSeo(product: Product, origin: string): SeoOptions {
  return {
    title: `${clip(product.name, 52)} | Tepat Supplier Tools`,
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
