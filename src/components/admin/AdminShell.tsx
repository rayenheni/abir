"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import LegalIcon from "@/components/LegalIcon";
import { useAdminWorkspace } from "@/components/admin/AdminContext";
import { ADMIN_LOCALE_OPTIONS } from "@/components/admin/i18n";
import { formatAdminDateTime } from "@/components/admin/types";

type NavItem = {
  href: string;
  label: string;
  description: string;
  icon: "scales" | "clock" | "mail" | "doc" | "chart";
  badge?: number;
  badgeTone?: "gold" | "sky" | "neutral";
};

function isActiveRoute(pathname: string, href: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (href === "/admin") return normalized === "/admin";
  return normalized === href || normalized.startsWith(`${href}/`);
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/admin";
  const {
    locale,
    setLocale,
    dir,
    t,
    dashboard,
    analytics,
    allPosts,
    healthOk,
    refreshing,
    lastSyncedAt,
    refresh,
    logout,
  } = useAdminWorkspace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const pendingAppointments = dashboard.appointments.filter(
    (a) => a.status === "new" || a.status === "confirmed"
  ).length;
  const publishedPosts = allPosts.filter((p) => p.published).length;

  const publicBlogHref = locale === "ar" ? "/blog" : `/${locale}/blog`;
  const publicHomeHref = locale === "ar" ? "/" : `/${locale}`;

  const navItems: NavItem[] = [
    {
      href: "/admin",
      label: t.nav.overview,
      description: t.nav.overviewDesc,
      icon: "scales",
    },
    {
      href: "/admin/reservations",
      label: t.nav.reservations,
      description: t.nav.reservationsDesc,
      icon: "clock",
      badge: pendingAppointments,
      badgeTone: pendingAppointments > 0 ? "sky" : "neutral",
    },
    {
      href: "/admin/messages",
      label: t.nav.messages,
      description: t.nav.messagesDesc,
      icon: "mail",
      badge: dashboard.inquiries.length,
      badgeTone: "gold",
    },
    {
      href: "/admin/articles",
      label: t.nav.articles,
      description: t.nav.articlesDesc,
      icon: "doc",
      badge: publishedPosts,
      badgeTone: "neutral",
    },
    {
      href: "/admin/analytics",
      label: t.nav.analytics,
      description: t.nav.analyticsDesc,
      icon: "chart",
      badge: analytics.summary.totalViews,
      badgeTone: "neutral",
    },
  ];

  async function handleLogout() {
    setLoggingOut(true);
    await logout();
    setLoggingOut(false);
  }

  return (
    <div dir={dir} className="min-h-screen bg-cream text-ink lg:flex">
      {/* Desktop Sidebar */}
      <aside className="on-dark hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between lg:border-e lg:border-gold/15 lg:bg-wine-deep lg:text-on-wine">
        <div className="overflow-y-auto px-5 py-6">
          {/* Brand */}
          <div className="flex items-center gap-3 border-b border-on-wine/10 pb-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-wine/70 font-display text-sm font-bold text-gold">
              {locale === "ar" ? "ع.و" : "AEW"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-on-wine">
                {t.panelTitle}
              </p>
              <p className="truncate text-[11px] text-on-wine-faint">
                {t.lawyerTitle}
              </p>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-on-wine/10 bg-wine/40 px-3 py-2">
            <span className="text-[11px] font-semibold text-on-wine-faint">
              {t.nav.languageLabel}
            </span>
            <div className="inline-flex rounded-full border border-on-wine/15 bg-wine-deep/70 p-0.5">
              {ADMIN_LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setLocale(opt.value)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                    locale === opt.value
                      ? "bg-gold text-wine-deep"
                      : "text-on-wine-faint hover:text-on-wine"
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>
          </div>

          {/* Nav items */}
          <nav aria-label={t.panelTitle} className="mt-5 space-y-1.5">
            {navItems.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center justify-between gap-3 rounded-2xl px-3.5 py-3 transition-all ${
                    active
                      ? "border border-gold/45 bg-wine-soft/90 text-gold-soft shadow-sm"
                      : "border border-transparent text-on-wine/85 hover:border-on-wine/10 hover:bg-white/5 hover:text-on-wine"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        active
                          ? "border-gold/40 bg-gold/15 text-gold"
                          : "border-on-wine/10 bg-wine/40 text-on-wine-faint group-hover:text-gold-soft"
                      }`}
                    >
                      <LegalIcon name={item.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{item.label}</p>
                      <p className="truncate text-[10px] text-on-wine-faint/80">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {typeof item.badge === "number" && (
                    <span
                      className={`numeral shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        item.badgeTone === "sky"
                          ? "bg-sky-400/20 text-sky-200"
                          : item.badgeTone === "gold"
                            ? "bg-gold/20 text-gold-soft"
                            : "bg-white/10 text-on-wine-faint"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Health & Sync */}
          <div className="mt-6 rounded-2xl border border-on-wine/10 bg-wine/50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-on-wine-faint">
                {t.nav.dbStatusLabel}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  healthOk === true
                    ? "bg-emerald-500/20 text-emerald-200"
                    : healthOk === false
                      ? "bg-red-500/20 text-red-200"
                      : "bg-white/10 text-on-wine-faint"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    healthOk === true
                      ? "bg-emerald-400"
                      : healthOk === false
                        ? "bg-red-400"
                        : "bg-on-wine-faint"
                  }`}
                />
                {healthOk === true
                  ? t.nav.dbConnected
                  : healthOk === false
                    ? t.nav.dbDisconnected
                    : t.nav.dbChecking}
              </span>
            </div>
            {lastSyncedAt && (
              <p className="numeral mt-2 text-[10px] text-on-wine-faint/75">
                {t.nav.lastSynced} {formatAdminDateTime(lastSyncedAt, locale)}
              </p>
            )}
            <button
              type="button"
              disabled={refreshing}
              onClick={() => void refresh()}
              className="mt-3 w-full rounded-xl border border-gold/30 bg-gold/10 px-3 py-2 text-[11px] font-semibold text-gold-soft transition-colors hover:border-gold hover:bg-gold/20 disabled:opacity-60"
            >
              {refreshing ? t.nav.refreshing : t.nav.refresh}
            </button>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="space-y-2 border-t border-on-wine/10 px-5 py-4">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={publicBlogHref}
              className="rounded-xl border border-gold/30 px-3 py-2 text-center text-[11px] font-semibold text-gold-soft transition-colors hover:border-gold hover:text-gold"
            >
              {t.nav.previewBlog}
            </Link>
            <Link
              href={publicHomeHref}
              className="rounded-xl border border-on-wine/20 px-3 py-2 text-center text-[11px] font-semibold text-on-wine transition-colors hover:border-gold hover:text-gold"
            >
              {t.nav.viewSite}
            </Link>
          </div>
          <button
            type="button"
            disabled={loggingOut}
            onClick={() => void handleLogout()}
            className="w-full rounded-xl border border-red-400/25 bg-red-500/10 px-3 py-2 text-[11px] font-semibold text-red-200 transition-colors hover:border-red-400/50 hover:bg-red-500/20 disabled:opacity-50"
          >
            {loggingOut ? t.nav.loggingOut : t.nav.logout}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="on-dark sticky top-0 z-40 border-b border-gold/15 bg-wine-deep text-on-wine lg:hidden">
          <div className="flex items-center justify-between gap-2 px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 font-display text-xs font-bold text-gold">
                {locale === "ar" ? "ع.و" : "AEW"}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold">{t.panelTitle}</p>
                <p className="truncate text-[10px] text-on-wine-faint">
                  {t.firmTitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <div className="inline-flex rounded-full border border-on-wine/15 bg-wine/70 p-0.5">
                {ADMIN_LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLocale(opt.value)}
                    className={`rounded-full px-2 py-1 text-[10px] font-bold transition-colors ${
                      locale === opt.value
                        ? "bg-gold text-wine-deep"
                        : "text-on-wine-faint"
                    }`}
                  >
                    {opt.short}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="rounded-full border border-on-wine/25 px-3 py-1.5 text-[11px] font-semibold text-on-wine"
              >
                {mobileMenuOpen ? t.nav.close : t.nav.menu}
              </button>
            </div>
          </div>

          {/* Mobile Quick Tabs */}
          <nav
            aria-label={t.panelTitle}
            className="flex gap-1.5 overflow-x-auto border-t border-on-wine/10 px-4 py-2.5"
          >
            {navItems.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    active
                      ? "bg-gold text-wine-deep"
                      : "border border-on-wine/15 bg-wine/50 text-on-wine-faint"
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.badge === "number" && (
                    <span
                      className={`numeral rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                        active ? "bg-wine-deep/15 text-wine-deep" : "bg-white/10"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {mobileMenuOpen && (
            <div className="space-y-2 border-t border-on-wine/10 bg-wine px-4 py-3">
              <div className="flex items-center justify-between text-[11px] text-on-wine-faint">
                <span>
                  {t.nav.dbStatusLabel}:{" "}
                  {healthOk ? t.nav.dbConnected : t.nav.dbDisconnected}
                </span>
                {lastSyncedAt && (
                  <span className="numeral">
                    {formatAdminDateTime(lastSyncedAt, locale)}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  disabled={refreshing}
                  onClick={() => void refresh()}
                  className="rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[11px] font-semibold text-gold-soft"
                >
                  {refreshing ? t.nav.refreshing : t.nav.refreshShort}
                </button>
                <Link
                  href={publicBlogHref}
                  className="rounded-full border border-gold/35 px-3.5 py-1.5 text-[11px] font-semibold text-gold-soft"
                >
                  {t.nav.previewBlog}
                </Link>
                <Link
                  href={publicHomeHref}
                  className="rounded-full border border-on-wine/25 px-3.5 py-1.5 text-[11px] font-semibold text-on-wine"
                >
                  {t.nav.viewSite}
                </Link>
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={() => void handleLogout()}
                  className="rounded-full border border-red-400/35 bg-red-500/15 px-3.5 py-1.5 text-[11px] font-semibold text-red-200"
                >
                  {loggingOut ? t.nav.loggingOut : t.nav.logout}
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1320px] flex-1 px-[clamp(16px,3.5vw,44px)] py-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
