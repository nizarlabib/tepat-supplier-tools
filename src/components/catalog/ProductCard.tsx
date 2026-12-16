import { useState } from "react";
import { MessageCircle, Package } from "lucide-react";
import { formatPrice } from "../../data/products";
import { productWhatsappHref } from "../../lib/whatsapp";
import { MarketplaceButton } from "./MarketplaceButton";
import type { Product } from "../../types/product";

const SPECS_SHOWN = 3;

export function ProductCard({ product }: { product: Product }) {
  const [imageFailed, setImageFailed] = useState(false);
  const used = product.condition === "Bekas";

  return (
    <article className="group relative flex h-full flex-col border border-steel-grey bg-white transition-colors hover:border-graphite/50">
      <div className="relative aspect-square overflow-hidden bg-white">
        {imageFailed || !product.image ? (
          <div className="flex size-full items-center justify-center text-graphite/30">
            <Package className="size-8 stroke-[1.5]" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.alt || product.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col border-t border-steel-grey p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs text-graphite/55">{product.brand ?? product.category}</p>
          <div className="flex shrink-0 items-center gap-1.5">
            {product.stock === 0 ? (
              <span className="text-[11px] font-semibold leading-none text-signal">Stok habis</span>
            ) : null}
            <span
              className={`px-2 py-1 text-[11px] font-semibold leading-none ${
                used ? "bg-graphite text-white" : "border border-graphite text-graphite"
              }`}
            >
              {product.condition}
            </span>
          </div>
        </div>
        <h3 className="mt-0.5 font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-graphite">
          <a
            href={`/produk/${product.slug}`}
            className="after:absolute after:inset-0 hover:text-signal focus-visible:outline-offset-[-2px]"
          >
            {product.name}
          </a>
        </h3>

        <dl className="mt-3 grid gap-y-2 text-[13px] leading-5 tabular-nums sm:grid-cols-[auto_1fr] sm:gap-x-4 sm:gap-y-1">
          {product.specs.slice(0, SPECS_SHOWN).map((spec) => (
            <div key={spec.label} className="flex flex-col sm:contents">
              <dt className="text-graphite/55">{spec.label}</dt>
              <dd className="line-clamp-2 font-medium text-graphite [overflow-wrap:anywhere] sm:text-right">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-col items-start gap-2 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <p
            className={`font-display text-sm font-bold tabular-nums ${
              product.price === null ? "text-graphite/55" : "text-graphite"
            }`}
          >
            {formatPrice(product.price)}
          </p>
          <a
            href={productWhatsappHref(product)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${product.stock === 0 ? "Tanya" : "Tanya stok"} ${product.name} lewat WhatsApp`}
            className="relative z-10 inline-flex min-h-9 items-center gap-1.5 border border-signal px-3 text-xs font-semibold text-signal transition-colors hover:bg-signal hover:text-white"
          >
            <MessageCircle className="size-3.5" aria-hidden="true" />
            {product.stock === 0 ? "Tanya" : "Tanya stok"}
          </a>
        </div>

        {product.marketplaces.length > 0 ? (
          <div className="mt-3 flex items-center gap-2 border-t border-steel-grey pt-3">
            <span className="text-xs text-graphite/55">Beli di</span>
            <ul className="flex flex-wrap gap-1.5">
              {product.marketplaces.map((link) => (
                <li key={link.name}>
                  <MarketplaceButton link={link} productName={product.name} variant="icon" />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
