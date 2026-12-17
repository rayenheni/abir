import type { D1Database } from "./types";

const ensuredAnalyticsDbs = new WeakSet<D1Database>();

export async function ensureAnalyticsSchema(db: D1Database): Promise<void> {
  if (ensuredAnalyticsDbs.has(db)) return;
  try {
    await db.batch([
      db.prepare(`
        CREATE TABLE IF NOT EXISTS site_daily_stats (
          day TEXT PRIMARY KEY,
          views INTEGER NOT NULL DEFAULT 0,
          unique_visitors INTEGER NOT NULL DEFAULT 0
        )
      `),
      db.prepare(`
        CREATE TABLE IF NOT EXISTS page_daily_stats (
          day TEXT NOT NULL,
          path TEXT NOT NULL,
          locale TEXT NOT NULL DEFAULT 'ar',
          views INTEGER NOT NULL DEFAULT 0,
          PRIMARY KEY (day, path)
        )
      `),
      db.prepare(`
        CREATE TABLE IF NOT EXISTS article_stats (
          slug TEXT PRIMARY KEY,
          total_views INTEGER NOT NULL DEFAULT 0,
          ar_views INTEGER NOT NULL DEFAULT 0,
          fr_views INTEGER NOT NULL DEFAULT 0,
          en_views INTEGER NOT NULL DEFAULT 0,
          last_viewed_at TEXT NOT NULL
        )
      `),
    ]);
    ensuredAnalyticsDbs.add(db);
  } catch (error) {
    console.warn("[pages-api] analytics schema check skipped", error);
  }
}
