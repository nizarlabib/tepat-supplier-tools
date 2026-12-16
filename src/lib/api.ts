import type { Product, ProductCategoryInfo } from "../types/product";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://api.tepat-supplier-tools.web.id/api/v1"
).replace(/\/$/, "");

/** The API caps a page at 50 items. */
const PER_PAGE = 50;
/** Guard against a runaway loop if the API misreports the page count. */
const MAX_PAGES = 40;

interface ApiSpec {
  name: string;
  value: string;
}
export interface ApiProduct {
  id: string;
  slug: string;
  sku: string | null;
  name: string;
  brand: string | null;
  category: { name: string } | null;
  description: string | null;
  image_url: string | null;
  image_alt: string | null;
  images: { url: string; alt: string }[] | null;
  condition: string;
  specifications: ApiSpec[] | null;
  price: number | null;
  stock: number;
  unit: string;
  min_order: number;
  weight_gram: number | null;
  /** Absent until the API that serves it is deployed. */
  marketplace_urls?: { name: string; url: string }[] | null;
}
export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  sort_order: number;
}
interface Paged<T> {
  data: T;
  page: { total_page: number };
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { headers: { Accept: "application/json" } });
  if (!response.ok) {
    throw new Error(`Permintaan gagal (${response.status})`);
  }
  return (await response.json()) as T;
}

export function toProduct(item: ApiProduct): Product {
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
    marketplaces: (item.marketplace_urls ?? []).filter((link) => link.url.startsWith("https://")),
  };
}

/** Every active product, newest first (the API's own order). */
export async function fetchProducts(): Promise<Product[]> {
  const all: Product[] = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const result = await getJson<Paged<{ products: ApiProduct[] }>>(
      `/products?page=${page}&per_page=${PER_PAGE}`,
    );
    all.push(...(result.data.products ?? []).map(toProduct));
    if (page >= result.page.total_page) {
      break;
    }
  }
  return all;
}

export function toCategories(items: ApiCategory[]): Omit<ProductCategoryInfo, "count">[] {
  return items
    .filter((item) => item.is_active)
    .sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name, "id"))
    .map((item) => ({ id: item.id, name: item.name, slug: item.slug, description: item.description ?? "" }));
}

export async function fetchCategories(): Promise<Omit<ProductCategoryInfo, "count">[]> {
  const result = await getJson<{ data: { categories: ApiCategory[] } }>("/categories");
  return toCategories(result.data.categories ?? []);
}
