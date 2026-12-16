import { useEffect } from "react";

export interface SeoOptions {
  title: string;
  description: string;
  /** Path of the page itself, for example "/produk/mata-bor-8mm". */
  path: string;
  /** Path that search engines should treat as the main copy; defaults to `path`. */
  canonicalPath?: string;
  /** Absolute address of the share image; defaults to the site image. */
  image?: string;
  noindex?: boolean;
  jsonLd?: object[];
}

const DEFAULT_IMAGE_PATH = "/og-image.jpg";

function upsertMeta(attribute: "name" | "property", key: string, content: string): () => void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  const created = !element;
  const previous = element?.getAttribute("content") ?? null;

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);

  return () => {
    if (created) {
      element.remove();
    } else if (previous !== null) {
      element.setAttribute("content", previous);
    }
  };
}

/** Writes the page's title, description, address, and structured data into the head. Returns an undo function. */
export function applySeo(options: SeoOptions): () => void {
  const origin = window.location.origin;
  const url = `${origin}${options.path}`;
  const canonical = `${origin}${options.canonicalPath ?? options.path}`;
  const image = options.image ?? `${origin}${DEFAULT_IMAGE_PATH}`;
  const undo: Array<() => void> = [];

  const previousTitle = document.title;
  document.title = options.title;
  undo.push(() => {
    document.title = previousTitle;
  });

  undo.push(upsertMeta("name", "description", options.description));
  undo.push(upsertMeta("property", "og:title", options.title));
  undo.push(upsertMeta("property", "og:description", options.description));
  undo.push(upsertMeta("property", "og:url", url));
  undo.push(upsertMeta("property", "og:image", image));
  undo.push(upsertMeta("name", "twitter:title", options.title));
  undo.push(upsertMeta("name", "twitter:description", options.description));
  undo.push(upsertMeta("name", "twitter:image", image));
  if (options.noindex) {
    undo.push(upsertMeta("name", "robots", "noindex,follow"));
  }

  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const linkCreated = !link;
  const previousHref = link?.getAttribute("href") ?? null;
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = canonical;
  undo.push(() => {
    if (linkCreated) {
      link.remove();
    } else if (previousHref !== null) {
      link.setAttribute("href", previousHref);
    }
  });

  // The page written at build time carries its own copy; keep a single one.
  document.head.querySelectorAll("script[data-prerendered]").forEach((element) => element.remove());

  (options.jsonLd ?? []).forEach((data) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    undo.push(() => script.remove());
  });

  return () => undo.reverse().forEach((fn) => fn());
}

/** Applies the options while the page is shown. Pass null to leave the head alone (for example while loading). */
export function usePageSeo(options: SeoOptions | null): void {
  const serialized = options ? JSON.stringify(options) : "";

  useEffect(() => {
    if (!serialized) {
      return undefined;
    }
    return applySeo(JSON.parse(serialized) as SeoOptions);
  }, [serialized]);
}

/** First `max` characters of the text on a word boundary, with an ellipsis when cut. */
export function clip(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) {
    return clean;
  }
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ") > max * 0.6 ? cut.lastIndexOf(" ") : cut.length)}…`;
}
