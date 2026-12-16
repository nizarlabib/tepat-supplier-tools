export type ProductCondition = "Baru" | "Bekas";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand?: string;
  category: string;
  description: string;
  image: string;
  alt?: string;
  condition: ProductCondition;
  /** Key sizes first: the card shows the first three. */
  specs: ProductSpec[];
  /** Price in IDR; null means "ask for the price". */
  price: number | null;
  isDemo: boolean;
}

export interface ProductCategoryInfo {
  id: string;
  name: string;
  description: string;
}
