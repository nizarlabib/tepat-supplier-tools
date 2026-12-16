// Writes public/robots.txt and public/sitemap.xml before a build.
// The sitemap needs the public address of the site: set VITE_SITE_URL
// (for example https://tepat-supplier-tools.web.id). Without it only robots.txt
// is written. The product list comes from the public API; if it cannot be read,
// the sitemap still lists the fixed pages.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnv } from "vite";

const root = resolve(import.meta.dirname, "..");
const env = { ...loadEnv("production", root, ""), ...process.env };
const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");
const apiBase = (env.VITE_API_BASE_URL || "https://api.tepat-supplier-tools.web.id/api/v1").replace(/\/$/, "");

const escapeXml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function fetchProducts() {
  const products = [];
  for (let page = 1; page <= 40; page += 1) {
    const response = await fetch(`${apiBase}/products?page=${page}&per_page=50`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    products.push(...(body.data.products ?? []));
    if (page >= body.page.total_page) break;
  }
  return products;
}

const robots = ["User-agent: *", "Allow: /", ...(siteUrl ? ["", `Sitemap: ${siteUrl}/sitemap.xml`] : [])].join("\n") + "\n";
writeFileSync(resolve(root, "public/robots.txt"), robots);

if (!siteUrl) {
  console.warn("seo-files: VITE_SITE_URL is not set, so sitemap.xml was not written.");
} else {
  let products = [];
  try {
    products = await fetchProducts();
  } catch (error) {
    console.warn(`seo-files: product list unavailable (${error.message}); sitemap lists fixed pages only.`);
  }
  const urls = [
    { loc: `${siteUrl}/` },
    { loc: `${siteUrl}/produk` },
    ...products.map((item) => ({
      loc: `${siteUrl}/produk/${encodeURIComponent(item.slug)}`,
      lastmod: item.updated_at ? String(item.updated_at).slice(0, 10) : undefined,
    })),
  ];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (url) => `  <url><loc>${escapeXml(url.loc)}</loc>${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ""}</url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");
  writeFileSync(resolve(root, "public/sitemap.xml"), xml);
  console.log(`seo-files: sitemap.xml with ${urls.length} urls.`);
}
