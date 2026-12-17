import { ensureAnalyticsSchema } from "../_shared/analytics";
import { json, readJsonObject, sameOriginRequest } from "../_shared/http";
import type { PagesFunction } from "../_shared/types";

const SLUG_RE = /^[\p{L}\p{N}-]{2,120}$/u;

function normalizePath(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let path = raw.trim().split(/[?#]/)[0] ?? "";
  if (!path.startsWith("/")) return null;
  if (path.length > 1) path = path.replace(/\/+$/, "");
  if (path.length > 160) path = path.slice(0, 160);
  if (path === "/admin" || path.startsWith("/admin/") || path.startsWith("/api/")) {
    return null;
  }
  return path || "/";
}

function normalizeLocale(raw: unknown): "ar" | "fr" | "en" {
  return raw === "fr" || raw === "en" ? raw : "ar";
}

function normalizeSlug(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "read") return null;
  return SLUG_RE.test(trimmed) ? trimmed : null;
}

export const onRequestPost: PagesFunction = async ({ request, env }) => {
  if (!sameOriginRequest(request)) {
    return json({ ok: false }, 403);
  }

  // Gracefully no-op when D1 is not yet bound so public pages never error.
  if (!env.DB) {
    return json({ ok: true, tracked: false });
  }

  const body = await readJsonObject(request, 4_000);
  if (!body) {
    return json({ ok: false }, 400);
  }

  const path = normalizePath(body.path);
  if (!path) {
    return json({ ok: true, tracked: false });
  }

  const locale = normalizeLocale(body.locale);
  const articleSlug = normalizeSlug(body.articleSlug);
  const isNewDailyVisit = body.isNewDailyVisit === true ? 1 : 0;

  const nowIso = new Date().toISOString();
  const day = nowIso.slice(0, 10);

  const trackedPath =
    articleSlug && (path === "/blog/read" || path === "/fr/blog/read" || path === "/en/blog/read")
      ? `${locale === "ar" ? "" : `/${locale}`}/blog/${articleSlug}`
      : path;

  try {
    await ensureAnalyticsSchema(env.DB);

    const statements = [
      env.DB.prepare(
        `INSERT INTO site_daily_stats (day, views, unique_visitors)
         VALUES (?, 1, ?)
         ON CONFLICT(day) DO UPDATE SET
           views = views + 1,
           unique_visitors = unique_visitors + excluded.unique_visitors`
      ).bind(day, isNewDailyVisit),

      env.DB.prepare(
        `INSERT INTO page_daily_stats (day, path, locale, views)
         VALUES (?, ?, ?, 1)
         ON CONFLICT(day, path) DO UPDATE SET
           views = views + 1`
      ).bind(day, trackedPath, locale),
    ];

    if (articleSlug) {
      const arInc = locale === "ar" ? 1 : 0;
      const frInc = locale === "fr" ? 1 : 0;
      const enInc = locale === "en" ? 1 : 0;
      statements.push(
        env.DB.prepare(
          `INSERT INTO article_stats (slug, total_views, ar_views, fr_views, en_views, last_viewed_at)
           VALUES (?, 1, ?, ?, ?, ?)
           ON CONFLICT(slug) DO UPDATE SET
             total_views = total_views + 1,
             ar_views = ar_views + excluded.ar_views,
             fr_views = fr_views + excluded.fr_views,
             en_views = en_views + excluded.en_views,
             last_viewed_at = excluded.last_viewed_at`
        ).bind(articleSlug, arInc, frInc, enInc, nowIso)
      );
    }

    await env.DB.batch(statements);
    return json({ ok: true, tracked: true });
  } catch (error) {
    console.error("[pages-api] failed to track page view", error);
    return json({ ok: false }, 500);
  }
};
