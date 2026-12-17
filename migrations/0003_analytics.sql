-- Cloudflare D1 schema for privacy-friendly site & per-article visitor statistics.
CREATE TABLE IF NOT EXISTS site_daily_stats (
  day TEXT PRIMARY KEY,
  views INTEGER NOT NULL DEFAULT 0,
  unique_visitors INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS page_daily_stats (
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  locale TEXT NOT NULL DEFAULT 'ar',
  views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, path)
);

CREATE TABLE IF NOT EXISTS article_stats (
  slug TEXT PRIMARY KEY,
  total_views INTEGER NOT NULL DEFAULT 0,
  ar_views INTEGER NOT NULL DEFAULT 0,
  fr_views INTEGER NOT NULL DEFAULT 0,
  en_views INTEGER NOT NULL DEFAULT 0,
  last_viewed_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS page_daily_stats_day_idx
  ON page_daily_stats (day DESC);
CREATE INDEX IF NOT EXISTS article_stats_views_idx
  ON article_stats (total_views DESC);
