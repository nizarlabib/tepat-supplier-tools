import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Container } from "../components/common/Container";
import { ProductCard } from "../components/catalog/ProductCard";
import { CatalogError, ProductSkeletons } from "../components/catalog/CatalogState";
import { useCatalog } from "../lib/catalog";
import { clip, usePageSeo } from "../lib/seo";
import type { ProductCondition } from "../types/product";

const PAGE_SIZE = 12;
const SEARCH_DEBOUNCE_MS = 300;
const ALL = "Semua";
const CONDITIONS: ReadonlyArray<typeof ALL | ProductCondition> = [ALL, "Baru", "Bekas"];
type Sort = "terbaru" | "nama";

function readParams() {
  const params = new URLSearchParams(window.location.search);
  const condition = params.get("kondisi");
  return {
    q: params.get("q") ?? "",
    category: params.get("kategori") ?? ALL,
    condition: CONDITIONS.find((item) => item === condition) ?? ALL,
    sort: params.get("urut") === "nama" ? ("nama" as Sort) : ("terbaru" as Sort),
  };
}

function Segment({
  label,
  options,
  value,
  onChange,
  counts,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (next: string) => void;
  counts?: Record<string, number>;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`inline-flex min-h-10 items-center gap-2 border px-3.5 text-sm font-medium transition-colors ${
              active
                ? "border-graphite bg-graphite text-white"
                : "border-steel-grey bg-white text-graphite hover:border-graphite"
            }`}
          >
            {option}
            {counts ? (
              <span className={`tabular-nums ${active ? "text-white/60" : "text-graphite/50"}`}>
                {counts[option] ?? 0}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function Catalog() {
  const { status, products, categories } = useCatalog();
  const [initial] = useState(readParams);
  const [searchInput, setSearchInput] = useState(initial.q);
  const [query, setQuery] = useState(initial.q);
  const [category, setCategory] = useState<string>(initial.category);
  const [condition, setCondition] = useState<string>(initial.condition);
  const [sort, setSort] = useState<Sort>(initial.sort);
  const [page, setPage] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  usePageSeo({
    title:
      category !== ALL
        ? `${clip(category, 40)}, barang tersedia | Tepat Supplier Tools`
        : "Barang tersedia | Tepat Supplier Tools",
    description:
      category !== ALL
        ? `${category} baru dan bekas dengan ukuran dan kondisi tertera. Tanyakan stok lewat WhatsApp.`
        : "Mata bor, hand tap, tap mesin, end mill, reamer, dan insert widia baru dan bekas. Cari dari ukuran atau nama, tanya stok lewat WhatsApp.",
    path: "/produk",
    canonicalPath: "/produk",
    // Search results are not pages worth indexing; the plain list is.
    noindex: query.trim() !== "" || category !== ALL || condition !== ALL || sort !== "terbaru",
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setQuery(searchInput);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  // Keep the filters in the address so a result can be shared or reopened.
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== ALL) params.set("kategori", category);
    if (condition !== ALL) params.set("kondisi", condition);
    if (sort !== "terbaru") params.set("urut", sort);
    const search = params.toString();
    window.history.replaceState({}, "", `/produk${search ? `?${search}` : ""}`);
  }, [query, category, condition, sort]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { [ALL]: products.length };
    categories.forEach((item) => {
      counts[item.name] = item.count;
    });
    return counts;
  }, [products, categories]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = products.filter((item) => {
      if (category !== ALL && item.category !== category) return false;
      if (condition !== ALL && item.condition !== condition) return false;
      if (!term) return true;
      const haystack = [
        item.name,
        item.brand ?? "",
        item.description,
        item.sku ?? "",
        item.category,
        ...item.specs.map((spec) => spec.value),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
    return sort === "nama" ? [...result].sort((a, b) => a.name.localeCompare(b.name, "id")) : result;
  }, [products, query, category, condition, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const activePage = Math.min(page, totalPages);
  const visible = filtered.slice((activePage - 1) * PAGE_SIZE, activePage * PAGE_SIZE);
  const filtering = query.trim() !== "" || category !== ALL || condition !== ALL;

  const reset = () => {
    setSearchInput("");
    setQuery("");
    setCategory(ALL);
    setCondition(ALL);
    setPage(1);
  };

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="bg-light-grey">
          <Container className="pb-8 pt-10 sm:pt-14">
            <h1 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold tracking-[-0.035em] text-graphite">
              Barang tersedia
            </h1>
            <p className="mt-3 max-w-[56ch] text-base leading-7 text-graphite/65">
              Cari dari ukuran atau nama. Kondisi dan spesifikasi tertera di setiap barang.
            </p>

            <div className="mt-8 flex border border-graphite bg-white focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-signal">
              <label htmlFor="catalog-search" className="sr-only">
                Cari barang
              </label>
              <Search className="ml-4 size-5 self-center text-graphite/50" aria-hidden="true" />
              <input
                id="catalog-search"
                type="text"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Ukuran atau nama, misalnya 8 mm, M10, CNMG"
                className="min-w-0 flex-1 bg-transparent px-3 py-3.5 text-base text-graphite placeholder:text-graphite/40 focus:outline-none"
              />
              {searchInput ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setQuery("");
                  }}
                  aria-label="Hapus pencarian"
                  className="px-4 text-graphite/50 hover:text-graphite"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <Segment
                label="Jenis barang"
                options={[ALL, ...categories.map((item) => item.name)]}
                value={category}
                counts={categoryCounts}
                onChange={(next) => {
                  setCategory(next);
                  setPage(1);
                }}
              />
              <div className="flex flex-wrap items-center gap-3">
                <Segment
                  label="Kondisi"
                  options={CONDITIONS}
                  value={condition}
                  onChange={(next) => {
                    setCondition(next);
                    setPage(1);
                  }}
                />
                <label className="flex items-center gap-2 text-sm text-graphite/70">
                  Urutkan
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value === "nama" ? "nama" : "terbaru")}
                    className="min-h-10 border border-steel-grey bg-white px-3 text-sm font-medium text-graphite"
                  >
                    <option value="terbaru">Terbaru</option>
                    <option value="nama">Nama A–Z</option>
                  </select>
                </label>
              </div>
            </div>
          </Container>
          <div className="ruler" aria-hidden="true" />
        </section>

        <section className="py-10 sm:py-12">
          <Container>
            <p className="text-sm text-graphite/65" aria-live="polite">
              {status === "loading"
                ? "Memuat barang"
                : status === "error"
                  ? ""
                  : filtered.length === 0
                    ? "Tidak ada barang yang cocok"
                    : `${filtered.length} barang${filtering ? " cocok" : ""}`}
            </p>

            {status === "loading" ? (
              <div className="mt-5">
                <ProductSkeletons count={PAGE_SIZE} />
              </div>
            ) : status === "error" ? (
              <div className="mt-5">
                <CatalogError />
              </div>
            ) : visible.length > 0 ? (
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                {visible.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 border border-dashed border-steel-grey px-6 py-14 text-center">
                <p className="font-display text-lg font-bold text-graphite">
                  Belum ada barang dengan filter ini
                </p>
                <p className="mx-auto mt-2 max-w-[44ch] text-[15px] leading-7 text-graphite/65">
                  Coba ukuran lain atau hapus filter. Barang yang Anda cari mungkin ada di
                  gudang, tanyakan lewat WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-6 min-h-11 border border-graphite px-5 text-sm font-semibold text-graphite hover:bg-graphite hover:text-white"
                >
                  Hapus semua filter
                </button>
              </div>
            )}

            {totalPages > 1 ? (
              <nav aria-label="Halaman" className="mt-10 flex items-center justify-between border-t border-steel-grey pt-6">
                <button
                  type="button"
                  disabled={activePage === 1}
                  onClick={() => setPage(activePage - 1)}
                  className="inline-flex min-h-10 items-center gap-1 border border-steel-grey bg-white px-3 text-sm font-medium disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" /> Sebelumnya
                </button>
                <span className="text-sm tabular-nums text-graphite/65">
                  Halaman {activePage} dari {totalPages}
                </span>
                <button
                  type="button"
                  disabled={activePage === totalPages}
                  onClick={() => setPage(activePage + 1)}
                  className="inline-flex min-h-10 items-center gap-1 border border-steel-grey bg-white px-3 text-sm font-medium disabled:opacity-40"
                >
                  Berikutnya <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </nav>
            ) : null}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
