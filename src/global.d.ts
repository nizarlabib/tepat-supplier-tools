import type { Product } from "./types/product";
import type { CatalogData } from "./lib/catalogData";

declare global {
  interface Window {
    /** The one product a prerendered product page was written for. */
    __SEED_PRODUCT__?: Product;
    /** The whole catalogue a prerendered home page was written with. */
    __SEED_CATALOG__?: CatalogData;
    /** True from the start of hydrating a prerendered page until the app has mounted. */
    __HYDRATING__?: boolean;
  }
}

export {};
