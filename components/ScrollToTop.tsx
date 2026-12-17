"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * This Next.js version's <Link> default maintains scroll position between
 * navigations (like back/forward), so a visitor who was scrolled down the
 * home page lands mid-page on the next page. This restores the classic
 * behavior: every route change opens at the top.
 *
 * Guard: when the destination has a #hash (e.g. "/#markets" from the
 * how-it-works page), the native anchor scroll is left alone.
 *
 * `behavior: "instant"` bypasses the site's CSS smooth scrolling so page
 * changes jump cleanly to the top instead of animating from the old
 * position.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
