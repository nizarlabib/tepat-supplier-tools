import { marketplaceStores } from "../data/site";

export interface MarketplaceBrand {
  label: string;
  /** Brand color of the marketplace. */
  color: string;
  /** Letter shown when the logo is not bundled. */
  letter: string;
}

const BRANDS: Record<string, MarketplaceBrand> = {
  shopee: { label: "Shopee", color: "#ee4d2d", letter: "S" },
  tokopedia: { label: "Tokopedia", color: "#42b549", letter: "T" },
  tiktok: { label: "TikTok Shop", color: "#111111", letter: "T" },
  lazada: { label: "Lazada", color: "#0f146d", letter: "L" },
  lainnya: { label: "Marketplace lain", color: "#161b20", letter: "M" },
};

const FALLBACK: MarketplaceBrand = { label: "Marketplace", color: "#161b20", letter: "M" };

export function marketplaceBrand(name: string): MarketplaceBrand {
  return BRANDS[name] ?? FALLBACK;
}

export function marketplaceLabel(name: string): string {
  return marketplaceBrand(name).label;
}

const ORDER = ["shopee", "tokopedia", "tiktok", "lazada", "lainnya"];

/** The marketplaces the shop is on: its own stores plus any a product is listed on, always in the same order. */
export function marketplacesIn(products: { marketplaces: { name: string }[] }[]): string[] {
  const names: string[] = marketplaceStores.map((store) => store.name);
  for (const product of products) {
    for (const { name } of product.marketplaces) {
      if (!names.includes(name)) {
        names.push(name);
      }
    }
  }
  return names.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
}

/**
 * "Shopee dan Tokopedia", "Shopee, Tokopedia, dan TikTok Shop", or "marketplace" when only unnamed
 * ones are left. Empty text when there are none, so the copy that uses it can be left out.
 */
export function marketplaceNames(names: string[]): string {
  const labels = names.filter((name) => name !== "lainnya").map(marketplaceLabel);
  if (labels.length === 0) {
    return names.length > 0 ? "marketplace" : "";
  }
  if (labels.length === 1) {
    return labels[0];
  }
  return `${labels.slice(0, -1).join(", ")}${labels.length > 2 ? "," : ""} dan ${labels[labels.length - 1]}`;
}
