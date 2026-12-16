import type { Product, ProductCategoryInfo } from "../types/product";

export interface CatalogData {
  products: Product[];
  categories: ProductCategoryInfo[];
}

/**
 * Orders products (in stock first, the API's newest-first order kept inside each group) and keeps
 * only the categories that have at least one product, each with its count.
 */
export function buildCatalog(
  rawProducts: Product[],
  rawCategories: Omit<ProductCategoryInfo, "count">[],
): CatalogData {
  // Array.prototype.sort is stable.
  const products = [...rawProducts].sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0));
  const categories = rawCategories
    .map((category) => ({ ...category, count: products.filter((item) => item.category === category.name).length }))
    .filter((category) => category.count > 0);
  return { products, categories };
}
