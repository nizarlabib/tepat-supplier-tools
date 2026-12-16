import { renderToString } from "react-dom/server";
import { Home } from "./pages/Home";
import { ProductDetail } from "./pages/ProductDetail";
import { CatalogProvider } from "./lib/catalog";
import { toCategories, toProduct, type ApiCategory, type ApiProduct } from "./lib/api";
import { buildCatalog, type CatalogData } from "./lib/catalogData";
import type { Product } from "./types/product";

export { buildHomeSeo } from "./lib/homeSeo";
export { buildProductSeo } from "./lib/productSeo";

/** The same catalogue the browser builds from the API's answer, so both sides agree. */
export function prepareCatalog(rawProducts: ApiProduct[], rawCategories: ApiCategory[]): CatalogData {
  return buildCatalog(rawProducts.map(toProduct), toCategories(rawCategories));
}

/** Markup of the home page with the catalogue already loaded. */
export function renderHome(catalog: CatalogData): string {
  return renderToString(
    <CatalogProvider seed={catalog}>
      <Home />
    </CatalogProvider>,
  );
}

/** Markup of one product page, with only that product known. Mirrors what the browser renders first. */
export function renderProduct(product: Product): string {
  return renderToString(
    <CatalogProvider initialProducts={[product]}>
      <ProductDetail slug={product.slug} />
    </CatalogProvider>,
  );
}
