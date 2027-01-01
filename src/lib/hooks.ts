import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

function setMeta(attribute: "name" | "property", key: string, content: string): void {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function setCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/** Set the document title, description, canonical and social metadata for a page. */
export function usePageMeta(
  title?: string,
  description?: string,
  options?: { noindex?: boolean },
): void {
  const noindex = options?.noindex ?? false;
  useEffect(() => {
    const pageTitle = title
      ? `${title} — ${SITE_NAME}`
      : `${SITE_NAME} — Have a second thought.`;
    const pageDescription = description ?? SITE_DESCRIPTION;
    document.title = pageTitle;
    setMeta("name", "description", pageDescription);
    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:description", pageDescription);
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:description", pageDescription);

    let origin = SITE_URL;
    try {
      const canonicalHref = document
        .querySelector<HTMLLinkElement>('link[rel="canonical"]')
        ?.getAttribute("href");
      if (canonicalHref) origin = new URL(canonicalHref).origin;
    } catch {
      // keep the production default
    }
    setMeta("property", "og:image", `${origin}/og.png`);
    setMeta("name", "twitter:image", `${origin}/og.png`);

    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const canonical = `${origin}${path === "/" ? "/" : path}`;
    setCanonical(canonical);
    setMeta("property", "og:url", canonical);

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex");
    } else {
      robots?.remove();
    }

    return () => {
      document.title = `${SITE_NAME} — Have a second thought.`;
      if (noindex) {
        document.head.querySelector('meta[name="robots"]')?.remove();
      }
    };
  }, [title, description, noindex]);
}

/** Copy text to the clipboard with a small execCommand fallback. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the older path
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.left = "-9999px";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function useCopy(timeoutMs = 2000): {
  copied: boolean;
  failed: boolean;
  copy: (text: string) => Promise<boolean>;
} {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string) => {
      const ok = await copyText(text);
      window.clearTimeout(timer.current);
      setCopied(ok);
      setFailed(!ok);
      timer.current = window.setTimeout(() => {
        setCopied(false);
        setFailed(false);
      }, timeoutMs);
      return ok;
    },
    [timeoutMs],
  );

  return { copied, failed, copy };
}

export function downloadText(filename: string, text: string, type = "text/markdown"): void {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Adds `.is-in` to elements as they enter the viewport. */
export function useReveal(key: string): void {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (nodes.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [key]);
}
