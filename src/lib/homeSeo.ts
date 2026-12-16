import type { SeoOptions } from "./seo";
import { organizationLd } from "./structuredData";

export const HOME_TITLE = "Tepat Supplier Tools | Perlengkapan Bengkel Bubut & Perkakas Industri";
const HOME_DESCRIPTION =
  "Mata bor, hand tap, tap mesin, end mill, dan insert widia baru maupun bekas untuk bengkel bubut. Cari dari ukuran, kondisi tertera, tanya stok lewat WhatsApp.";

/** Head content of the home page. Used in the browser and when the page is written at build time. */
export function buildHomeSeo(origin: string): SeoOptions {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: "/",
    jsonLd: organizationLd(origin),
  };
}
