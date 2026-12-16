export type ProductCondition = "Baru" | "Bekas";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface MarketplaceLink {
  /** shopee, tokopedia, tiktok, lazada, or lainnya. */
  name: string;
  /** The product's page there; an https address. */
  url: string;
}

export interface Product {
  id: string;
  slug: string;
  sku?: string;
  name: string;
  brand?: string;
  category: string;
  description: string;
  /** Main photo; empty when the product has none. */
  image: string;
  alt?: string;
  /** Every photo, main one first. */
  images: { url: string; alt: string }[];
  weightGram: number | null;
  minOrder: number;
  condition: ProductCondition;
  /** In the order the owner wrote them; the card shows the first three. */
  specs: ProductSpec[];
  /** Price in IDR; null means "ask for the price". */
  price: number | null;
  stock: number;
  unit: string;
  /** Where the product is also sold; empty when it is not listed anywhere. */
  marketplaces: MarketplaceLink[];
}

export interface ProductCategoryInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  /** Active products in it. */
  count: number;
}
