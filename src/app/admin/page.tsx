"use client";

import Link from "next/link";
import LegalIcon from "@/components/LegalIcon";
import StatusButtons from "@/components/StatusButtons";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import {
  formatAdminDateTime,
  hasTranslation,
  STATUS_BADGE_CLS,
} from "@/components/admin/types";

export default function AdminOverviewPage() {
  const { locale, t, dashboard, analytics, allPosts, refresh } =
    useAdminWorkspace();
  const o = t.overview;

  const appointments = dashboard.appointments;
  const inquiries = dashboard.inquiries;

  const newCount = appointments.filter((a) => a.status === "new").length;
  const confirmedCount = appointments.filter((a) => a.status === "confirmed").length;
  const doneCount = appointments.filter((a) => a.status === "done").length;
  const pendingCount = newCount + confirmedCount;

  const publishedCount = allPosts.filter((p) => p.published).length;
  const draftCount = allPosts.filter((p) => !p.published).length;
  const translatedCount = allPosts.filter(
    (p) => hasTranslation(p.translations?.fr) && hasTranslation(p.translations?.en)
  ).length;

  const recentAppointments = appointments.slice(0, 5);
  const recentInquiries = inquiries.slice(0, 5);

  const statusLabels: Record<string, string> = {
    new: t.statuses.new,
    confirmed: t.statuses.confirmed,
    done: t.statuses.done,
    cancelled: t.statuses.cancelled,
  };

  const kpis = [
    {
      label: o.kpiVisitors,
      value: analytics.summary.totalViews,
      hint: `${analytics.summary.totalUniqueVisitors} ${o.kpiUniqueSuffix} · ${analytics.summary.todayViews} ${o.kpiTodaySuffix}`,
      href: "/admin/analytics",
      accent: "text-wine",
    },
    {
      label: o.kpiPending,
      value: pendingCount,
      hint: `${newCount} ${o.kpiNew} · ${confirmedCount} ${o.kpiConfirmed}`,
      href: "/admin/reservations",
      accent: "text-sky-700",
    },
    {
      label: o.kpiTotalBookings,
      value: appointments.length,
      hint: `${doneCount} ${o.kpiDoneSuffix}`,
      href: "/admin/reservations",
      accent: "text-gold-deep",
    },
    {
      label: o.kpiMessages,
      value: inquiries.length,
      hint: inquiries[0]
        ? `${o.kpiLastMessage} ${formatAdminDateTime(inquiries[0].createdAt, locale)}`
        : o.kpiNoMessages,
      href: "/admin/messages",
      accent: "text-wine",
    },
    {
      label: o.kpiPublishedArticles,
      value: publishedCount,
      hint: `${translatedCount} ${o.kpiTranslatedSuffix} · ${draftCount} ${o.kpiDraftSuffix}`,
      href: "/admin/articles",
      accent: "text-emerald-700",
    },
  ];

  const workspaceCards = [
    {
      href: "/admin/reservations",
      icon: "clock",
      title: o.cardReservationsTitle,
      description: o.cardReservationsDesc,
      stat: `${pendingCount} ${o.cardReservationsStatSuffix}`,
      cta: o.cardReservationsCta,
    },
    {
      href: "/admin/messages",
      icon: "mail",
      title: o.cardMessagesTitle,
      description: o.cardMessagesDesc,
      stat: `${inquiries.length} ${o.cardMessagesStatSuffix}`,
      cta: o.cardMessagesCta,
    },
    {
      href: "/admin/articles",
      icon: "doc",
      title: o.cardArticlesTitle,
      description: o.cardArticlesDesc,
      stat: `${publishedCount} ${o.cardArticlesStatSuffix}`,
      cta: o.cardArticlesCta,
    },
    {
      href: "/admin/analytics",
      icon: "chart",
      title: o.cardAnalyticsTitle,
      description: o.cardAnalyticsDesc,
      stat: `${analytics.summary.totalArticleViews} ${o.cardAnalyticsStatSuffix}`,
      cta: o.cardAnalyticsCta,
    },
  ];

  const arrow = locale === "ar" ? "←" : "→";

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="section-eyebrow">{o.eyebrow}</span>
          <h1 className="mt-2 text-2xl font-bold text-wine sm:text-3xl">
            {o.title}
          </h1>
          <p className="mt-1.5 text-xs leading-6 text-ink-soft">{o.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/articles?compose=1"
            className="rounded-full bg-gold px-5 py-2.5 text-xs font-bold text-wine-deep transition-colors hover:bg-gold-soft"
          >
            {o.newArticleBtn}
          </Link>
          <Link
            href="/admin/reservations"
            className="rounded-full bg-wine px-5 py-2.5 text-xs font-bold text-on-wine transition-colors hover:bg-wine-soft"
          >
            {o.reviewAppointmentsBtn}
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {kpis.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="card-lift rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)]"
          >
            <p className={`numeral font-display text-3xl font-bold ${item.accent}`}>
              {item.value}
            </p>
            <p className="mt-2 text-xs font-bold text-wine">{item.label}</p>
            <p className="numeral mt-1.5 text-[11px] text-ink-faint">
              {item.hint}
            </p>
          </Link>
        ))}
      </div>

      {/* Workspace Shortcut Modules */}
      <section aria-label={o.sectionsTitle}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-wine">{o.sectionsTitle}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {workspaceCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="practice-card card-lift flex flex-col justify-between rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/35 bg-gold/10 text-gold-deep">
                    <LegalIcon name={card.icon} className="h-5 w-5" />
                  </span>
                  <span className="numeral rounded-full border border-ink/10 bg-beige/70 px-3 py-1 text-[11px] font-semibold text-ink-soft">
                    {card.stat}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-wine">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-ink-soft">
                  {card.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-3.5 text-xs font-bold text-gold-deep">
                <span>{card.cta}</span>
                <span className="practice-arrow">{arrow}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Activity */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* Recent Reservations */}
        <section className="rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-wine">
                {o.recentAppointmentsTitle}
              </h2>
              <p className="text-[11px] text-ink-faint">
                {o.recentAppointmentsSub}
              </p>
            </div>
            <Link
              href="/admin/reservations"
              className="text-xs font-bold text-gold-deep hover:underline"
            >
              {o.viewAll}
            </Link>
          </div>

          {recentAppointments.length === 0 ? (
            <p className="rounded-xl bg-beige/40 px-4 py-8 text-center text-xs text-ink-faint">
              {o.noAppointments}
            </p>
          ) : (
            <div className="space-y-3">
              {recentAppointments.map((a) => {
                const badgeCls =
                  STATUS_BADGE_CLS[a.status] ?? "bg-ink/10 text-ink-soft";
                return (
                  <div
                    key={a.id}
                    className="rounded-xl border border-ink/10 bg-cream/60 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-wine">{a.name}</p>
                        <p className="mt-0.5 text-[11px] text-ink-soft">
                          {a.caseType}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${badgeCls}`}
                      >
                        {statusLabels[a.status] ?? a.status}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-faint">
                      <span className="numeral">
                        {a.preferredDate} — {a.preferredTime}
                      </span>
                      <span dir="ltr" className="numeral">
                        {a.phone}
                      </span>
                    </div>
                    <div className="mt-3 border-t border-ink/10 pt-3">
                      <StatusButtons
                        id={a.id}
                        current={a.status}
                        onUpdated={refresh}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Messages */}
        <section className="rounded-2xl border border-ink/10 bg-white/85 p-6 shadow-[var(--shadow-card)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-wine">
                {o.recentMessagesTitle}
              </h2>
              <p className="text-[11px] text-ink-faint">{o.recentMessagesSub}</p>
            </div>
            <Link
              href="/admin/messages"
              className="text-xs font-bold text-gold-deep hover:underline"
            >
              {o.openInbox}
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <p className="rounded-xl bg-beige/40 px-4 py-8 text-center text-xs text-ink-faint">
              {o.noMessages}
            </p>
          ) : (
            <div className="space-y-3">
              {recentInquiries.map((q) => (
                <Link
                  key={q.id}
                  href="/admin/messages"
                  className="block rounded-xl border border-ink/10 bg-cream/60 p-4 transition-colors hover:border-gold/50 hover:bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-wine">{q.name}</p>
                    <span className="numeral text-[10px] text-ink-faint">
                      {formatAdminDateTime(q.createdAt, locale)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-gold-deep">
                    {q.subject || o.generalInquiry}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-6 text-ink-soft">
                    {q.message}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
