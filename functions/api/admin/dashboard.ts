import { isAdminRequest } from "../../_shared/auth";
import { ensureAnalyticsSchema } from "../../_shared/analytics";
import { databaseUnavailable, json } from "../../_shared/http";
import {
  BLOG_POST_SELECT_COLUMNS,
  ensureBlogSchema,
  serializeAdminPost,
  type DatabasePost,
} from "../../_shared/posts";
import type { PagesFunction } from "../../_shared/types";

interface DatabaseInquiry {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  created_at: string;
}

interface DatabaseAppointment {
  id: number;
  name: string;
  email: string;
  phone: string;
  case_type: string;
  preferred_date: string;
  preferred_time: string;
  notes: string | null;
  status: string;
  created_at: string;
}

interface DatabaseDailyStat {
  day: string;
  views: number;
  unique_visitors: number;
}

interface DatabasePageStat {
  path: string;
  locale: string;
  views: number;
}

interface DatabaseArticleStat {
  slug: string;
  total_views: number;
  ar_views: number;
  fr_views: number;
  en_views: number;
  last_viewed_at: string;
}

interface DatabaseLocaleStat {
  locale: string;
  views: number;
}

interface DatabaseTotalStat {
  total_views: number | null;
  total_unique: number | null;
}

function isoDateDaysAgo(daysAgo: number): string {
  const date = new Date(Date.now() - daysAgo * 86_400_000);
  return date.toISOString().slice(0, 10);
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  if (!(await isAdminRequest(request, env))) {
    return json({ ok: false, error: "غير مصرّح." }, 401);
  }
  if (!env.DB) return databaseUnavailable();

  try {
    await Promise.all([ensureBlogSchema(env.DB), ensureAnalyticsSchema(env.DB)]);

    const today = isoDateDaysAgo(0);
    const sevenDaysAgo = isoDateDaysAgo(6);
    const thirtyDaysAgo = isoDateDaysAgo(29);

    const [
      inquiries,
      appointments,
      posts,
      totalRow,
      dailyRows,
      topPageRows,
      localeRows,
      articleStatRows,
    ] = await Promise.all([
      env.DB.prepare(
        `SELECT id, name, email, phone, subject, message, created_at
         FROM inquiries ORDER BY created_at DESC LIMIT 200`
      ).all<DatabaseInquiry>(),
      env.DB.prepare(
        `SELECT id, name, email, phone, case_type, preferred_date, preferred_time,
                notes, status, created_at
         FROM appointments ORDER BY created_at DESC LIMIT 200`
      ).all<DatabaseAppointment>(),
      env.DB.prepare(
        `SELECT ${BLOG_POST_SELECT_COLUMNS}
         FROM blog_posts ORDER BY published_at DESC LIMIT 200`
      ).all<DatabasePost>(),
      env.DB.prepare(
        `SELECT COALESCE(SUM(views), 0) AS total_views,
                COALESCE(SUM(unique_visitors), 0) AS total_unique
         FROM site_daily_stats`
      ).first<DatabaseTotalStat>(),
      env.DB.prepare(
        `SELECT day, views, unique_visitors
         FROM site_daily_stats
         WHERE day >= ?
         ORDER BY day ASC`
      )
        .bind(thirtyDaysAgo)
        .all<DatabaseDailyStat>(),
      env.DB.prepare(
        `SELECT path, MAX(locale) AS locale, SUM(views) AS views
         FROM page_daily_stats
         GROUP BY path
         ORDER BY views DESC
         LIMIT 25`
      ).all<DatabasePageStat>(),
      env.DB.prepare(
        `SELECT locale, COALESCE(SUM(views), 0) AS views
         FROM page_daily_stats
         GROUP BY locale`
      ).all<DatabaseLocaleStat>(),
      env.DB.prepare(
        `SELECT slug, total_views, ar_views, fr_views, en_views, last_viewed_at
         FROM article_stats
         ORDER BY total_views DESC
         LIMIT 200`
      ).all<DatabaseArticleStat>(),
    ]);

    const dailyMap = new Map(
      (dailyRows.results ?? []).map((row) => [
        row.day,
        { views: Number(row.views) || 0, uniqueVisitors: Number(row.unique_visitors) || 0 },
      ])
    );

    const daily: { day: string; views: number; uniqueVisitors: number }[] = [];
    for (let offset = 29; offset >= 0; offset -= 1) {
      const day = isoDateDaysAgo(offset);
      const entry = dailyMap.get(day);
      daily.push({
        day,
        views: entry?.views ?? 0,
        uniqueVisitors: entry?.uniqueVisitors ?? 0,
      });
    }

    const todayEntry = dailyMap.get(today);
    let last7DaysViews = 0;
    let last30DaysViews = 0;
    for (const item of daily) {
      last30DaysViews += item.views;
      if (item.day >= sevenDaysAgo) last7DaysViews += item.views;
    }

    const localeBreakdown = { ar: 0, fr: 0, en: 0 };
    for (const row of localeRows.results ?? []) {
      if (row.locale === "ar" || row.locale === "fr" || row.locale === "en") {
        localeBreakdown[row.locale] = Number(row.views) || 0;
      }
    }

    const articleStats = (articleStatRows.results ?? []).map((row) => ({
      slug: row.slug,
      totalViews: Number(row.total_views) || 0,
      arViews: Number(row.ar_views) || 0,
      frViews: Number(row.fr_views) || 0,
      enViews: Number(row.en_views) || 0,
      lastViewedAt: row.last_viewed_at,
    }));

    const totalArticleViews = articleStats.reduce(
      (sum, item) => sum + item.totalViews,
      0
    );

    return json({
      inquiries: (inquiries.results ?? []).map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        subject: row.subject,
        message: row.message,
        createdAt: row.created_at,
      })),
      appointments: (appointments.results ?? []).map((row) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        caseType: row.case_type,
        preferredDate: row.preferred_date,
        preferredTime: row.preferred_time,
        notes: row.notes,
        status: row.status,
        createdAt: row.created_at,
      })),
      posts: (posts.results ?? []).map((row) => serializeAdminPost(row)),
      analytics: {
        summary: {
          totalViews: Number(totalRow?.total_views) || 0,
          totalUniqueVisitors: Number(totalRow?.total_unique) || 0,
          todayViews: todayEntry?.views ?? 0,
          todayUniqueVisitors: todayEntry?.uniqueVisitors ?? 0,
          last7DaysViews,
          last30DaysViews,
          totalArticleViews,
        },
        daily,
        topPages: (topPageRows.results ?? []).map((row) => ({
          path: row.path,
          locale: row.locale,
          views: Number(row.views) || 0,
        })),
        localeBreakdown,
        articleStats,
      },
    });
  } catch (error) {
    console.error("[pages-api] failed to load admin dashboard", error);
    return json({ ok: false, error: "تعذّر تحميل بيانات لوحة الإدارة." }, 500);
  }
};
