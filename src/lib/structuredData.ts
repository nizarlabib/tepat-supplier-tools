import { location, mapsHref, site } from "../data/site";
import type { Product } from "../types/product";

const CONDITION_URL = {
  Baru: "https://schema.org/NewCondition",
  Bekas: "https://schema.org/UsedCondition",
} as const;

export function organizationLd(origin: string): object[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Store",
      name: site.name,
      url: `${origin}/`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.addressParts.street,
        addressLocality: site.addressParts.city,
        addressRegion: site.addressParts.region,
        postalCode: site.addressParts.postalCode,
        addressCountry: site.addressParts.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: location.latitude, longitude: location.longitude },
      hasMap: mapsHref,
      openingHours: "Mo-Sa 08:00-21:00",
      logo: `${origin}/apple-touch-icon.png`,
      email: site.email,
      telephone: site.phone,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: `${origin}/`,
      potentialAction: {
        "@type": "SearchAction",
        target: `${origin}/produk?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

export function productLd(product: Product, origin: string): object[] {
  const url = `${origin}/produk/${encodeURIComponent(product.slug)}`;
  const images = product.images.length > 0 ? product.images.map((photo) => photo.url) : product.image ? [product.image] : [];

  const item: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    url,
    category: product.category,
    ...(images.length > 0 ? { image: images } : {}),
    ...(product.description ? { description: product.description } : {}),
    ...(product.sku ? { sku: product.sku } : {}),
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    ...(product.price !== null
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "IDR",
            price: product.price,
            itemCondition: CONDITION_URL[product.condition],
            availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          },
        }
      : {}),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: `${origin}/` },
      { "@type": "ListItem", position: 2, name: "Barang", item: `${origin}/produk` },
      { "@type": "ListItem", position: 3, name: product.name, item: url },
    ],
  };

  return [item, breadcrumb];
}
