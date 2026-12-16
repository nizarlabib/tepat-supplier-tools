const LABELS: Record<string, string> = {
  shopee: "Shopee",
  tokopedia: "Tokopedia",
  tiktok: "TikTok Shop",
  lazada: "Lazada",
  lainnya: "Marketplace lain",
};

export function marketplaceLabel(name: string): string {
  return LABELS[name] ?? "Marketplace";
}
