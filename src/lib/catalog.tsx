import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { fetchCategories, fetchProducts } from "./api";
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

interface Loaded {
  products: Product[];
  categories: ProductCategoryInfo[];
}

async function load(): Promise<Loaded> {
  const [rawProducts, rawCategories] = await Promise.all([fetchProducts(), fetchCategories()]);
  // Array.prototype.sort is stable: the API's newest-first order survives inside each group.
  const products = [...rawProducts].sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0));
  const categories = rawCategories
    .map((category) => ({ ...category, count: products.filter((item) => item.category === category.name).length }))
    .filter((category) => category.count > 0);
  return { products, categories };
}

/**
 * `initialProducts` is what a prerendered page already knows (its own product). It is shown at once
 * while the status stays "loading", so only the product page uses it; lists wait for the full catalogue.
 */
export function CatalogProvider({
  children,
  initialProducts = [],
}: {
  children: ReactNode;
  initialProducts?: Product[];
}) {
  const [status, setStatus] = useState<Status>("loading");
  const [data, setData] = useState<Loaded>({ products: initialProducts, categories: [] });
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
          setStatus("error");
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
