// After `vite build` and `vite build --ssr`: writes dist/produk/<slug>/index.html for every active product,
// with the product's own title, description, address, structured data, and page content already in the HTML.
// The browser then brings that markup to life (see src/main.tsx). If the product list cannot be read,
// no page is written and the site still works as a normal single-page app.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const root = resolve(import.meta.dirname, "..");
const env = { ...loadEnv("production", root, ""), ...process.env };
const siteUrl = (env.VITE_SITE_URL || "").replace(/\/$/, "");
const apiBase = (env.VITE_API_BASE_URL || "https://api.tepat-supplier-tools.web.id/api/v1").replace(/\/$/, "");

const escapeAttr = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeText = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const scriptJson = (value) =>
  JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

// Same mapping as src/lib/api.ts.
function toProduct(item) {
  return {
    id: item.id,
    slug: item.slug,
    sku: item.sku ?? undefined,
    name: item.name,
    brand: item.brand ?? undefined,
    category: item.category?.name ?? "Lainnya",
    description: item.description ?? "",
    image: item.images?.[0]?.url ?? item.image_url ?? "",
    alt: item.image_alt || item.name,
    images: (item.images ?? []).map((photo) => ({ url: photo.url, alt: photo.alt || item.name })),
    weightGram: item.weight_gram,
    minOrder: item.min_order,
    condition: item.condition === "bekas" ? "Bekas" : "Baru",
    specs: (item.specifications ?? []).map((spec) => ({ label: spec.name, value: spec.value })),
    price: item.price,
    stock: item.stock,
    unit: item.unit,
  };
}

async function fetchProducts() {
  const products = [];
  for (let page = 1; page <= 40; page += 1) {
    const response = await fetch(`${apiBase}/products?page=${page}&per_page=50`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    products.push(...(body.data.products ?? []).map(toProduct));
    if (page >= body.page.total_page) break;
  }
  return products;
}

function setMeta(html, key, value) {
  const pattern = new RegExp(`<meta\\s+(?:name|property)="${key}"\\s+content="[^"]*"\\s*/>`);
  const tag = (attribute) => `<meta ${attribute}="${key}" content="${escapeAttr(value)}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, (match) => tag(match.includes('property="') ? "property" : "name"));
  }
  return html.replace("</head>", `    ${tag(key.startsWith("og:") ? "property" : "name")}\n  </head>`);
}

function buildPage(template, product, seo, markup) {
  const origin = siteUrl;
  const url = `${origin}${seo.path}`;
  const image = seo.image ?? `${origin}/og-image.jpg`;

  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeText(seo.title)}</title>`)
    .replace(/<link rel="canonical"[^>]*>\s*/g, "")
    .replace(/<meta property="og:url"[^>]*>\s*/g, "");

  html = setMeta(html, "description", seo.description);
  html = setMeta(html, "og:title", seo.title);
  html = setMeta(html, "og:description", seo.description);
  html = setMeta(html, "og:image", image);
  html = setMeta(html, "twitter:title", seo.title);
  html = setMeta(html, "twitter:description", seo.description);
  html = setMeta(html, "twitter:image", image);
  html = setMeta(html, "og:type", "product");

  const extra = [];
  if (origin) {
    extra.push(`<meta property="og:url" content="${escapeAttr(url)}" />`);
    extra.push(`<link rel="canonical" href="${escapeAttr(`${origin}${seo.canonicalPath ?? seo.path}`)}" />`);
  }
  (seo.jsonLd ?? []).forEach((data) => {
    extra.push(`<script type="application/ld+json" data-prerendered>${scriptJson(data)}</script>`);
  });
  extra.push(`<script>window.__SEED_PRODUCT__=${scriptJson(product)}</script>`);

  return html
    .replace("</head>", `    ${extra.join("\n    ")}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

let products;
try {
  products = await fetchProducts();
} catch (error) {
  console.warn(`prerender: product list unavailable (${error.message}); no product pages written.`);
  process.exit(0);
}

const template = readFileSync(resolve(root, "dist/index.html"), "utf8");
const { renderProduct, buildProductSeo } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href);

let written = 0;
for (const product of products) {
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(product.slug)) {
    console.warn(`prerender: skipped unusual slug "${product.slug}"`);
    continue;
  }
  const seo = buildProductSeo(product, siteUrl);
  const html = buildPage(template, product, seo, renderProduct(product));
  const dir = resolve(root, "dist/produk", product.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "index.html"), html);
  written += 1;
}
console.log(`prerender: ${written} product pages written.`);
