import { useEffect, useState } from "react";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductDetail } from "./pages/ProductDetail";
import { CatalogProvider } from "./lib/catalog";

type Route = { page: "home" } | { page: "catalog" } | { page: "product"; slug: string };

function readRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, "");
  const hash = window.location.hash.replace(/\/+$/, "");
  if (path === "/produk" || hash === "#/produk") return { page: "catalog" };
  const match = /^\/produk\/([^/]+)$/.exec(path);
  if (match) return { page: "product", slug: decodeURIComponent(match[1]) };
  return { page: "home" };
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute);

  useEffect(() => {
    // Hydration is over; sections that appear from now on may animate again.
    window.__HYDRATING__ = false;

    const handleLocationChange = () => setRoute(readRoute());

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);

    // Internal links change the page without a full reload.
    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = (e.target as HTMLElement).closest("a");
      if (!target || target.target === "_blank") return;

      const href = target.getAttribute("href");
      if (!href) return;

      if (href === "/produk" || href.startsWith("/produk/") || href.startsWith("/produk?")) {
        e.preventDefault();
        window.history.pushState({}, "", href);
        setRoute(readRoute());
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      if (href === "/" || href === "/#home") {
        e.preventDefault();
        window.history.pushState({}, "", "/");
        setRoute({ page: "home" });
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      // From the catalogue or a product back to a home section: /#kondisi, /#kontak, ...
      if (href.startsWith("/#")) {
        e.preventDefault();
        const sectionId = href.slice(2);
        window.history.pushState({}, "", href);
        setRoute({ page: "home" });
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }, 50);
      }
    };

    document.addEventListener("click", handleLinkClick);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
      document.removeEventListener("click", handleLinkClick);
    };
  }, []);

  return (
    <CatalogProvider
      initialProducts={window.__SEED_PRODUCT__ ? [window.__SEED_PRODUCT__] : undefined}
      seed={window.__SEED_CATALOG__}
    >
      {route.page === "product" ? (
        <ProductDetail key={route.slug} slug={route.slug} />
      ) : route.page === "catalog" ? (
        <Catalog />
      ) : (
        <Home />
      )}
    </CatalogProvider>
  );
}

export default App;
