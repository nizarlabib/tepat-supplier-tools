import type { Product } from "./types/product";

declare global {
  interface Window {
    /** The one product a prerendered page was written for. */
    __SEED_PRODUCT__?: Product;
  }
}

export {};
