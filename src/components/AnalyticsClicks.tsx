"use client";

import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;

function existingGtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  return typeof gtag === "function" ? gtag : null;
}

function safeLinkUrl(href: string) {
  const cut = href.search(/[?#]/);
  return cut === -1 ? href : href.slice(0, cut);
}

function isQuoteLink(href: string) {
  try {
    const url = new URL(href, window.location.origin);
    if (url.origin !== window.location.origin) return false;
    const path = url.pathname.replace(/\/$/, "") || "/";
    return path === "/contact" || url.hash === "#quote";
  } catch {
    return false;
  }
}

/**
 * Quote, phone, and email click events. They fire only when gtag already
 * exists. This component does not load Google Analytics or a measurement ID.
 */
export function AnalyticsClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href) return;

      const gtag = existingGtag();
      if (!gtag) return;

      if (href.startsWith("tel:")) {
        gtag("event", "phone_click", { link_url: safeLinkUrl(href) });
        return;
      }
      if (href.startsWith("mailto:")) {
        gtag("event", "email_click", { link_url: safeLinkUrl(href) });
        return;
      }
      if (isQuoteLink(href)) {
        gtag("event", "quote_click", { link_url: safeLinkUrl(href) });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
