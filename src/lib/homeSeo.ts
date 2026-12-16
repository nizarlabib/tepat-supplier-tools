import type { SeoOptions } from "./seo";
import { organizationLd } from "./structuredData";

export const HOME_TITLE = "Tepat Supplier Tools | Perkakas Bubut & Mata Bor di Malang";
const HOME_DESCRIPTION =
  "Toko perkakas bubut dan machining di Malang: mata bor, hand tap, tap mesin, insert widia, end mill. Baru dan bekas, ukuran tertera. Tanya stok lewat WhatsApp.";

/** Head content of the home page. Used in the browser and when the page is written at build time. */
export function buildHomeSeo(origin: string): SeoOptions {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
    jsonLd: organizationLd(origin),
  };
}
