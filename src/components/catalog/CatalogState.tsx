import { RefreshCw } from "lucide-react";
import { whatsappHref } from "../../data/site";
import { useCatalog } from "../../lib/catalog";

/** A grid of grey placeholders while the catalogue loads. */
export function ProductSkeletons({ count = 8 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="border border-steel-grey bg-white">
          <div className="aspect-square animate-pulse bg-light-grey" />
          <div className="space-y-2 border-t border-steel-grey p-4">
            <div className="h-3 w-1/3 animate-pulse bg-light-grey" />
            <div className="h-4 w-4/5 animate-pulse bg-light-grey" />
            <div className="h-3 w-full animate-pulse bg-light-grey" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CatalogError() {
  const { reload } = useCatalog();
  return (
    <div role="alert" className="border border-graphite bg-white px-6 py-12 text-center">
      <p className="font-display text-lg font-bold text-graphite">Daftar barang belum bisa dimuat</p>
      <p className="mx-auto mt-2 max-w-[46ch] text-[15px] leading-7 text-graphite/65">
        Periksa koneksi internet lalu coba lagi. Anda juga bisa menanyakan barang langsung lewat WhatsApp.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reload}
          className="inline-flex min-h-11 items-center gap-2 bg-signal px-5 text-sm font-semibold text-white hover:bg-signal-dark"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Coba lagi
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center border border-graphite px-5 text-sm font-semibold text-graphite hover:bg-graphite hover:text-white"
        >
          Tanya lewat WhatsApp
        </a>
      </div>
    </div>
  );
}
