import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchCategories, fetchProducts } from "./api";
import { buildCatalog, type CatalogData } from "./catalogData";
import type { Product, ProductCategoryInfo } from "../types/product";

type Status = "loading" | "ready" | "error";

interface Catalog {
  status: Status;
  /** In stock first, newest first within each group. */
  products: Product[];
  /** Only categories that have at least one active product. */
  categories: ProductCategoryInfo[];
  reload: () => void;
}

const CatalogContext = createContext<Catalog | null>(null);

async function load(): Promise<CatalogData> {
  const [rawProducts, rawCategories] = await Promise.all([fetchProducts(), fetchCategories()]);
  return buildCatalog(rawProducts, rawCategories);
}

/**
 * What a prerendered page already knows:
 * - `seed`: the whole catalogue (home page). It counts as loaded; the fresh list is still fetched and swapped in.
 * - `initialProducts`: only the page's own product (product page). The status stays "loading", so lists wait.
 */
export function CatalogProvider({
  children,
  initialProducts = [],
  seed,
}: {
  children: ReactNode;
  initialProducts?: Product[];
  seed?: CatalogData;
}) {
  const [status, setStatus] = useState<Status>(seed ? "ready" : "loading");
  const [data, setData] = useState<CatalogData>(seed ?? { products: initialProducts, categories: [] });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    load().then(
      (result) => {
        if (!cancelled) {
          setData(result);
          setStatus("ready");
        }
      },
      () => {
        if (!cancelled) {
          // A failed refresh keeps showing the list the page came with.
          setStatus((current) => (current === "ready" ? current : "error"));
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const reload = useCallback(() => {
    setStatus("loading");
    setAttempt((current) => current + 1);
  }, []);

  const value = useMemo<Catalog>(() => ({ status, ...data, reload }), [status, data, reload]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCatalog(): Catalog {
  const value = useContext(CatalogContext);
  if (!value) {
    throw new Error("useCatalog must be used inside CatalogProvider");
  }
  return value;
}
