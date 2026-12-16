import { site } from "../data/site";
import type { Product } from "../types/product";

/** WhatsApp link that already names the item, so the shop knows what is asked. */
export function productWhatsappHref(product: Product): string {
  const sku = product.sku ? `, kode ${product.sku}` : "";
  const text = `Halo Tepat Supplier Tools, saya ingin menanyakan stok ${product.name} (${product.condition.toLowerCase()}${sku}).`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
