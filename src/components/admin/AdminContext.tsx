"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CURATED_ARTICLES } from "@/lib/curated-articles";
import AdminGate from "@/components/AdminGate";
import AdminShell from "@/components/admin/AdminShell";
import {
  ADMIN_DICT,
  type AdminDictionary,
  type AdminLocale,
} from "@/components/admin/i18n";
import type {
  AdminPost,
  AnalyticsData,
  ArticleStat,
  DashboardData,
} from "@/components/admin/types";

type AuthState = "checking" | "unauthenticated" | "ready" | "error";

const LOCALE_STORAGE_KEY = "aw_admin_locale";

const EMPTY_ANALYTICS: AnalyticsData = {
  summary: {
    totalViews: 0,
    totalUniqueVisitors: 0,
    todayViews: 0,
    todayUniqueVisitors: 0,
    last7DaysViews: 0,
    last30DaysViews: 0,
    totalArticleViews: 0,
  },
  daily: [],
  topPages: [],
  localeBreakdown: { ar: 0, fr: 0, en: 0 },
  articleStats: [],
};

type AdminContextValue = {
  locale: AdminLocale;
  setLocale: (next: AdminLocale) => void;
  dir: "rtl" | "ltr";
  t: AdminDictionary;
  dashboard: DashboardData;
  analytics: AnalyticsData;
  articleStatsMap: Map<string, ArticleStat>;
  curatedPosts: AdminPost[];
  allPosts: AdminPost[];
  deletedPosts: AdminPost[];
  healthOk: boolean | null;
  refreshing: boolean;
  lastSyncedAt: string | null;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdminWorkspace(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdminWorkspace must be used inside AdminProvider.");
  }
  return ctx;
}

export default function AdminProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<AdminLocale>("ar");
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [authState, setAuthState] = useState<AuthState>("checking");
  const [loadError, setLoadError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [healthOk, setHealthOk] = useState<boolean | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const t = ADMIN_DICT[locale];

  const setLocale = useCallback((next: AdminLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        if (stored === "ar" || stored === "fr" || stored === "en") {
          setLocaleState(stored);
        }
      } catch {
        // Ignore storage errors.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = t.dir;
  }, [locale, t.dir]);

  const checkHealth = useCallback(async () => {
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (!res.ok) {
        setHealthOk(false);
        return;
      }
      const payload = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      setHealthOk(Boolean(payload?.ok));
    } catch {
      setHealthOk(false);
    }
  }, []);

  const loadDashboard = useCallback(
    async (silent = false): Promise<void> => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoadError("");
      }

      try {
        const response = await fetch("/api/admin/dashboard", {
          cache: "no-store",
          credentials: "same-origin",
        });

        if (response.status === 401) {
          setAuthState("unauthenticated");
          setDashboard(null);
          return;
        }
        if (!response.ok) {
          const errPayload = (await response.json().catch(() => null)) as {
            error?: string;
          } | null;
          throw new Error(errPayload?.error ?? t.loadErrorFallback);
        }

        const data = (await response.json()) as DashboardData;
        setDashboard(data);
        setAuthState("ready");
        setLastSyncedAt(new Date().toISOString());
        void checkHealth();
      } catch (error) {
        if (!silent) {
          setLoadError(
            error instanceof Error ? error.message : t.loadErrorFallback
          );
          setAuthState("error");
        }
      } finally {
        setRefreshing(false);
      }
    },
    [checkHealth, t.loadErrorFallback]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDashboard(false);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadDashboard]);

  const refresh = useCallback(async () => {
    await loadDashboard(dashboard !== null);
  }, [dashboard, loadDashboard]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/admin/login", {
        method: "DELETE",
        credentials: "same-origin",
      });
    } finally {
      setDashboard(null);
      setAuthState("unauthenticated");
    }
  }, []);

  const curatedPosts = useMemo<AdminPost[]>(
    () =>
      CURATED_ARTICLES.map((item) => ({
        id: -item.id,
        slug: item.slug,
        title: item.ar.title,
        excerpt: item.ar.excerpt,
        category: item.ar.category,
        author: item.ar.author,
        readMinutes: item.ar.readMinutes,
        published: true,
        deleted: false,
        image: item.image,
        content: item.ar.content,
        publishedAt: new Date(item.publishedAt).toISOString(),
        isCurated: true,
        isOverriddenCurated: false,
        translations: {
          fr: {
            title: item.fr.title,
            excerpt: item.fr.excerpt,
            category: item.fr.category,
            content: item.fr.content,
          },
          en: {
            title: item.en.title,
            excerpt: item.en.excerpt,
            category: item.en.category,
            content: item.en.content,
          },
        },
      })),
    []
  );

  const { allPosts, deletedPosts } = useMemo(() => {
    const curatedSlugs = new Set(curatedPosts.map((p) => p.slug));
    const dbPosts = dashboard?.posts ?? [];
    const dbBySlug = new Map(dbPosts.map((p) => [p.slug, p]));

    const active: AdminPost[] = [];
    const deleted: AdminPost[] = [];

    // 1. Custom D1 posts (not matching a curated slug)
    for (const dbPost of dbPosts) {
      if (curatedSlugs.has(dbPost.slug)) continue;
      if (dbPost.deleted) {
        deleted.push({ ...dbPost, isCurated: false, isOverriddenCurated: false });
      } else {
        active.push({ ...dbPost, isCurated: false, isOverriddenCurated: false });
      }
    }

    // 2. Curated posts (either untouched static or overridden/deleted in D1)
    for (const curated of curatedPosts) {
      const override = dbBySlug.get(curated.slug);
      if (!override) {
        active.push(curated);
      } else if (override.deleted) {
        deleted.push({
          ...curated,
          ...override,
          published: false,
          deleted: true,
          isCurated: true,
          isOverriddenCurated: true,
        });
      } else {
        active.push({
          ...override,
          isCurated: true,
          isOverriddenCurated: true,
        });
      }
    }

    active.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    return { allPosts: active, deletedPosts: deleted };
  }, [curatedPosts, dashboard?.posts]);

  const analytics = dashboard?.analytics ?? EMPTY_ANALYTICS;
  const articleStatsMap = useMemo(() => {
    const map = new Map<string, ArticleStat>();
    for (const item of analytics.articleStats) {
      map.set(item.slug, item);
    }
    return map;
  }, [analytics.articleStats]);

  if (authState === "checking") {
    return (
      <section
        dir={t.dir}
        className="on-dark flex min-h-screen flex-col items-center justify-center gap-4 bg-wine-deep px-6 text-sm text-on-wine-faint"
      >
        <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-full border border-gold/50 text-xl text-gold">
          ⚖
        </div>
        <p>{t.checkingAuth}</p>
      </section>
    );
  }

  if (authState === "unauthenticated") {
    return (
      <AdminGate
        locale={locale}
        onChangeLocale={setLocale}
        onAuthenticated={() => loadDashboard(false)}
      />
    );
  }

  if (authState === "error" || !dashboard) {
    return (
      <section
        dir={t.dir}
        className="on-dark flex min-h-screen flex-col items-center justify-center gap-5 bg-wine-deep px-6 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-red-400/40 bg-red-500/10 text-xl text-red-200">
          !
        </div>
        <p className="max-w-md text-sm leading-7 text-red-200">
          {loadError || t.loadErrorFallback}
        </p>
        <button
          type="button"
          onClick={() => void loadDashboard(false)}
          className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-wine-deep transition-colors hover:bg-gold-soft"
        >
          {t.retry}
        </button>
      </section>
    );
  }

  return (
    <AdminContext.Provider
      value={{
        locale,
        setLocale,
        dir: t.dir,
        t,
        dashboard,
        analytics,
        articleStatsMap,
        curatedPosts,
        allPosts,
        deletedPosts,
        healthOk,
        refreshing,
        lastSyncedAt,
        refresh,
        logout,
      }}
    >
      <AdminShell>{children}</AdminShell>
    </AdminContext.Provider>
  );
}
