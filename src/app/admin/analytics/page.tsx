"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import { formatAdminDateTime, type AdminPost } from "@/components/admin/types";

function displayPostTitle(post: AdminPost, locale: "ar" | "fr" | "en"): string {
  if (locale === "fr" && post.translations?.fr?.title?.trim()) {
    return post.translations.fr.title;
  }
  if (locale === "en" && post.translations?.en?.title?.trim()) {
    return post.translations.en.title;
  }
  return post.title;
}

function displayPostCategory(post: AdminPost, locale: "ar" | "fr" | "en"): string {
  if (locale === "fr" && post.translations?.fr?.category?.trim()) {
    return post.translations.fr.category;
  }
  if (locale === "en" && post.translations?.en?.category?.trim()) {
    return post.translations.en.category;
  }
  return post.category;
}

function shortDayLabel(day: string, locale: "ar" | "fr" | "en"): string {
  const date = new Date(`${day}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return day;
  const intlLocale =
    locale === "fr" ? "fr-FR" : locale === "en" ? "en-GB" : "ar-u-nu-latn";
  return new Intl.DateTimeFormat(intlLocale, {
    month: "short",
    day: "numeric",
  }).format(date);
}

export default function AdminAnalyticsPage() {
  const { locale, t, analytics, allPosts, articleStatsMap } = useAdminWorkspace();
  const s = t.analytics;

  const [range, setRange] = useState<7 | 14 | 30>(14);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"views" | "recent">("views");

  const dailySeries = useMemo(() => {
    const items = analytics.daily;
    return items.slice(Math.max(0, items.length - range));
  }, [analytics.daily, range]);

  const maxDailyViews = useMemo(() => {
    let max = 1;
    for (const d of dailySeries) {
      if (d.views > max) max = d.views;
    }
    return max;
  }, [dailySeries]);

  const totalLocaleViews =
    analytics.localeBreakdown.ar +
    analytics.localeBreakdown.fr +
    analytics.localeBreakdown.en;

  const totalTopPageViews = useMemo(
    () =>
      Math.max(
        1,
        analytics.summary.totalViews ||
          analytics.topPages.reduce((sum, p) => sum + p.views, 0)
      ),
    [analytics.summary.totalViews, analytics.topPages]
  );

  const articleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const merged = allPosts.map((post) => {
      const stat = articleStatsMap.get(post.slug);
      return {
        post,
        totalViews: stat?.totalViews ?? 0,
        arViews: stat?.arViews ?? 0,
        frViews: stat?.frViews ?? 0,
        enViews: stat?.enViews ?? 0,
        lastViewedAt: stat?.lastViewedAt ?? null,
      };
    });

    const filtered = q
      ? merged.filter(
          ({ post }) =>
            post.title.toLowerCase().includes(q) ||
            post.category.toLowerCase().includes(q) ||
            (post.translations?.fr?.title ?? "").toLowerCase().includes(q) ||
            (post.translations?.en?.title ?? "").toLowerCase().includes(q)
        )
      : merged;

    filtered.sort((a, b) => {
      if (sortBy === "recent") {
        const at = a.lastViewedAt ? new Date(a.lastViewedAt).getTime() : 0;
        const bt = b.lastViewedAt ? new Date(b.lastViewedAt).getTime() : 0;
        if (bt !== at) return bt - at;
      }
      return b.totalViews - a.totalViews;
    });

    return filtered;
  }, [allPosts, articleStatsMap, query, sortBy]);

  const textAlign = locale === "ar" ? "text-right" : "text-left";
  const summary = analytics.summary;

  const kpis = [
    {
      label: s.kpiTotalViews,
      value: summary.totalViews,
      hint: s.kpiAllTime,
      accent: "text-wine",
    },
    {
      label: s.kpiUniqueVisitors,
      value: summary.totalUniqueVisitors,
      hint: `${summary.todayUniqueVisitors} ${s.kpiDailyUniqueHint}`,
      accent: "text-gold-deep",
    },
    {
      label: s.kpiTodayViews,
      value: summary.todayViews,
      hint: `${s.kpiLast7Days} ${summary.last7DaysViews}`,
      accent: "text-sky-700",
    },
    {
      label: s.kpiArticleReads,
      value: summary.totalArticleViews,
      hint: `${s.kpiLast30Days} ${summary.last30DaysViews}`,
      accent: "text-emerald-700",
    },
  ];

  const localeItems = [
    {
      key: "ar",
      label: s.localeAr,
      count: analytics.localeBreakdown.ar,
      barCls: "bg-wine",
    },
    {
      key: "fr",
      label: s.localeFr,
      count: analytics.localeBreakdown.fr,
      barCls: "bg-gold-deep",
    },
    {
      key: "en",
      label: s.localeEn,
      count: analytics.localeBreakdown.en,
      barCls: "bg-emerald-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-eyebrow">{s.eyebrow}</span>
          <h1 className="mt-2 text-2xl font-bold text-wine sm:text-3xl">
            {s.title}
          </h1>
          <p className="mt-1.5 text-xs leading-6 text-ink-soft">{s.subtitle}</p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {s.d1Badge}
        </span>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)]"
          >
            <p className={`numeral font-display text-3xl font-bold ${item.accent}`}>
              {item.value.toLocaleString()}
            </p>
            <p className="mt-2 text-xs font-bold text-wine">{item.label}</p>
            <p className="numeral mt-1.5 text-[11px] text-ink-faint">
              {item.hint}
            </p>
          </div>
        ))}
      </div>

      {/* Daily Traffic Chart + Language Split */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Daily Traffic Bar Chart */}
        <section className="rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)] xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-wine">{s.chartTitle}</h2>
              <p className="text-[11px] text-ink-faint">{s.chartSubtitle}</p>
            </div>
            <div className="inline-flex rounded-full border border-ink/10 bg-beige/60 p-1">
              {([7, 14, 30] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`rounded-full px-3.5 py-1 text-[11px] font-bold transition-colors ${
                    range === r
                      ? "bg-wine text-on-wine"
                      : "text-ink-soft hover:text-wine"
                  }`}
                >
                  {r === 7 ? s.range7 : r === 14 ? s.range14 : s.range30}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] text-ink-soft">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="h-2.5 w-2.5 rounded-sm bg-wine" />
              {s.legendViews}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="h-2.5 w-2.5 rounded-sm bg-gold" />
              {s.legendUnique}
            </span>
          </div>

          <div className="mt-6 overflow-x-auto pb-2">
            <div
              className="flex h-52 min-w-[480px] items-end gap-1.5 border-b border-ink/10 pb-2"
              dir="ltr"
            >
              {dailySeries.map((day) => {
                const viewHeight = Math.max(
                  day.views > 0 ? 6 : 2,
                  Math.round((day.views / maxDailyViews) * 100)
                );
                const uniqueHeight = Math.max(
                  day.uniqueVisitors > 0 ? 6 : 2,
                  Math.round((day.uniqueVisitors / maxDailyViews) * 100)
                );
                return (
                  <div
                    key={day.day}
                    className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1"
                    title={`${day.day}: ${day.views} / ${day.uniqueVisitors}`}
                  >
                    <div className="flex h-full w-full items-end justify-center gap-0.5 px-0.5">
                      <div
                        className="w-1/2 max-w-[14px] rounded-t bg-wine transition-all group-hover:bg-wine-soft"
                        style={{ height: `${viewHeight}%` }}
                      />
                      <div
                        className="w-1/2 max-w-[14px] rounded-t bg-gold transition-all group-hover:bg-gold-deep"
                        style={{ height: `${uniqueHeight}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div
              className="mt-2 flex min-w-[480px] justify-between text-[10px] text-ink-faint"
              dir="ltr"
            >
              <span>
                {dailySeries[0] ? shortDayLabel(dailySeries[0].day, locale) : ""}
              </span>
              <span>
                {dailySeries[Math.floor(dailySeries.length / 2)]
                  ? shortDayLabel(
                      dailySeries[Math.floor(dailySeries.length / 2)].day,
                      locale
                    )
                  : ""}
              </span>
              <span>
                {dailySeries[dailySeries.length - 1]
                  ? shortDayLabel(
                      dailySeries[dailySeries.length - 1].day,
                      locale
                    )
                  : ""}
              </span>
            </div>
          </div>
        </section>

        {/* Language Breakdown */}
        <section className="rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)] xl:col-span-4">
          <h2 className="text-base font-bold text-wine">{s.localesTitle}</h2>
          <p className="text-[11px] text-ink-faint">{s.localesSubtitle}</p>

          <div className="mt-6 space-y-5">
            {localeItems.map((loc) => {
              const pct =
                totalLocaleViews > 0
                  ? Math.round((loc.count / totalLocaleViews) * 100)
                  : 0;
              return (
                <div key={loc.key}>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-wine">{loc.label}</span>
                    <span className="numeral text-ink-soft">
                      {loc.count.toLocaleString()} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-beige">
                    <div
                      className={`h-full rounded-full ${loc.barCls}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Per-Article Statistics */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-wine">{s.articlesTitle}</h2>
            <p className="text-[11px] text-ink-faint">{s.articlesSubtitle}</p>
          </div>
        </div>

        <div className="grid gap-3 rounded-2xl border border-ink/10 bg-white/85 p-4 shadow-[var(--shadow-card)] sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="stats-article-search" className="sr-only">
              {s.searchPlaceholder}
            </label>
            <input
              id="stats-article-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={s.searchPlaceholder}
              className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
            />
          </div>
          <div>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value === "recent" ? "recent" : "views")
              }
              className="w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-xs text-ink outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
            >
              <option value="views">{s.sortViews}</option>
              <option value="recent">{s.sortRecent}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/85 shadow-[var(--shadow-card)]">
          <table className={`w-full min-w-[780px] text-sm ${textAlign}`}>
            <thead>
              <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
                <th className="px-5 py-4">{s.colArticle}</th>
                <th className="px-5 py-4">{s.colTotalReads}</th>
                <th className="px-5 py-4">{s.colByLang}</th>
                <th className="px-5 py-4">{s.colLastRead}</th>
              </tr>
            </thead>
            <tbody>
              {articleRows.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-12 text-center text-xs text-ink-faint"
                  >
                    {s.emptyArticles}
                  </td>
                </tr>
              )}
              {articleRows.map(
                ({
                  post,
                  totalViews,
                  arViews,
                  frViews,
                  enViews,
                  lastViewedAt,
                }) => {
                  const localePrefix = locale === "ar" ? "" : `/${locale}`;
                  const publicHref =
                    post.isCurated && !post.isOverriddenCurated
                      ? `${localePrefix}/blog/${post.slug}`
                      : `${localePrefix}/blog/read?slug=${encodeURIComponent(post.slug)}`;

                  return (
                    <tr
                      key={post.slug}
                      className="border-b border-ink/5 align-middle last:border-0 hover:bg-cream/50"
                    >
                      <td className="max-w-[360px] px-5 py-4">
                        <Link
                          href={publicHref}
                          className="text-xs font-bold text-wine hover:text-gold-deep hover:underline"
                        >
                          {displayPostTitle(post, locale)}
                        </Link>
                        <p className="mt-1 text-[11px] text-ink-faint">
                          {displayPostCategory(post, locale)}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="numeral inline-flex items-center rounded-full bg-wine px-3 py-1 text-xs font-bold text-gold-soft">
                          {totalViews.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="numeral flex flex-wrap gap-1.5 text-[11px]">
                          <span className="rounded-full border border-ink/10 bg-cream px-2.5 py-0.5 font-semibold text-wine">
                            AR: {arViews}
                          </span>
                          <span className="rounded-full border border-ink/10 bg-cream px-2.5 py-0.5 font-semibold text-gold-deep">
                            FR: {frViews}
                          </span>
                          <span className="rounded-full border border-ink/10 bg-cream px-2.5 py-0.5 font-semibold text-emerald-700">
                            EN: {enViews}
                          </span>
                        </div>
                      </td>
                      <td className="numeral whitespace-nowrap px-5 py-4 text-[11px] text-ink-faint">
                        {lastViewedAt
                          ? formatAdminDateTime(lastViewedAt, locale)
                          : s.noReadsYet}
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Top Pages */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-wine">{s.topPagesTitle}</h2>
        <div className="overflow-x-auto rounded-2xl border border-ink/10 bg-white/85 shadow-[var(--shadow-card)]">
          <table className={`w-full min-w-[540px] text-sm ${textAlign}`}>
            <thead>
              <tr className="border-b border-ink/10 bg-beige/70 text-[11px] font-bold text-ink-soft">
                <th className="px-5 py-4">{s.colPath}</th>
                <th className="px-5 py-4">{s.colViews}</th>
                <th className="px-5 py-4">{s.colShare}</th>
              </tr>
            </thead>
            <tbody>
              {analytics.topPages.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-10 text-center text-xs text-ink-faint"
                  >
                    {s.topPagesEmpty}
                  </td>
                </tr>
              )}
              {analytics.topPages.map((page) => {
                const share = Math.round((page.views / totalTopPageViews) * 100);
                return (
                  <tr
                    key={page.path}
                    className="border-b border-ink/5 last:border-0 hover:bg-cream/50"
                  >
                    <td className="px-5 py-3.5">
                      <code
                        dir="ltr"
                        className="rounded-md bg-beige/60 px-2 py-1 text-xs font-semibold text-wine"
                      >
                        {page.path}
                      </code>
                    </td>
                    <td className="numeral px-5 py-3.5 text-xs font-bold text-wine">
                      {page.views.toLocaleString()}
                    </td>
                    <td className="numeral px-5 py-3.5 text-xs text-ink-soft">
                      {share}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
