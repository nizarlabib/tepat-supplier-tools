// After `vite build` and `vite build --ssr`: writes the home page (dist/index.html) and one page per active
// product (dist/produk/<slug>/index.html), each with its own title, description, address, structured data,
// and page content already in the HTML. The browser then brings that markup to life (see src/main.tsx).
// If the product list cannot be read, nothing is written and the site still works as a single-page app.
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

async function getJson(path) {
  const response = await fetch(`${apiBase}${path}`, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${path}`);
  return response.json();
}

// Raw answers; src/entry-server.tsx turns them into the same catalogue the browser builds.
async function fetchRaw() {
  const products = [];
  for (let page = 1; page <= 40; page += 1) {
    const body = await getJson(`/products?page=${page}&per_page=50`);
    products.push(...(body.data.products ?? []));
    if (page >= body.page.total_page) break;
  }
  const categories = (await getJson("/categories")).data.categories ?? [];
  return { products, categories };
}

function setMeta(html, key, value) {
  const pattern = new RegExp(`<meta\\s+(?:name|property)="${key}"\\s+content="[^"]*"\\s*/>`);
  const tag = (attribute) => `<meta ${attribute}="${key}" content="${escapeAttr(value)}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, (match) => tag(match.includes('property="') ? "property" : "name"));
  }
  return html.replace("</head>", `    ${tag(key.startsWith("og:") ? "property" : "name")}\n  </head>`);
}

function buildPage(template, { seo, markup, seedScript, ogType }) {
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
  html = setMeta(html, "og:type", ogType);

  const extra = [];
  if (origin) {
    extra.push(`<meta property="og:url" content="${escapeAttr(url)}" />`);
    extra.push(`<link rel="canonical" href="${escapeAttr(`${origin}${seo.canonicalPath ?? seo.path}`)}" />`);
  }
  (seo.jsonLd ?? []).forEach((data) => {
    extra.push(`<script type="application/ld+json" data-prerendered>${scriptJson(data)}</script>`);
  });
  extra.push(`<script>${seedScript}</script>`);

  return html
    .replace("</head>", `    ${extra.join("\n    ")}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root" data-path="${escapeAttr(seo.path)}">${markup}</div>`);
}

let raw;
try {
  raw = await fetchRaw();
} catch (error) {
  console.warn(`prerender: product list unavailable (${error.message}); no pages written.`);
  process.exit(0);
}

const template = readFileSync(resolve(root, "dist/index.html"), "utf8");
if (template.includes("data-prerendered") || template.includes('id="root" data-path')) {
  throw new Error("dist/index.html is already prerendered; run vite build first.");
}
const { prepareCatalog, renderHome, renderProduct, buildHomeSeo, buildProductSeo } = await import(
  pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href
);

const catalog = prepareCatalog(raw.products, raw.categories);
if (catalog.products.length === 0) {
  console.warn("prerender: the API returned no products; no pages written.");
  process.exit(0);
}

let written = 0;
for (const product of catalog.products) {
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(product.slug)) {
    console.warn(`prerender: skipped unusual slug "${product.slug}"`);
    continue;
  }
  const html = buildPage(template, {
    seo: buildProductSeo(product, siteUrl),
    markup: renderProduct(product),
    seedScript: `window.__SEED_PRODUCT__=${scriptJson(product)}`,
    ogType: "product",
  });
  const dir = resolve(root, "dist/produk", product.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "index.html"), html);
  written += 1;
}

// Written last: the product pages above are cut from the plain template.
writeFileSync(
  resolve(root, "dist/index.html"),
  buildPage(template, {
    seo: buildHomeSeo(siteUrl),
    markup: renderHome(catalog),
    seedScript: `window.__SEED_CATALOG__=${scriptJson(catalog)}`,
    ogType: "website",
  }),
);
console.log(`prerender: home page and ${written} product pages written.`);
