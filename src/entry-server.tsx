import { renderToString } from "react-dom/server";
import { ProductDetail } from "./pages/ProductDetail";
import { CatalogProvider } from "./lib/catalog";
import type { Product } from "./types/product";

export { buildProductSeo } from "./lib/productSeo";

/** Markup of one product page, with only that product known. Mirrors what the browser renders first. */
export function renderProduct(product: Product): string {
  return renderToString(
    <CatalogProvider initialProducts={[product]}>
      <ProductDetail slug={product.slug} />
    </CatalogProvider>,
  );
}
