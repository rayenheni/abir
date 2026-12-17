"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { SiteLocale } from "@/lib/i18n";

const VISIT_DAY_KEY = "aw_visit_day";

function extractArticleSlug(pathname: string, search: string): string | null {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  if (
    cleanPath === "/blog/read" ||
    cleanPath === "/fr/blog/read" ||
    cleanPath === "/en/blog/read"
  ) {
    const slug = new URLSearchParams(search).get("slug")?.trim();
    return slug && slug !== "read" ? slug : null;
  }

  const match = /^\/(?:(fr|en)\/)?blog\/([^/]+)$/.exec(cleanPath);
  if (!match) return null;
  const slug = decodeURIComponent(match[2]);
  return slug && slug !== "read" ? slug : null;
}

function checkNewDailyVisit(today: string): boolean {
  try {
    const lastDay = window.localStorage.getItem(VISIT_DAY_KEY);
    if (lastDay === today) return false;
    window.localStorage.setItem(VISIT_DAY_KEY, today);
    return true;
  } catch {
    return false;
  }
}

export default function SiteAnalyticsTracker({
  locale = "ar",
}: {
  locale?: SiteLocale;
}) {
  const pathname = usePathname() || "/";
  const lastTrackedRef = useRef<{ key: string; at: number } | null>(null);

  useEffect(() => {
    if (pathname === "/admin" || pathname.startsWith("/admin/")) return;

    const search = typeof window !== "undefined" ? window.location.search : "";
    const trackingKey = `${pathname}${search}`;
    const now = Date.now();

    if (
      lastTrackedRef.current &&
      lastTrackedRef.current.key === trackingKey &&
      now - lastTrackedRef.current.at < 2000
    ) {
      return;
    }
    lastTrackedRef.current = { key: trackingKey, at: now };

    const today = new Date().toISOString().slice(0, 10);
    const isNewDailyVisit = checkNewDailyVisit(today);
    const articleSlug = extractArticleSlug(pathname, search);

    const payload = JSON.stringify({
      path: pathname,
      locale,
      articleSlug,
      isNewDailyVisit,
    });

    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Ignore network errors (e.g. during static `next dev` without Pages Functions).
    });
  }, [pathname, locale]);

  return null;
}
