import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Per-page lastModified dates. When a page's content changes, bump its date
 * here so crawlers re-visit the right pages. Legal pages (/privacy, /terms,
 * /risk, /cookies) are noindex, so they are intentionally left out.
 */
const pages = [
  { url: "", date: "2026-10-28" },
  { url: "/product", date: "2026-10-22" },
  { url: "/how-it-works", date: "2026-10-22" },
  { url: "/solid-warrenture-review", date: "2026-10-21" },
  { url: "/about", date: "2026-10-22" },
  { url: "/contact", date: "2026-10-22" },
  { url: "/register", date: "2026-10-01" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${siteUrl}${p.url}`,
    lastModified: new Date(p.date),
  }));
}
